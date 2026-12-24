import crypto from "crypto";
import { Router } from "express";
import mongoose from "mongoose";
import User from "../models/User.js";

const router = Router();

const hash = (pw) => {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(pw, salt, 32).toString("hex");
  return `${salt}:${derived}`;
};

const verify = (pw, stored) => {
  const [salt, key] = (stored || "").split(":");
  if (!salt || !key) return false;
  const a = crypto.scryptSync(pw, salt, 32);
  const b = Buffer.from(key, "hex");
  return a.length === b.length && crypto.timingSafeEqual(a, b);
};

const normHandle = (v) =>
  `@${String(v).trim().replace(/^@+/, "").toLowerCase()}`;

router.post("/signup", async (req, res) => {
  const { username, handle, password, name } = req.body ?? {};
  if (!username || !password)
    return res.status(400).json({ error: "Missing fields" });
  try {
    const cleanUsername = username.trim().toLowerCase();
    const user = await User.create({
      username: cleanUsername,
      handle: handle?.trim() ? normHandle(handle) : `@${cleanUsername}`,
      name: name?.trim() || cleanUsername,
      password: hash(password),
    });
    const { password: _password, ...safe } = user.toObject();
    res.status(201).json({ user: safe });
  } catch (err) {
    res.status(err.code === 11000 ? 409 : 400).json({ error: err.message });
  }
});

router.post("/login", async (req, res) => {
  const id = (req.body?.username || "").trim().toLowerCase();
  const { password } = req.body ?? {};
  const user = await User.findOne({ username: id }).select("+password");
  if (!user || !verify(password, user.password))
    return res.status(401).json({ error: "Invalid credentials" });
  const { password: _password, ...safe } = user.toObject();
  res.json({ user: safe });
});

router.get("/me", async (req, res) => {
  const id = req.header("x-user-id");
  const handle = req.header("x-user-handle");
  const query =
    id && mongoose.isValidObjectId(id)
      ? { _id: id }
      : handle
        ? { handle: normHandle(handle) }
        : null;
  const user = query ? await User.findOne(query) : null;
  res.json({ user });
});

export default router;
