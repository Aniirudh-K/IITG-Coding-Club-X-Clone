import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {author: {type: String, required: true, trim:true},
  handle: {type: String, required: true, trim:true},
  text: {type: String, required: true, trim:true, maxlength: 280},
  feed: {type: String, enum: ['for-you', 'following'], default: 'for-you'},
  parentPostId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      default: null,
      index: true,
    },
    repostOf: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Post",
      default: null,
    },
  replies: {type: Number, default: 0},
  reposts: {type: Number, default: 0},
  likes: {type: Number, default: 0},
  bookmarks: { type: [String], default: [] },

  },
  {timestamps: true}
);

postSchema.pre("validate", function (next) {
  if (typeof this.text === "string") {
    const tagMatches = this.text.match(/#[\w-]+/g) || [];
    const mentionMatches = this.text.match(/@[\w.-]+/g) || [];

    this.hashtags = [...new Set(tagMatches.map((t) => t.toLowerCase()))];
    this.mentions = [...new Set(mentionMatches.map((m) => m.toLowerCase()))];
  }
  next();
});

export default mongoose.model('Post', postSchema);