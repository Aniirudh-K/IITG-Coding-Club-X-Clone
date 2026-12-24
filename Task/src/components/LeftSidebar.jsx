import xLogo from "../assets/x-logo.svg";
import homeIcon from "../assets/home-icon.svg";
import homeFilledIcon from "../assets/home-filled.svg";
import exploreIcon from "../assets/explore-icon.svg";
import notificationsIcon from "../assets/notification-icon.svg";
import notificationsFilledIcon from "../assets/notification-filled.svg";
import grokIcon from "../assets/grok-icon.svg";
import bookmarksIcon from "../assets/bookmark-icon.svg";
import bookmarksFilledIcon from "../assets/bookmark-filled.svg";
import profileIcon from "../assets/profile-icon.svg";
import profileFilledIcon from "../assets/profile-filled.svg";
import userAvatarIcon from "../assets/profile-circle-icon.svg";
import moreIcon from "../assets/more-icon.svg";
import "./LeftSidebar.css";
import { useState } from "react";

const nav_items = [
  { id: "home", label: "Home", icon: homeIcon, activeIcon: homeFilledIcon },
  {
    id: "explore",
    label: "Explore",
    icon: exploreIcon,
    activeIcon: exploreIcon,
  },
  {
    id: "notification",
    label: "Notifications",
    icon: notificationsIcon,
    activeIcon: notificationsFilledIcon,
  },
  { id: "grok", label: "Grok", icon: grokIcon, activeIcon: grokIcon },
  {
    id: "bookmarks",
    label: "Bookmarks",
    icon: bookmarksIcon,
    activeIcon: bookmarksFilledIcon,
  },
  {
    id: "profile",
    label: "Profile",
    icon: profileIcon,
    activeIcon: profileFilledIcon,
  },
];

export default function SidebarLeft({
  activeTab = "home",
  onSelectTab = () => {},
  onOpenComposer = () => {},
  onLogout = () => {},
  user = null,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <aside className="left-column">
      <div className="left-sidebar-wrap">
        <div className="logo-wrap">
          <button
            type="button"
            className="logo-btn"
            onClick={() => onSelectTab("home")}
          >
            <img src={xLogo} className="logo-img" />
          </button>
        </div>

        <nav className="nav-bar">
          {nav_items.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-btn ${isActive ? "active" : ""}`}
                onClick={() => onSelectTab(item.id)}
              >
                <span className="icon-wrap">
                  <img
                    src={isActive ? item.activeIcon : item.icon}
                    className="nav-icon"
                  />
                </span>
                <span className="nav-label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <button type="button" className="post-btn" onClick={onOpenComposer}>
          <span className="post-btn-label">Post</span>
        </button>

        <div className="user-profile-wrap">
          {menuOpen && (
            <div className="user-menu">
              <button type="button" className="logout-btn" onClick={onLogout}>
                Log out {user?.handle || ""}
              </button>
            </div>
          )}

          <button
            type="button"
            className="user-profile"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className="user-avatar-wrap">
              <img src={userAvatarIcon} className="user-avatar-icon" />
            </span>
            <div className="user-data">
              <span className="user-name">{user?.name || "User"}</span>
              <span className="user-handle">{user?.handle || "@user"}</span>
            </div>
            <img src={moreIcon} className="user-more-icon" />
          </button>
        </div>
      </div>
    </aside>
  );
}
