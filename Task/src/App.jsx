import { useEffect, useState, useRef } from "react";
import "./css/App.css";
import SidebarLeft from "./components/LeftSidebar";
import SidebarRight from "./components/RightSidebar";
import FeedMainbar from "./components/FeedMainbar";
import AuthOnboarding from "./AuthOnboarding";
import { apiFetch, clearUserId, getUserId } from "./api";
import {
  ExploreView,
  NotificationsView,
  BookmarksView,
  ProfileView,
  GrokView,
} from "./components/SecondaryViews";

const API_URL = "http://localhost:5000/api";

export default function App() {
  const composerRef = useRef(null);
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  const [activeTab, setActiveTab] = useState("home");
  const [activeFeedTab, setActiveFeedTab] = useState("for-you");
  const [searchQuery, setSearchQuery] = useState("");
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!getUserId()) {
      setChecking(false);
      return;
    }
    apiFetch("/auth/me")
      .then(({ user: me }) => setUser(me))
      .catch(() => clearUserId())
      .finally(() => setChecking(false));
  }, []);

  useEffect(() => {
    if (!user || !user.onboarded) return;

    let cancelled = false;
    setLoading(true);

    const params = new URLSearchParams({ feed: activeFeedTab });
    if (searchQuery.trim()) {
      params.set("q", searchQuery.trim());
    }

    fetch(`${API_URL}/posts/?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && Array.isArray(data)) setPosts(data);
      })
      .catch((err) => console.error("Fetch failed", err))
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [user, activeFeedTab, searchQuery]);

  const handleCreatePost = async (text) => {
    const created = await apiFetch("/posts", {
      method: "POST",
      body: JSON.stringify({
        text,
        feed: activeFeedTab,
        author: user.name,
        handle: user.handle,
      }),
    }).catch((err) => {
      console.error("Create post failed:", err);
      return null;
    });
    if (created) {
      setPosts((prev) => [created, ...prev]);
    }
  };

  const handleLikePost = async (postId) => {
    const updated = await apiFetch(`/posts/${postId}/like`, {
      method: "PATCH",
    }).catch((err) => {
      console.error("Like post failed:", err);
      return null;
    });

    if (updated) {
      setPosts((prev) =>
        prev.map((post) =>
          (post._id || post.id) === (updated._id || updated.id)
            ? updated
            : post,
        ),
      );
    }
  };

  const handleOpenComposer = () => {
    setActiveTab("home");
    setTimeout(() => {
      const composer = document.querySelector(".composer-input, textarea");
      if (composer) {
        composer.scrollIntoView({ behavior: "smooth", block: "center" });
        composer.focus();
      }
    }, 50);
  };

  const logout = () => {
    clearUserId();
    setUser(null);
    setPosts([]);
  };

  if (checking) return <p>Loading...</p>;

  if (!user || !user.onboarded) {
    return <AuthOnboarding user={user} onAuthChange={setUser} />;
  }

  return (
    <div className="three-column-layout">
      <SidebarLeft
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onLogout={logout}
        onOpenComposer={handleOpenComposer}
        user={user}
      />

      {activeTab === "home" && (
        <FeedMainbar
          composerRef={composerRef}
          activeFeedTab={activeFeedTab}
          onChangeFeedTab={setActiveFeedTab}
          posts={Array.isArray(posts) ? posts : []}
          onCreatePost={handleCreatePost}
          onLikePost={handleLikePost}
        />
      )}
      {activeTab === "explore" && (
        <ExploreView
          posts={Array.isArray(posts) ? posts : []}
          onSelectPost={() => setActiveTab("home")}
        />
      )}
      {activeTab === "notification" && <NotificationsView user={user} />}
      {activeTab === "grok" && <GrokView />}
      {activeTab === "bookmarks" && (
        <BookmarksView
          posts={Array.isArray(posts) ? posts : []}
          userId={user?._id || user?.id || ""}
          onSelectPost={() => setActiveTab("home")}
        />
      )}
      {activeTab === "profile" && (
        <ProfileView user={user} posts={Array.isArray(posts) ? posts : []} />
      )}

      <SidebarRight searchQuery={searchQuery} onSearchChange={setSearchQuery} />
    </div>
  );
}
