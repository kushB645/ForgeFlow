import React, { useEffect, useState } from "react";

import {
  FiCalendar,
  FiClock,
  FiArrowRight,
  FiMoreVertical,
} from "react-icons/fi";

import {
  getDashboardStats,
  getUpcomingPosts,
  getRecentPosts,
} from "../../services/dashboard.service.js";

import StatCard from "../../components/Card/StatCard";
import { useNavigate } from "react-router-dom";
import { HiOutlineDocumentText, HiOutlinePencilSquare } from "react-icons/hi2";

const Workspace = () => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    totalPosts: 0,
    draft: 0,
    scheduled: 0,
    published: 0,
    failed: 0,
  });

  const [upcomingPosts, setUpcomingPosts] = useState([]);
  const [recentPosts, setRecentPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [statsData, upcomingData, recentData] = await Promise.all([
          getDashboardStats(),
          getUpcomingPosts(),
          getRecentPosts(),
        ]);

        setStats(statsData);
        setUpcomingPosts(upcomingData);
        setRecentPosts(recentData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center text-white">
        Loading dashboard...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="relative isolate flex min-h-32 sm:min-h-44 items-center overflow-hidden rounded-3xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] px-4 py-5 sm:px-9">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(var(--ff-border-color)_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:linear-gradient(to_left,black,transparent)]" />
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-[.22em] text-[var(--ff-accent-text)]">ForgeFlow / Workspace</p>
          <h1 className="text-4xl font-semibold leading-tight tracking-[-.055em] sm:text-5xl">Your writing <em className="font-serif font-normal text-[var(--ff-accent-text)]">desk.</em></h1>
        </div>
        <img src="/story/typewriter.webp" alt="" className="absolute right-[4%] top-2 -z-10 hidden w-[32%] max-w-60 -rotate-6 drop-shadow-xl md:block" />
      </section>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
        <StatCard title="Total Posts" value={stats.totalPosts} />
        <StatCard title="Drafts" value={stats.draft} />
        <StatCard title="Scheduled" value={stats.scheduled} />
        <StatCard title="Published" value={stats.published} />
        <StatCard title="Failed" value={stats.failed} />
      </div>
      {/* Quick Actions */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        <div className="flex flex-col rounded-2xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] p-6">
          <div className="h-11 w-11 mb-2 rounded-lg bg-[var(--ff-surface-inset)] flex items-center justify-center">
            <HiOutlineDocumentText size={23} className=" text-[var(--ff-accent-text)]" />
          </div>

          <h2 className="my-2 text-xl font-semibold text-white">
            Draft from a topic
          </h2>

          <p className="mb-3 text-slate-400">
            Choose a topic and tone for an AI-assisted draft.
          </p>

          <button
            onClick={() => navigate("/new-post")}
            className="flex items-center mt-auto gap-2 font-semibold text-[var(--ff-accent-text)] hover:text-[var(--ff-accent-text)] cursor-pointer"
          >
            Start a draft <FiArrowRight size={20} />
          </button>
        </div>

        <div className="flex flex-col rounded-2xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] p-6">
          <div className="h-11 w-11 mb-2 rounded-lg bg-[var(--ff-surface-inset)] flex items-center justify-center">
            <HiOutlinePencilSquare size={23} className=" text-[var(--ff-accent-text)]" />
          </div>
          <h2 className="my-2 text-xl font-semibold text-white">
            Write from scratch
          </h2>
          <p className="mb-3 text-slate-400">
            Write, format and preview your own LinkedIn post.
          </p>
          <button
            onClick={() => navigate("/custom-post")}
            className="flex items-center mt-auto gap-2 font-semibold text-[var(--ff-accent-text)] hover:text-[var(--ff-accent-text)] cursor-pointer"
          >
            Open Editor <FiArrowRight size={20} />
          </button>
        </div>
      </section>
      {/* Drafts + Schedule */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Drafts */}

        <div className="lg:col-span-2">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-2xl font-bold text-white">Recent Posts</h2>

              <p className="text-slate-400">
                Your latest published posts.
              </p>
            </div>

            <button
              onClick={() => navigate("/content-library")}
              className="text-[var(--ff-accent-text)] hover:text-[var(--ff-accent-text)] transition"
            >
              View All
            </button>
          </div>

          <div className="mt-6 space-y-5">
            {recentPosts.length === 0 ? (
              <div className="rounded-2xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] px-6 py-10 text-center">
                <p className="text-slate-400">No published posts yet.</p>
              </div>
            ) : (
              recentPosts.map((post) => (
                <div
                  key={post._id}
                  className="group relative flex items-center rounded-2xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] px-3 py-4 sm:px-6 sm:py-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#ed5056]/40 hover:bg-[var(--ff-surface-raised)] hover:shadow-lg hover:shadow-[#ed5056]/10"
                >
                  {/* Image */}
                  {post.media?.[0]?.url ? (
                    <img
                      src={post.media[0].url}
                      alt="Post media"
                      className="h-12 w-12 shrink-0 rounded-2xl object-cover md:h-16 md:w-16 lg:h-20 lg:w-20"
                    />
                  ) : (
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--ff-surface-inset)] text-xs text-[var(--ff-fg-muted)] md:h-16 md:w-16 lg:h-20 lg:w-20">
                      No Image
                    </div>
                  )}

                  {/* Content */}
                  <div className="ml-4 min-w-0 flex-1 sm:pr-32">
                    <h3 className="pr-8 text-base font-semibold leading-6 text-white lg:pr-0 lg:text-xl">
                      {post.content?.slice(0, 50)}
                      {post.content?.length > 50 ? "..." : ""}
                    </h3>

                    <div className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-slate-400 lg:text-sm">
                      <span>
                        {post.publishedAt
                          ? new Date(post.publishedAt).toLocaleString("en-IN")
                          : "Recently published"}
                      </span>

                      <span className="h-1 w-1 shrink-0 rounded-full bg-slate-500"></span>

                      <span>
                        {post.content?.split(/\s+/).filter(Boolean).length || 0} words
                      </span>
                    </div>

                    {/* Status - below metadata on mobile */}
                    <span className="mt-2 inline-flex rounded-lg bg-emerald-500/10 px-2 py-1 text-[9px] font-semibold uppercase tracking-widest text-emerald-400 sm:absolute sm:right-12 sm:top-1/2 sm:mt-0 sm:-translate-y-1/2 sm:px-3 sm:text-[10px]">
                      Published
                    </span>
                  </div>

                  {/* More */}
                  <button
                    onClick={() => navigate(`/new-post/${post._id}`)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[var(--ff-fg-muted)] transition hover:bg-[var(--ff-surface-inset)] hover:text-white"
                  >
                    <FiMoreVertical size={18} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* ================= Schedule ================= */}

        <div>
          {/* Header */}

          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                Schedule
              </h2>

              <p className="mt-1 text-sm text-slate-400">Queue status</p>
            </div>

            <button
              onClick={() => navigate("/schedule")}
              className="group text-[var(--ff-accent-text)] transition hover:text-[var(--ff-accent-text)]"
            >
              <FiCalendar
                size={20}
                className="text-[var(--ff-fg-muted)] transition group-hover:text-[var(--ff-accent-text)]"
              />
            </button>
          </div>

          <div className="space-y-4">
            {upcomingPosts.length === 0 ? (
              <div className="rounded-2xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] p-5 text-center">
                <p className="text-sm text-slate-400">No posts scheduled.</p>
              </div>
            ) : (
              upcomingPosts.map((post, index) => {
                const scheduledDate = post.scheduledAt
                  ? new Date(post.scheduledAt)
                  : null;

                return (
                  <div
                    key={post._id}
                    className={`group rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 ${
                      index === 0
                        ? "border border-[var(--ff-border-color)] bg-[var(--ff-surface-raised)] hover:border-[#ed5056]/40"
                        : index === 1
                          ? "border border-[#ed5056]/40 bg-[var(--ff-surface)] hover:border-[#ed5056]"
                          : "border border-[var(--ff-border-color)] bg-[var(--ff-surface)] hover:border-[var(--ff-border-color)]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-xs font-semibold uppercase tracking-widest ${
                          index === 0
                            ? "text-[var(--ff-accent-text)]"
                            : index === 1
                              ? "text-[var(--ff-accent-text)]"
                              : "text-slate-400"
                        }`}
                      >
                        {scheduledDate
                          ? scheduledDate.toLocaleString("en-IN", {
                              day: "numeric",
                              month: "short",
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "Scheduled"}
                      </span>

                      {index === 0 ? (
                        <span className="text-[var(--ff-accent-text)]">⚡</span>
                      ) : (
                        <FiClock size={18} className="text-[var(--ff-fg-muted)]" />
                      )}
                    </div>

                    <h3 className="mt-4 text-base font-semibold leading-snug text-white sm:text-lg">
                      {post.content?.slice(0, 60)}
                      {post.content?.length > 60 ? "..." : ""}
                    </h3>

                    <div className="mt-3 flex flex-wrap items-center text-xs text-slate-400 sm:text-sm">
                      <span>LinkedIn</span>

                      <span className="mx-3 h-1 w-1 rounded-full bg-slate-500"></span>

                      <span>Ready</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Cards will come here */}
      </section>
      {/* Analytics */}
      <section className="mt-14">
        <div className="flex flex-col gap-6 rounded-2xl border border-[var(--ff-border-color)] bg-[var(--ff-surface)] px-5 py-6 transition-all duration-300 hover:border-[var(--ff-border-color)] hover:bg-[var(--ff-surface-raised)] sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center gap-4 sm:gap-6">
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#ed5056]/10">
              <FiArrowRight className="text-[var(--ff-accent-text)]" size={24} />
            </div>

            <div>
              <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                Content Overview
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                You currently have {stats.totalPosts} total posts in ForgeFlow.
              </p>
            </div>
          </div>

          <div className="flex w-full items-center justify-between gap-4 sm:w-auto sm:justify-start sm:gap-5">
            <div className="rounded-xl bg-[var(--ff-surface-inset)] px-4 py-3 text-center">
              <p className="text-xs text-[var(--ff-fg-muted)]">Published</p>

              <p className="text-lg font-semibold text-emerald-400 sm:text-xl">
                {stats.published}
              </p>
            </div>

            <div className="rounded-xl bg-[var(--ff-surface-inset)] px-4 py-3 text-center">
              <p className="text-xs text-[var(--ff-fg-muted)]">Scheduled</p>

              <p className="text-xl font-semibold text-[var(--ff-accent-text)]">
                {stats.scheduled}
              </p>
            </div>

            <div className="rounded-xl bg-[var(--ff-surface-inset)] px-4 py-3 text-center">
              <p className="text-xs text-[var(--ff-fg-muted)]">Drafts</p>

              <p className="text-xl font-semibold text-amber-400">
                {stats.draft}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Workspace;
