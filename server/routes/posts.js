import { Router } from "express";
import Post from "../models/Post.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const { feed, q } = req.query;
    const filter = {};

    if (feed === "for-you" || feed === "following") {
      filter.feed = feed;
    }
    if (typeof q === "string" && q.trim()) {
      filter.text = { $regex: q.trim(), $options: "i" };
    }

    const posts = await Post.find(filter).sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { text, feed, author, handle } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json("Post text is required");
    }

    const created = await Post.create({
      text: text.trim(),
      feed,
      author: author || "Aniirudh K",
      handle: handle || "@aniirudh_k",
    });
    res.status(201).json(created);
  } catch (err) {
    console.error("POST /api/posts error:", err);
    res.status(500).json({ error: "Failed to create post" });
  }
});

router.patch("/:id/like", async (req, res) => {
  try {
    const updated = await Post.findByIdAndUpdate(
      req.params.id,
      { $inc: { likes: 1 } },
      { returnDocument: "after" },
    );
    if (!updated) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: "Invalid post ID" });
  }
});

export default router;
