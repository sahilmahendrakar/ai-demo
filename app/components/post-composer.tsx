"use client";

import { useActionState, useState } from "react";

import {
  createStudentPostAction,
  type CreatePostState,
} from "../actions";
import type { Audience } from "../lib/posts";

const AUDIENCES: Audience[] = ["Students", "Alumni", "All"];

const initialState: CreatePostState = { status: "idle" };

function Avatar({ initials }: { initials: string }) {
  return (
    <div
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-sm font-semibold text-white shadow-sm"
      aria-hidden
    >
      {initials}
    </div>
  );
}

export function PostComposer() {
  const [state, formAction, pending] = useActionState(
    createStudentPostAction,
    initialState,
  );
  const [audience, setAudience] = useState<Audience>("Students");
  const [formKey, setFormKey] = useState(0);
  const [prevState, setPrevState] = useState<CreatePostState>(initialState);
  if (state !== prevState) {
    setPrevState(state);
    if (state.status === "success") {
      setFormKey((k) => k + 1);
      setAudience("Students");
    }
  }

  return (
    <section
      id="composer"
      className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900/60"
    >
      <form
        key={formKey}
        action={formAction}
        className="flex items-start gap-3"
        noValidate
      >
        <Avatar initials="You" />
        <div className="flex-1 space-y-3">
          <div className="grid gap-3 sm:grid-cols-[1fr_140px]">
            <div>
              <label htmlFor="composer-name" className="sr-only">
                Your name
              </label>
              <input
                id="composer-name"
                name="name"
                type="text"
                placeholder="Your name"
                autoComplete="name"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-white/30 dark:focus:bg-zinc-900 dark:focus:ring-white/10"
              />
              {state.fieldErrors?.name ? (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {state.fieldErrors.name}
                </p>
              ) : null}
            </div>
            <div>
              <label htmlFor="composer-grad-year" className="sr-only">
                Grad year
              </label>
              <input
                id="composer-grad-year"
                name="gradYear"
                type="number"
                inputMode="numeric"
                placeholder="Grad year"
                min={1950}
                max={new Date().getFullYear() + 8}
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-white/30 dark:focus:bg-zinc-900 dark:focus:ring-white/10"
              />
              {state.fieldErrors?.gradYear ? (
                <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                  {state.fieldErrors.gradYear}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label htmlFor="composer-title" className="sr-only">
              Post title
            </label>
            <input
              id="composer-title"
              name="title"
              type="text"
              placeholder="Title — what's this post about?"
              maxLength={140}
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-white/30 dark:focus:bg-zinc-900 dark:focus:ring-white/10"
            />
            {state.fieldErrors?.title ? (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {state.fieldErrors.title}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="composer-body" className="sr-only">
              What&apos;s happening at Tech?
            </label>
            <textarea
              id="composer-body"
              name="body"
              rows={3}
              placeholder="What's happening at Tech? Share an update, a question, or a photo from the halls…"
              className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm leading-relaxed placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-white/30 dark:focus:bg-zinc-900 dark:focus:ring-white/10"
            />
            {state.fieldErrors?.body ? (
              <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
                {state.fieldErrors.body}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="composer-tags" className="sr-only">
              Tags
            </label>
            <input
              id="composer-tags"
              name="tags"
              type="text"
              placeholder="Tags (comma or space separated, e.g. robotics, ap-physics)"
              className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-white/30 dark:focus:bg-zinc-900 dark:focus:ring-white/10"
            />
          </div>

          <input type="hidden" name="audience" value={audience} />
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Audience:
            </span>
            {AUDIENCES.map((aud) => {
              const active = aud === audience;
              return (
                <button
                  key={aud}
                  type="button"
                  onClick={() => setAudience(aud)}
                  aria-pressed={active}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    active
                      ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                      : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10"
                  }`}
                >
                  {aud === "All" ? "Students & Alumni" : aud}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-white/5">
            <div
              className="text-sm"
              role={state.status === "error" ? "alert" : "status"}
              aria-live="polite"
            >
              {state.status === "error" && state.message ? (
                <span className="text-rose-600 dark:text-rose-400">
                  {state.message}
                </span>
              ) : null}
              {state.status === "success" && state.message ? (
                <span className="text-emerald-600 dark:text-emerald-400">
                  {state.message}
                </span>
              ) : null}
            </div>
            <button
              type="submit"
              disabled={pending}
              className="rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {pending ? "Posting…" : "Post to forum"}
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
