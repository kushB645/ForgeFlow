import { FiChevronRight } from "react-icons/fi";

const SettingCard = ({
  icon,
  title,
  description,
  items = [],
  buttonText,
  onClick,
}) => {
  return (
    <div className="group rounded-2xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] p-4 sm:p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#ed5056]/40">
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 sm:h-14 sm:w-14 items-center justify-center rounded-xl bg-[#ed5056]/10 text-[var(--ff-accent-text)]">
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold text-white">
            {title}
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-400">
            {description}
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="my-6 border-t border-[var(--ff-border-color)]"></div>

      {/* Options */}
      <div className="space-y-3">
        {items.map((item, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)]/40 px-4 py-3 transition hover:border-[#ed5056]/30 hover:bg-[var(--ff-bg)]"
          >
            <span className="text-sm text-slate-300">
              {item}
            </span>

            <FiChevronRight className="text-[var(--ff-fg-muted)] transition group-hover:text-[var(--ff-accent-text)]" />
          </div>
        ))}
      </div>

      {/* Footer */}
      <button
        onClick={onClick}
        className="mt-6 w-full rounded-xl bg-[#ed5056] py-3 font-semibold text-[#191b1e] transition hover:opacity-90"
      >
        {buttonText}
      </button>
    </div>
  );
};

export default SettingCard;