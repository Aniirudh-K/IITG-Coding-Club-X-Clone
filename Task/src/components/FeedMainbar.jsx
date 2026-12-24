import { useState } from "react";
import "./FeedMainbar.css";
import userAvatarIcon from "../assets/profile-circle-icon.svg";

export default function FeedMainbar({
  activeFeedTab = "for-you",
  onChangeFeedTab = () => {},
  posts = DEFAULT_POSTS,
  onCreatePost = () => {},
  onLikePost = () => {},
}) {
  const [draft, setDraft] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onCreatePost(trimmed);
    setDraft("");
  };

  return (
    <main className="centre-column">
      <header className="feed-header">
        <div className="feed-tabs">
          <button
            type="button"
            className={`feed-tab ${activeFeedTab === "for-you" ? "is-active" : ""}`}
            onClick={() => onChangeFeedTab("for-you")}
          >
            <span className="feed-label">For you</span>
          </button>
          <button
            type="button"
            className={`feed-tab ${activeFeedTab === "following" ? "is-active" : ""}`}
            onClick={() => onChangeFeedTab("following")}
          >
            <span className="feed-label">Following</span>
          </button>
        </div>
      </header>

      <form className="composer" onSubmit={handleSubmit}>
        <img src={userAvatarIcon} className="composer-avatar" />
        <div className="composer-body">
          <textarea
            className="composer-input"
            placeholder="What's Happening?!"
            rows={2}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button
            type="submit"
            className="composer-submit"
            disabled={!draft.trim()}
          >
            Post
          </button>
        </div>
      </form>

      <div className="feed-list">
        {posts.map((post) => (
          <article key={post.id || post._id} className="post-card">
            <img src={userAvatarIcon} className="post-avatar" />
            <div className="post-content">
              <div className="post-data">
                <span className="post-author">{post.author}</span>
                <span className="post-handle">{post.handle}</span>
                <span className="post-time">· {post.time}</span>
              </div>
              <p className="post-text">{post.text}</p>
              <div className="post-actions">
                <button type="button" className="post-action-btn">
                  Reply · {post.replies}
                </button>
                <button type="button" className="post-action-btn">
                  Repost · {post.reposts}
                </button>
                <button
                  type="button"
                  className="post-action-btn"
                  onClick={() => onLikePost(post._id || post.id)}
                >
                  Like · {post.likes}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
