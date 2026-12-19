import { FiCalendar, FiClock, FiCheckCircle, FiFileText } from "react-icons/fi";

const ScheduleStats = ({ posts }) => {
  const scheduledPosts = posts.filter((post) => post.status === "scheduled");

  const publishedPosts = posts.filter((post) => post.status === "published");

  const draftPosts = posts.filter((post) => post.status === "draft");

  const today = new Date().toDateString();

  const scheduledToday = scheduledPosts.filter(
    (post) =>
      post.scheduledAt && new Date(post.scheduledAt).toDateString() === today
  );
  const stats = [
    {
      title: "Scheduled Today",
      value: scheduledToday.length,
      subtitle: "Posts queued today",
      icon: <FiCalendar size={22} />,
      color: "text-[var(--ff-accent-text)]",
      bg: "bg-[#ed5056]/10",
    },
    {
      title: "Upcoming",
      value: scheduledPosts.length,
      subtitle: "Scheduled posts",
      icon: <FiClock size={22} />,
      color: "text-[var(--ff-accent-text)]",
      bg: "bg-[#ed5056]/10",
    },
    {
      title: "Published",
      value: publishedPosts.length,
      subtitle: "Successfully published",
      icon: <FiCheckCircle size={22} />,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Drafts",
      value: draftPosts.length,
      subtitle: "Ready for scheduling",
      icon: <FiFileText size={22} />,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.title}
          className="group rounded-2xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] p-3 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ed5056]/40 hover:shadow-xl"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs sm:text-sm text-slate-400">{item.title}</p>

              <h2 className="mt-2 text-2xl sm:text-4xl font-bold text-white">
                {item.value}
              </h2>

              <p className="hidden sm:block mt-2 text-sm text-[var(--ff-fg-muted)]">{item.subtitle}</p>
            </div>

            <div
              className={`hidden sm:flex h-12 w-12 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
            >
              {item.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ScheduleStats;
