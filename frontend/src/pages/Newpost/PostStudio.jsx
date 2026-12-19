import { HiOutlinePencilSquare } from "react-icons/hi2";
import { FiTag, FiPlus } from "react-icons/fi";

const PostStudio = ({
  formData,
  setFormData,
  media,
  setMedia,
  hashtagsInput,
  setHashtagsInput,
  handleGenerate,
  loading,
}) => {
  return (
    <section className="flex min-h-[34rem] lg:h-[calc(100svh-10rem)] flex-col rounded-2xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] shadow-lg">
      {/* Header */}
      <div className="border-b border-[var(--ff-border-color)] p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#ed5056]/15">
            <HiOutlinePencilSquare className="text-2xl text-[var(--ff-accent-text)]" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-white">Post Studio</h2>

            <p className="mt-1 text-sm text-slate-400">
              Choose how your draft should read.
            </p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 pb-10 scrollbar-hide">
        {/* Topic */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Post Topic
          </label>

          <input
            type="text"
            value={formData.topic}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                topic: e.target.value,
              }))
            }
            placeholder="e.g. Mastering React Context API"
            className="w-full rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)] px-4 py-3 text-white placeholder:text-[var(--ff-fg-muted)] focus:border-[#ed5056] focus:outline-none"
          />
        </div>

        {/* Dropdowns */}
        <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm text-slate-300">Tone</label>

            <select
              value={formData.tone}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  tone: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)] px-4 py-3 text-white focus:border-[#ed5056] focus:outline-none text-xs"
            >
              <option>Professional</option>
              <option>Educational</option>
              <option>Storytelling</option>
              <option>Friendly</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Audience
            </label>

            <select
              value={formData.audience}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  audience: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)] px-4 py-3 text-white focus:border-[#ed5056] focus:outline-none text-xs"
            >
              <option>Developers</option>
              <option>Recruiters</option>
              <option>Students</option>
              <option>Founders</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm text-slate-300">Length</label>

            <select
              value={formData.length}
              onChange={(e) =>
                setFormData((prev) => ({
                  ...prev,
                  length: e.target.value,
                }))
              }
              className="w-full rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)] px-4 py-3 text-white focus:border-[#ed5056] focus:outline-none text-xs"
            >
              <option>Short</option>
              <option>Medium</option>
              <option>Long</option>
            </select>
          </div>
        </div>

        {/* Tags */}
        {/* Hashtags */}
        <div className="mb-6">
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Hashtags
          </label>

          <input
            type="text"
            value={hashtagsInput}
            onChange={(e) => {
              const value = e.target.value;

              setHashtagsInput(value);

              setFormData((prev) => ({
                ...prev,
                hashtags: value
                  .split(",")
                  .map((tag) => tag.trim().replace(/^#/, ""))
                  .filter(Boolean),
              }));
            }}
            placeholder="react, javascript, frontend"
            className="w-full rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)] px-4 py-3 text-white placeholder:text-[var(--ff-fg-muted)] focus:border-[#ed5056] focus:outline-none"
          />

          {formData.hashtags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {formData.hashtags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#ed5056]/10 px-3 py-1 text-xs text-[var(--ff-accent-text)]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="mb-8">
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Additional Instructions
          </label>

          <textarea
            rows={5}
            value={formData.instructions}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                instructions: e.target.value,
              }))
            }
            placeholder="Mention Context API, keep it beginner friendly and end with a question..."
            className="w-full resize-none rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)] px-4 py-3 text-white placeholder:text-[var(--ff-fg-muted)] focus:border-[#ed5056] focus:outline-none"
          />
        </div>

        {/* Generated Content */}
        <div className="mb-8">
          <label className="mb-2 block text-sm font-medium text-slate-300">
            Generated Post
          </label>

          <textarea
            rows={12}
            value={formData.content}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                content: e.target.value,
              }))
            }
            placeholder="Your AI-generated LinkedIn post will appear here..."
            className="w-full resize-none rounded-xl border border-[var(--ff-border-color)] bg-[var(--ff-bg)] px-4 py-3 text-white placeholder:text-[var(--ff-fg-muted)] focus:border-[#ed5056] focus:outline-none"
          />

          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-[var(--ff-fg-muted)]">
              {formData.content.length} characters
            </span>

            <span
              className={`${
                formData.content.length > 3000
                  ? "text-[var(--ff-accent-text)]"
                  : "text-emerald-400"
              }`}
            >
              LinkedIn Ready
            </span>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-8">
          <label className="mb-3 block text-sm font-medium text-slate-300">
            Featured Image
          </label>

          <label
            htmlFor="image"
            className="flex h-44 cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[var(--ff-border-color)] bg-[var(--ff-bg)] hover:border-[#ed5056] transition"
          >
            <span className="text-5xl">🖼️</span>

            <p className="mt-4 text-white font-medium">Upload Image</p>

            <p className="text-sm text-slate-400">
              Drag & Drop or Click to Browse
            </p>

            <input
              id="image"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => setMedia(e.target.files[0])}
            />
          </label>
          {media && (
            <p className="mt-3 text-center text-sm text-[var(--ff-accent-text)]">
              {media.name}
            </p>
          )}
        </div>

        {/* Quick Options */}
        <div className="mb-8 flex flex-wrap gap-3">
          <button className="rounded-full border border-[var(--ff-border-color)] px-4 py-2 text-sm text-slate-300 hover:border-[#ed5056] hover:text-[var(--ff-accent-text)]">
            😊 Emojis
          </button>

          <button className="rounded-full border border-[var(--ff-border-color)] px-4 py-2 text-sm text-slate-300 hover:border-[#ed5056] hover:text-[var(--ff-accent-text)]">
            #️⃣ Hashtags
          </button>

          <button className="rounded-full border border-[var(--ff-border-color)] px-4 py-2 text-sm text-slate-300 hover:border-[#ed5056] hover:text-[var(--ff-accent-text)]">
            📢 CTA
          </button>
        </div>
      </div>

      {/* Generate */}
      <div className="border-t border-[var(--ff-border-color)] p-6">
        <button
          onClick={handleGenerate}
          disabled={loading}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#ed5056] py-3.5 font-semibold text-[#191b1e] transition hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <HiOutlinePencilSquare className="text-lg" />

          {loading ? "Generating..." : "Generate LinkedIn Post"}
        </button>
      </div>
    </section>
  );
};

export default PostStudio;
