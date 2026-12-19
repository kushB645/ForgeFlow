import { FiGlobe, FiThumbsUp, FiMessageCircle, FiSend } from "react-icons/fi";
import { useAuth } from "../../context/AuthContext";

const LinkedInPreview = ({ title, content, hashtags, media }) => {
  const { user } = useAuth();

  const hashtagList = hashtags
    ? hashtags
        .split(",")
        .map((tag) => tag.trim().replace(/^#/, ""))
        .filter(Boolean)
    : [];

  return (
    <section
      id="linkedin-preview"
      className="flex h-full min-h-0 flex-col overflow-hidden rounded-2xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] shadow-lg"
    >
      {/* Header */}
      <div className="shrink-0 border-b border-[var(--ff-border-color)] p-5">
        <h2 className="text-xl font-semibold text-white">LinkedIn Preview</h2>

        <p className="mt-1 text-sm text-slate-400">
          Live preview of your post.
        </p>
      </div>

      {/* Preview */}
      <div className="min-h-0 flex-1 overflow-y-auto p-5">
        <div className="rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)] p-5">
          {/* Profile */}
          <div className="flex items-center gap-3">
            <img
              src={user?.avatar}
              alt={user?.fullName || "Profile"}
              className="h-12 w-12 shrink-0 rounded-full object-cover"
            />

            <div className="min-w-0">
              <h3 className="truncate font-semibold text-white">
                {user?.fullName || "Your Name"}
              </h3>

              <p className="truncate text-sm text-slate-400">
                {user?.headline || "Frontend Developer"}
              </p>

              <div className="mt-1 flex items-center gap-1 text-xs text-[var(--ff-fg-muted)]">
                <span>Now</span>
                <FiGlobe size={12} />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="mt-5">
            {title && (
              <h2 className="mb-3 text-xl font-semibold text-white">{title}</h2>
            )}

            <p className="whitespace-pre-wrap leading-7 text-slate-300">
              {content || "Start writing your LinkedIn post..."}
            </p>

            {/* Hashtags */}
            {hashtagList.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {hashtagList.map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="text-sm text-[var(--ff-accent-text)]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Image */}
          {media ? (
            <img
              src={URL.createObjectURL(media)}
              alt="Post"
              className="mt-5 h-48 w-full rounded-xl object-cover"
            />
          ) : (
            <div className="mt-5 flex h-48 items-center justify-center rounded-xl border border-dashed border-[var(--ff-border-color)] bg-[var(--ff-surface-inset)] text-[var(--ff-fg-muted)]">
              Featured Image Preview
            </div>
          )}

          {/* Stats */}
          <div className="mt-5 flex items-center justify-between border-t border-[var(--ff-border-color)] pt-4 text-sm text-[var(--ff-fg-muted)]">
            <span>👍 142 Likes</span>

            <span>18 Comments • 7 Reposts</span>
          </div>

          {/* Actions */}
          <div className="mt-3 grid grid-cols-3 border-t border-[var(--ff-border-color)] pt-3">
            <button
              type="button"
              className="flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-sm text-slate-400 transition hover:bg-[var(--ff-surface-inset)] hover:text-[var(--ff-accent-text)]"
            >
              <FiThumbsUp size={15} className="shrink-0" />
              <span>Like</span>
            </button>

            <button
              type="button"
              className="flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-sm text-slate-400 transition hover:bg-[var(--ff-surface-inset)] hover:text-[var(--ff-accent-text)]"
            >
              <FiMessageCircle size={15} className="shrink-0" />
              <span>Comment</span>
            </button>

            <button
              type="button"
              className="flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-sm text-slate-400 transition hover:bg-[var(--ff-surface-inset)] hover:text-[var(--ff-accent-text)]"
            >
              <FiSend size={15} className="shrink-0" />
              <span>Send</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LinkedInPreview;
