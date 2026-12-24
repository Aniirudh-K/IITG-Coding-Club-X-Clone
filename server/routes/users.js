import { Router } from "express";
import mongoose from "mongoose";
import User from "../models/User.js";

const router = Router();

const normHandle = (v) =>
  `@${String(v).trim().replace(/^@+/, "").toLowerCase()}`;

router.put("/onboarding", async (req, res) => {
  const userId = req.header("x-user-id");
  if (!userId || !mongoose.isValidObjectId(userId)) {
    return res
      .status(401)
      .json({ error: "Missing or invalid x-user-id header" });
  }

  const { name, handle, bio, followingIds = [] } = req.body ?? {};
  const updates = { onboarded: true };
  if (typeof name === "string" && name.trim()) updates.name = name.trim();
  if (typeof handle === "string" && handle.trim())
    updates.handle = normHandle(handle);
  if (typeof bio === "string") updates.bio = bio.trim();

  try {
    const user = await User.findByIdAndUpdate(
      userId,
      { $set: updates },
      { new: true },
    );
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json({ user });
  } catch (err) {
    res.status(err.code === 11000 ? 409 : 400).json({ error: err.message });
  }
});

export default router;