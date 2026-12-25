import { useState } from "react";
import "./SecondaryViews.css";
import avatarIcon from "../assets/profile-circle-icon.svg";

function PostCard({ post, onSelectPost }) {
  return (
    <article
      className="post-card"
      style={{ cursor: onSelectPost ? "pointer" : "default" }}
      onClick={() => onSelectPost?.(post)}
    >
      <div className="post-meta">
        <strong>{post.author}</strong> <span>{post.handle}</span>
      </div>
      <p className="post-text">{post.text}</p>
      <div className="post-stats">
        <span>Replies: {post.replies ?? 0}</span>
        <span>Reposts: {post.reposts ?? 0}</span>
        <span>Likes: {post.likes ?? 0}</span>
      </div>
    </article>
  );
}

export function ExploreView({ posts = [], onSelectPost }) {
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const filtered = q
    ? posts.filter(
        (p) =>
          p.text?.toLowerCase().includes(q) ||
          p.author?.toLowerCase().includes(q) ||
          p.handle?.toLowerCase().includes(q),
      )
    : posts;

  return (
    <section className="secondary-view">
      <header className="view-header">
        <h2>Explore</h2>
        <input
          type="search"
          className="view-search"
          placeholder="Search posts, #hashtags, or @handles"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </header>
      <div className="view-list">
        {filtered.map((post) => (
          <PostCard
            key={post._id || post.id}
            post={post}
            onSelectPost={onSelectPost}
          />
        ))}
      </div>
    </section>
  );
}

export function NotificationsView({ user }) {
  return (
    <section className="secondary-view">
      <header className="view-header">
        <h2>Notifications</h2>
      </header>
      <div className="notif-card">
        <strong>System</strong>
        <p>
          Welcome {user?.handle || "@user"} — your feed is seeded and ready.
        </p>
      </div>
      <div className="notif-card">
        <strong>Activity</strong>
        <p>Likes and new posts persist in MongoDB Atlas across refreshes.</p>
      </div>
    </section>
  );
}

export function GrokView() {
  return (
    <section className="secondary-view">
      <header className="view-header">
        <h2>Grok</h2>
      </header>
      <div className="view-content">
        <p>Welcome to Grok!</p>
      </div>
    </section>
  );
}

export function BookmarksView({ posts = [], userId, onSelectPost }) {
  const bookmarked = posts.filter(
    (p) => Array.isArray(p.bookmarks) && userId && p.bookmarks.includes(userId),
  );

  return (
    <section className="secondary-view">
      <header className="view-header">
        <h2>Bookmarks</h2>
      </header>
      {bookmarked.length === 0 ? (
        <p className="empty-state">No bookmarked posts yet.</p>
      ) : (
        <div className="view-list">
          {bookmarked.map((post) => (
            <PostCard
              key={post._id || post.id}
              post={post}
              onSelectPost={onSelectPost}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export function ProfileView({ user, posts = [] }) {
  const safeUser = user && typeof user === "object" ? user : null;
  const safePosts = Array.isArray(posts) ? posts : [];

  const rawHandle = (safeUser?.handle || "").trim().toLowerCase();
  const normalizedHandle = rawHandle.startsWith("@")
    ? rawHandle
    : `@${rawHandle}`;

  const myPosts = safeUser?.handle
    ? safePosts.filter((p) => {
        const postHandle = (p?.handle || "").trim().toLowerCase();
        const normPostHandle = postHandle.startsWith("@")
          ? postHandle
          : `@${postHandle}`;
        return normPostHandle === normalizedHandle;
      })
    : [];

  const followingCount = Array.isArray(safeUser?.following)
    ? safeUser.following.length
    : Number(safeUser?.following) || 0;

  const followersSource = safeUser?.followers ?? safeUser?.follower;
  const followersCount = Array.isArray(followersSource)
    ? followersSource.length
    : Number(followersSource) || 0;

  return (
    <section className="secondary-view">
      <header className="view-header">
        <h2>{safeUser?.name || "Profile"}</h2>
        <span className="muted-handle">
          {safeUser?.handle ? normalizedHandle : "@user"}
        </span>
      </header>
      <span className="user-avatar"><img src={avatarIcon} className="avatar-icon" /></span>
      <div className="profile-card">
        <p className="profile-bio">{safeUser?.bio || "No bio added yet."}</p>
        <div className="profile-counts">
          <span>
            <strong>{followingCount}</strong> Following
          </span>
          <span>
            <strong>{followersCount}</strong> Followers
          </span>
        </div>
      </div>

      <div className="view-list">
        {myPosts.length === 0 ? (
          <p className="empty-state">No posts from this account yet.</p>
        ) : (
          myPosts.map((post, idx) => (
            <PostCard key={post?._id || post?.id || idx} post={post} />
          ))
        )}
      </div>
    </section>
  );
}
