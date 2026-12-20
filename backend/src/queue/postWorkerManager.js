import { Post } from "../models/post.model.js";
import postQueue from "./post.queue.js";
import { createPostWorker } from "./post.worker.js";

const CHECK_MS = 60_000;
const WARMUP_MS = 2 * 60_000;
const COOLDOWN_MS = 60_000;

let worker = null;
let closing = null;
let lastActivity = 0;
let checking = false;
let quotaPauseUntil = 0;
let activeJobs = 0;

export const ensurePostWorker = async () => {
  if (Date.now() < quotaPauseUntil) throw new Error("Redis monthly request limit exceeded");
  if (closing) await closing;
  if (!worker) {
    worker = createPostWorker({
      onActive: () => { activeJobs += 1; },
      onSettled: () => {
        activeJobs = Math.max(0, activeJobs - 1);
        lastActivity = Date.now();
      },
      onQuotaError: (error) => {
        if (Date.now() < quotaPauseUntil) return;
        quotaPauseUntil = Date.now() + 60 * 60_000;
        console.error("Redis request limit reached; stopping post worker:", error.message);
        void stopPostWorker(true);
      },
    });
    console.log("Post worker started");
  }
  lastActivity = Date.now();
};

const stopPostWorker = async (force = false) => {
  if (!worker || closing) return closing;
  const current = worker;
  worker = null;
  if (force) activeJobs = 0;
  closing = current.close(force).catch((error) => {
    console.error("Could not close post worker:", error);
  }).finally(() => {
    closing = null;
    console.log("Post worker stopped");
  });
  return closing;
};

const checkScheduledPosts = async () => {
  if (checking || Date.now() < quotaPauseUntil) return;
  checking = true;
  try {
    const now = Date.now();
    const nearPosts = await Post.find({
      status: "scheduled",
      scheduledAt: { $lte: new Date(now + WARMUP_MS) },
    }).select("_id user scheduledAt").lean();

    if (nearPosts.length) {
      await ensurePostWorker();
      for (const post of nearPosts) {
        const jobId = post._id.toString();
        const existing = await postQueue.getJob(jobId);
        if (!existing) {
          await postQueue.add("publish-post", {
            postId: jobId,
            userId: post.user.toString(),
          }, {
            jobId,
            delay: Math.max(0, new Date(post.scheduledAt).getTime() - Date.now()),
            removeOnComplete: true,
            removeOnFail: true,
          });
        }
      }
      return;
    }

    if (worker && activeJobs === 0 && now - lastActivity >= COOLDOWN_MS) {
      await stopPostWorker();
    }
  } catch (error) {
    if (/max requests limit exceeded/i.test(error.message)) {
      quotaPauseUntil = Date.now() + 60 * 60_000;
      console.error("Redis request limit reached; stopping post worker:", error.message);
      await stopPostWorker(true);
    } else {
      console.error("Post worker schedule check failed:", error);
    }
  } finally {
    checking = false;
  }
};

export const startPostWorkerManager = () => {
  void ensurePostWorker().catch((error) => console.error(error));
  void checkScheduledPosts();
  return setInterval(checkScheduledPosts, CHECK_MS);
};

export const noteScheduledPost = (scheduledAt) => {
  if (new Date(scheduledAt).getTime() - Date.now() <= WARMUP_MS) {
    void ensurePostWorker().catch((error) => {
      console.error("Could not start post worker for near-term schedule:", error);
    });
  }
};
