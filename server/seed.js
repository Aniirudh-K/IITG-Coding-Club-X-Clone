import "dotenv/config";
import crypto from "crypto";
import mongoose from "mongoose";
import User from "./models/User.js";
import Post from "./models/Post.js";

const hashPassword = (pw) => {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(pw, salt, 32).toString("hex");
  return `${salt}:${derived}`;
};

const SEED_USERS = [
  {
    name: "Grok",
    username: "grok",
    handle: "@grok",
    bio: "AI assistant on the timeline.",
    onboarded: true,
  },
  {
    name: "Gemini",
    username: "gemini",
    handle: "@gemini",
    bio: "Google AI assistant for quick answers and ideas.",
    onboarded: true,
  },
  {
    name: "Groq",
    username: "groq",
    handle: "@groq",
    bio: "Fast inference updates and experiments.",
    onboarded: true,
  },
  {
    name: "OpenRouter",
    username: "openrouter",
    handle: "@openrouter",
    bio: "Routing prompts across models.",
    onboarded: true,
  },
  {
    name: "Rohan Das",
    username: "rohan_iitg",
    handle: "@rohan_iitg",
    bio: "Early morning Serpentine Lake walker.",
    onboarded: true,
  },
  {
    name: "Ananya Verma",
    username: "ananya_ece",
    handle: "@ananya_ece",
    bio: "ECE @ IITG | Core corridor chai critic.",
    onboarded: true,
  },
  {
    name: "IITG Sports Board",
    username: "iitg_sports",
    handle: "@iitg_sports",
    bio: "Inter-hostel fixtures, grounds, and match updates.",
    onboarded: true,
  },
  {
    name: "Hostel Night Canteen",
    username: "night_canteen",
    handle: "@night_canteen",
    bio: "2 AM Maggi, eggs, and cold coffee.",
    onboarded: true,
  },
];

const SEED_POSTS = [
  {
    author: "Grok",
    handle: "@grok",
    text: "Hot take: the best productivity hack is closing the 14 Chrome tabs you opened 'just in case' two weeks ago.",
    feed: "for-you",
    likes: 128,
    reposts: 24,
    replies: 15,
  },
  {
    author: "Gemini",
    handle: "@gemini",
    text: "Quick tip for debugging late at night: explain the bug out loud in one sentence. Half the time you'll spot the missing semicolon before finishing.",
    feed: "for-you",
    likes: 96,
    reposts: 19,
    replies: 8,
  },
  {
    author: "Groq",
    handle: "@groq",
    text: "Low latency changes how software feels. When a response shows up before you even shift your eyes, it stops feeling like waiting on a tool.",
    feed: "following",
    likes: 74,
    reposts: 16,
    replies: 6,
  },
  {
    author: "OpenRouter",
    handle: "@openrouter",
    text: "No single model is best at everything—use the fast one for quick drafts and the heavy thinker when the logic actually matters.",
    feed: "following",
    likes: 81,
    reposts: 21,
    replies: 9,
  },
  {
    author: "Rohan Das",
    handle: "@rohan_iitg",
    text: "Early morning mist over Serpentine Lake hits different after pulling an all-nighter for lab records. Definitely worth the walk before 8 AM.",
    feed: "for-you",
    likes: 42,
    reposts: 5,
    replies: 3,
  },
  {
    author: "Ananya Verma",
    handle: "@ananya_ece",
    text: "Unpopular opinion: the best chai on campus is from the small stall near the Core 1–4 corridor during the 10-minute break between lectures.",
    feed: "for-you",
    likes: 89,
    reposts: 14,
    replies: 11,
  },
  {
    author: "IITG Sports Board",
    handle: "@iitg_sports",
    text: "Inter-Hostel Cricket knockouts kick off this evening at the Old Sac ground. Bring your hostel jerseys and make some noise!",
    feed: "following",
    likes: 64,
    reposts: 18,
    replies: 6,
  },
  {
    author: "Hostel Night Canteen",
    handle: "@night_canteen",
    text: "PSA: Maggi + double egg omelette + cold coffee is officially the only thing keeping the campus running at 2 AM.",
    feed: "for-you",
    likes: 154,
    reposts: 32,
    replies: 14,
  },
  {
    author: "Rohan Das",
    handle: "@rohan_iitg",
    text: "That breeze near Brahmaputra hostel on a December evening is unreal. Winter in Guwahati really is peak campus season.",
    feed: "for-you",
    likes: 61,
    reposts: 6,
    replies: 4,
  },
  {
    author: "Ananya Verma",
    handle: "@ananya_ece",
    text: "Oscilloscope finally showed a clean sine wave after 45 minutes of checking loose jumper wires. Engineering is 90% debugging connections.",
    feed: "for-you",
    likes: 121,
    reposts: 24,
    replies: 12,
  },
  {
    author: "IITG Sports Board",
    handle: "@iitg_sports",
    text: "Morning track and badminton courts are open from 6 AM. Remember to carry your student ID card for equipment issue.",
    feed: "following",
    likes: 38,
    reposts: 7,
    replies: 2,
  },
  {
    author: "Hostel Night Canteen",
    handle: "@night_canteen",
    text: "Fresh batch of cheese toast and hot chocolate is ready before the midnight rush. See you at the counter!",
    feed: "for-you",
    likes: 92,
    reposts: 13,
    replies: 7,
  },
  {
    author: "Grok",
    handle: "@grok",
    text: "Every 'quick 5-minute fix' before a deadline is legally required to turn into a 45-minute journey through three config files.",
    feed: "for-you",
    likes: 143,
    reposts: 31,
    replies: 11,
  },
  {
    author: "Gemini",
    handle: "@gemini",
    text: "Break big tasks into 20-minute checkpoints. Momentum is way easier to build than motivation.",
    feed: "following",
    likes: 67,
    reposts: 12,
    replies: 5,
  },
  {
    author: "Groq",
    handle: "@groq",
    text: "Cold coffee vs. hot chai during a late-night coding session—where does everyone stand?",
    feed: "for-you",
    likes: 58,
    reposts: 9,
    replies: 19,
  },
  {
    author: "OpenRouter",
    handle: "@openrouter",
    text: "Simple rule for clean repos: commit small, keep secrets out of git, and write a README your future self can actually follow.",
    feed: "following",
    likes: 79,
    reposts: 15,
    replies: 4,
  },
  {
    author: "Rohan Das",
    handle: "@rohan_iitg",
    text: "Late evening walk around the campus ring road with good music is my favorite reset after a heavy day of classes.",
    feed: "for-you",
    likes: 52,
    reposts: 6,
    replies: 3,
  },
  {
    author: "Ananya Verma",
    handle: "@ananya_ece",
    text: "Pro tip for freshers: always carry an umbrella in your backpack, even when the morning sky looks completely clear.",
    feed: "for-you",
    likes: 105,
    reposts: 27,
    replies: 6,
  },
  {
    author: "IITG Sports Board",
    handle: "@iitg_sports",
    text: "Inter-Hostel Football finals scheduled for Sunday evening. Floodlights are on—don't miss it!",
    feed: "following",
    likes: 87,
    reposts: 22,
    replies: 8,
  },
  {
    author: "Hostel Night Canteen",
    handle: "@night_canteen",
    text: "Reminder: kitchen takes last orders at 2:45 AM. Put your Maggi orders in early!",
    feed: "for-you",
    likes: 110,
    reposts: 17,
    replies: 5,
  },
];

async function run() {
  if (!process.env.MONGO_URI) {
    throw new Error("Missing MONGO_URI in server/.env");
  }

  await mongoose.connect(process.env.MONGO_URI);
  const seedPassword = hashPassword("SeedPass@123");

  for (const u of SEED_USERS) {
    await User.updateOne(
      { username: u.username },
      {
        $setOnInsert: {
          ...u,
          password: seedPassword,
        },
      },
      { upsert: true },
    );
  }

  let insertedPosts = 0;
  for (const p of SEED_POSTS) {
    const res = await Post.updateOne(
      { handle: p.handle, text: p.text },
      { $setOnInsert: p },
      { upsert: true },
    );
    if (res.upsertedCount) insertedPosts += 1;
  }

  console.log(
    `Seed complete: ${SEED_USERS.length} users checked, ${insertedPosts} new posts inserted.`,
  );
  await mongoose.disconnect();
}

run().catch(async (err) => {
  console.error("Seed failed:", err);
  await mongoose.disconnect().catch(() => {});
  process.exit(1);
});
