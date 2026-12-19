import { FiPlus } from "react-icons/fi";

const CreateNewCard = ({ onClick }) => {
  return (
    <button onClick={onClick}
     className="group flex h-full min-h-64 p-6 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--ff-border-color)] bg-[var(--ff-surface)] transition-all duration-300 hover:border-[#ed5056] hover:bg-[#ed5056]/5">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--ff-surface-inset)] transition group-hover:bg-[#ed5056]/20">
        <FiPlus className="text-3xl text-[var(--ff-accent-text)]" />
      </div>

      <h3 className="mt-6 text-2xl font-semibold text-white">
        Create New Entry
      </h3>

      <p className="mt-2 text-center text-slate-400">
        Start a new draft or post
      </p>
    </button>
  );
};

export default CreateNewCard;