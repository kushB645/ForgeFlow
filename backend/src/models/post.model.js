import mongoose from "mongoose";
import { Schema } from "mongoose";

const postSchema = new Schema(
  {
    content: {
      type: String,
      required: [true, "Post content is required"],
      trim: true,
    },

    media: {
      type: [
        {
          type: {
            type: String,
            enum: ["image", "video", "gif", "pdf"],
          },

          url: String,

          publicId: String,
        },
      ],
      default: [],
    },

    hashtags: [
      {
        type: String,
        trim: true,
      },
    ],

    status: {
      type: String,
      enum: ["draft", "scheduled", "publishing", "published", "failed"],
      default: "draft",
    },

    scheduledAt: {
      type: Date,
      default: null,
    },

    publishedAt: {
      type: Date,
      default: null,
    },

    errorMessage: {
      type: String,
      default: null,
    },

    linkedinPostId: {
      type: String,
      default: null,
    },

    aiGenerated: {
      type: Boolean,
      default: false,
    },

    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    visibility: {
      type: String,
      enum: ["public", "connections"],
      default: "public",
    },

    platform: {
      type: String,
      enum: ["linkedin"],
      default: "linkedin",
    },
  },
  {
    timestamps: true,
  }
);

postSchema.index({ status: 1, scheduledAt: 1 });

export const Post = mongoose.model("Post", postSchema);
