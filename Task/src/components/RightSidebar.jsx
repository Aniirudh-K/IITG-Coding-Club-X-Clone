import "./RightSidebar.css";
import searchIcon from "../assets/search-icon.svg";

const DEFAULT_NEWS = [
  {
    id: "n1",
    title: "Web Track recruitment sprints ramp up across campus",
    meta: "2 hours ago · Tech · 14.2K posts",
  },
  {
    id: "n2",
    title: "React + Vite + Express stacks take center stage",
    meta: "5 hours ago · Engineering · 8.9K posts",
  },
  {
    id: "n3",
    title: "AI assistants spark debates on thread workflows",
    meta: "Trending now · AI · 21.4K posts",
  },
];

const DEFAULT_TRENDS = [
  {
    id: "t1",
    category: "Trending in India",
    topic: "#buildinpublic",
    posts: "18.4K posts",
  },
  {
    id: "t2",
    category: "Software · Trending",
    topic: "TypeScript",
    posts: "42.1K posts",
  },
  {
    id: "t3",
    category: "Technology · Trending",
    topic: "MongoDB",
    posts: "9,820 posts",
  },
  {
    id: "t4",
    category: "Design · Trending",
    topic: "CSS Grid & Flex",
    posts: "6,310 posts",
  },
];

export default function SidebarRight({
  searchQuery = "",
  onSearchChange = () => {},
  news = DEFAULT_NEWS,
  trends = DEFAULT_TRENDS,
}) {
  return (
    <aside className="right-column">
      <div className="right-sidebar-wrap">
        <div className="search-wrap">
          <label className="search-pill">
            <img src={searchIcon} className="search-icon" />
            <input
              type="search"
              className="search-input"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </label>
        </div>

        <section className="card">
          <h2 className="card-title">Today's News</h2>
          <div className="card-list">
            {news.map((item) => (
              <button key={item.id} type="button" className="news-row">
                <span className="news-headline">{item.title}</span>
                <span className="news-data">{item.meta}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <h2 className="card-title">What's Happening</h2>
          <div className="card-list">
            {trends.map((trend) => (
              <button key={trend.id} type="button" className="trends-row" >
                <span className="trend-category">{trend.category}</span>
                <span className="trend-topic">{trend.topic}</span>
                <span className="trend-data">{trend.posts}</span>
              </button>
            ))}
          </div>
        </section>

        <div className="sidebar-footer">
          <span>Terms of Service</span>
          <span>Privacy Policy</span>
          <span>Cookie Policy</span>
          <span>© 2026 X Corp.</span>
        </div>
      </div>
    </aside>
  );
}
