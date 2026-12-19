const StatCard = ({ title, value }) => {
  return (
    <div className="rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] p-4 sm:p-5 first:col-span-2 md:first:col-span-1">
      <h3 className="text-[var(--ff-fg-muted)] text-sm">{title}</h3>

      <h2 className="mt-3 text-3xl font-bold text-white">
        {value}
      </h2>
    </div>
  );
};

export default StatCard;