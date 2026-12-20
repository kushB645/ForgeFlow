import { Worker } from "bullmq";
import connection from "./connection.js";
import { Post } from "../models/post.model.js";
import { LinkedInAccount } from "../models/linkedinAccount.model.js";
import { publishToLinkedIn } from "../services/linkedin.service.js";

const processPost = async (job) => {
  const { postId, userId } = job.data;
  const post = await Post.findOneAndUpdate(
    {
      _id: postId,
      user: userId,
      $or: [
        { status: { $in: ["draft", "failed"] } },
        { status: "scheduled", scheduledAt: { $lte: new Date() } },
      ],
    },
    { $set: { status: "publishing", errorMessage: null } },
    { new: true }
  );

  if (!post) return { skipped: true };

  let response;
  try {
    const account = await LinkedInAccount.findOne({ owner: userId });
    if (!account?.isConnected) throw new Error("LinkedIn account is disconnected");
    if (new Date() >= account.expiresAt) throw new Error("LinkedIn access token expired");
    response = await publishToLinkedIn(account.accessToken, account.linkedinId, post);
  } catch (error) {
    await Post.updateOne(
      { _id: postId, status: "publishing" },
      { $set: { status: "failed", errorMessage: error.message || "Failed to publish post" } }
    );
    throw error;
  }

  await Post.updateOne(
    { _id: postId, status: "publishing" },
    { $set: {
      status: "published",
      linkedinPostId: response.id || null,
      publishedAt: new Date(),
      scheduledAt: null,
      errorMessage: null,
    } }
  );
  return response;
};

export const createPostWorker = ({ onActive, onSettled, onQuotaError }) => {
  const worker = new Worker("postQueue", processPost, { connection });
  worker.on("active", onActive);
  worker.on("completed", onSettled);
  worker.on("failed", (job, error) => {
    console.error(`Post job ${job?.id} failed:`, error.message);
    onSettled();
  });
  worker.on("error", (error) => {
    if (/max requests limit exceeded/i.test(error.message)) {
      onQuotaError(error);
      return;
    }
    console.error("Post worker error:", error);
  });
  return worker;
};
