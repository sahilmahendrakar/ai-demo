type Audience = "Students" | "Alumni" | "All";

type Post = {
  id: string;
  author: {
    name: string;
    handle: string;
    role: "Student" | "Alumni" | "Faculty";
    gradYear: number;
    initials: string;
  };
  audience: Audience;
  postedAt: string;
  title: string;
  body: string;
  tags: string[];
  image?: {
    label: string;
    accent: string;
  };
  reactions: number;
  comments: number;
  shares: number;
};

const navLinks = [
  { label: "Feed", href: "#feed", active: true },
  { label: "Clubs", href: "#clubs" },
  { label: "Alumni", href: "#alumni" },
  { label: "Guidelines", href: "#guidelines" },
];

const audienceFilters: Audience[] = ["All", "Students", "Alumni"];

const popularTags = [
  "#college-apps",
  "#robotics",
  "#senior-year",
  "#alumni-network",
  "#internships",
  "#math-team",
  "#tech-jobs",
  "#campus-life",
];

const guidelines = [
  "Be respectful — every Engineer, every era.",
  "Keep it Brooklyn Tech. No spam or off-topic promos.",
  "Credit sources when sharing notes or photos.",
  "Use tags so the right people see your post.",
];

const highlights = [
  {
    title: "Open House Recap",
    detail: "Photos and stories from this weekend's campus tour.",
    meta: "42 posts this week",
  },
  {
    title: "Alumni AMA: Class of 2014",
    detail: "Engineers turned founders take your questions Friday at 7pm.",
    meta: "Hosted by the Alumni Council",
  },
  {
    title: "Robotics Regionals",
    detail: "Team 334 is heading to NYC Regionals — wish them luck!",
    meta: "Updated 2h ago",
  },
];

const posts: Post[] = [
  {
    id: "1",
    author: {
      name: "Priya Shah",
      handle: "priya.s",
      role: "Student",
      gradYear: 2026,
      initials: "PS",
    },
    audience: "Students",
    postedAt: "12 min ago",
    title: "Anyone else surviving Mr. Alvarez's AP Physics problem set?",
    body: "Stuck on problem 7 — the pulley one. Dropping a photo of my whiteboard work. Would love a second pair of eyes before tomorrow's review session in room 4W7.",
    tags: ["#ap-physics", "#study-group", "#senior-year"],
    image: {
      label: "Whiteboard photo",
      accent: "from-amber-200 via-orange-200 to-rose-200",
    },
    reactions: 38,
    comments: 14,
    shares: 3,
  },
  {
    id: "2",
    author: {
      name: "Marcus Chen",
      handle: "marcus.c",
      role: "Alumni",
      gradYear: 2014,
      initials: "MC",
    },
    audience: "All",
    postedAt: "1 hr ago",
    title: "Hiring two BTHS interns for the summer at our Brooklyn startup",
    body: "We just opened paid summer internships for current juniors and seniors — full-stack, ML ops, and product design tracks. Tech alumni get priority review. Reply or DM for the application link.",
    tags: ["#internships", "#alumni-network", "#tech-jobs"],
    reactions: 124,
    comments: 32,
    shares: 21,
  },
  {
    id: "3",
    author: {
      name: "Jordan Rivera",
      handle: "jordan.r",
      role: "Student",
      gradYear: 2027,
      initials: "JR",
    },
    audience: "Students",
    postedAt: "3 hr ago",
    title: "Robotics build season — pit photos from last night",
    body: "Drivetrain is finally holding together. Huge thanks to the alumni who came by to help wire the new control board. Posting a few pit shots so the rest of the team can see the progress.",
    tags: ["#robotics", "#team-334", "#campus-life"],
    image: {
      label: "Robotics pit photo",
      accent: "from-sky-200 via-blue-200 to-indigo-300",
    },
    reactions: 87,
    comments: 9,
    shares: 5,
  },
  {
    id: "4",
    author: {
      name: "Dr. Lena Park",
      handle: "lena.park",
      role: "Alumni",
      gradYear: 2006,
      initials: "LP",
    },
    audience: "Alumni",
    postedAt: "Yesterday",
    title: "Mentorship matchups for the spring cohort are live",
    body: "If you signed up to mentor a current Engineer, check your inbox today — we paired everyone by major interest and borough. New mentors still welcome; we have a waitlist of 60 students.",
    tags: ["#alumni-network", "#mentorship"],
    reactions: 56,
    comments: 11,
    shares: 8,
  },
];

function AudiencePill({ audience }: { audience: Audience }) {
  const styles: Record<Audience, string> = {
    Students: "bg-amber-100 text-amber-900 dark:bg-amber-300/20 dark:text-amber-200",
    Alumni: "bg-indigo-100 text-indigo-900 dark:bg-indigo-400/20 dark:text-indigo-200",
    All: "bg-emerald-100 text-emerald-900 dark:bg-emerald-400/20 dark:text-emerald-200",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[audience]}`}
    >
      {audience === "All" ? "Students & Alumni" : audience}
    </span>
  );
}

function Avatar({ initials, role }: { initials: string; role: Post["author"]["role"] }) {
  const ring =
    role === "Alumni"
      ? "from-indigo-500 to-sky-500"
      : role === "Faculty"
        ? "from-emerald-500 to-teal-500"
        : "from-amber-400 to-orange-500";
  return (
    <div
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${ring} text-sm font-semibold text-white shadow-sm`}
      aria-hidden
    >
      {initials}
    </div>
  );
}

function PostCard({ post }: { post: Post }) {
  return (
    <article className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:border-zinc-300 hover:shadow-md dark:border-white/10 dark:bg-zinc-900/60 dark:hover:border-white/20">
      <header className="flex items-start gap-3">
        <Avatar initials={post.author.initials} role={post.author.role} />
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold text-zinc-900 dark:text-zinc-50">
              {post.author.name}
            </span>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              @{post.author.handle}
            </span>
            <span className="text-zinc-300 dark:text-zinc-600">·</span>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              {post.author.role} · {post.author.role === "Faculty" ? "Faculty" : `'${String(post.author.gradYear).slice(-2)}`}
            </span>
            <span className="text-zinc-300 dark:text-zinc-600">·</span>
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              {post.postedAt}
            </span>
          </div>
          <div className="mt-1">
            <AudiencePill audience={post.audience} />
          </div>
        </div>
        <button
          type="button"
          className="rounded-full p-2 text-zinc-400 transition hover:bg-zinc-100 hover:text-zinc-700 dark:hover:bg-white/5 dark:hover:text-zinc-200"
          aria-label="More options"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="1" />
            <circle cx="19" cy="12" r="1" />
            <circle cx="5" cy="12" r="1" />
          </svg>
        </button>
      </header>

      <div className="mt-4">
        <h3 className="text-lg font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          {post.title}
        </h3>
        <p className="mt-2 text-zinc-700 leading-relaxed dark:text-zinc-300">
          {post.body}
        </p>
      </div>

      {post.image ? (
        <div
          className={`mt-4 flex h-56 items-end overflow-hidden rounded-xl bg-gradient-to-br ${post.image.accent} p-4 text-sm font-medium text-zinc-800/80`}
        >
          <span className="rounded-full bg-white/70 px-3 py-1 backdrop-blur">
            {post.image.label}
          </span>
        </div>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:bg-white/5 dark:text-zinc-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <footer className="mt-4 flex items-center justify-between border-t border-zinc-100 pt-3 text-sm text-zinc-500 dark:border-white/5 dark:text-zinc-400">
        <button
          type="button"
          className="flex items-center gap-2 rounded-full px-3 py-1.5 transition hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-500/10 dark:hover:text-rose-300"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <span>{post.reactions}</span>
        </button>
        <button
          type="button"
          className="flex items-center gap-2 rounded-full px-3 py-1.5 transition hover:bg-sky-50 hover:text-sky-600 dark:hover:bg-sky-500/10 dark:hover:text-sky-300"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
          </svg>
          <span>{post.comments} comments</span>
        </button>
        <button
          type="button"
          className="flex items-center gap-2 rounded-full px-3 py-1.5 transition hover:bg-emerald-50 hover:text-emerald-600 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-300"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="18" cy="5" r="3" />
            <circle cx="6" cy="12" r="3" />
            <circle cx="18" cy="19" r="3" />
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
          </svg>
          <span>{post.shares}</span>
        </button>
        <button
          type="button"
          className="flex items-center gap-2 rounded-full px-3 py-1.5 transition hover:bg-zinc-100 hover:text-zinc-900 dark:hover:bg-white/5 dark:hover:text-zinc-100"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
          <span className="hidden sm:inline">Save</span>
        </button>
      </footer>
    </article>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen w-full bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <header className="sticky top-0 z-20 border-b border-zinc-200/80 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3 sm:px-6">
          <a href="#" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-700 to-amber-500 font-bold text-white shadow-sm">
              BT
            </span>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight">
                Brooklyn Tech Forum
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                For Engineers, by Engineers
              </div>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-1 ml-6">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                  link.active
                    ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                    : "text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-white/5 dark:hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <label className="relative hidden sm:block">
              <span className="sr-only">Search the forum</span>
              <svg
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="search"
                placeholder="Search posts, tags, alumni…"
                className="w-64 rounded-full border border-zinc-200 bg-white py-2 pl-9 pr-3 text-sm placeholder:text-zinc-400 focus:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-white/30 dark:focus:ring-white/10"
              />
            </label>
            <button
              type="button"
              className="rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Sign in
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 p-8 text-white shadow-lg sm:p-10">
          <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-amber-400/30 blur-3xl" aria-hidden />
          <div className="absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-sky-300/20 blur-3xl" aria-hidden />
          <div className="relative max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-medium uppercase tracking-wide">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
              Brooklyn Tech students & alumni
            </span>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
              The forum for every Engineer — from freshman lab to alumni boardroom.
            </h1>
            <p className="mt-3 text-base text-blue-100 sm:text-lg">
              Share notes from class, swap photos from the halls of DeKalb, post
              internship leads, and keep the Brooklyn Tech network buzzing.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#composer"
                className="rounded-full bg-amber-400 px-5 py-2.5 text-sm font-semibold text-blue-950 transition hover:bg-amber-300"
              >
                Start a post
              </a>
              <a
                href="#feed"
                className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Browse the feed
              </a>
            </div>
          </div>
        </section>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <section
              id="composer"
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900/60"
            >
              <div className="flex items-start gap-3">
                <Avatar initials="You" role="Student" />
                <div className="flex-1">
                  <label htmlFor="new-post" className="sr-only">
                    What&apos;s happening at Tech?
                  </label>
                  <textarea
                    id="new-post"
                    rows={3}
                    placeholder="What's happening at Tech? Share an update, a question, or a photo from the halls…"
                    className="w-full resize-none rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm leading-relaxed placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:border-white/10 dark:bg-zinc-950 dark:text-zinc-100 dark:placeholder:text-zinc-500 dark:focus:border-white/30 dark:focus:bg-zinc-900 dark:focus:ring-white/10"
                  />

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                      Audience:
                    </span>
                    {audienceFilters.map((aud, index) => (
                      <button
                        key={aud}
                        type="button"
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          index === 0
                            ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                            : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10"
                        }`}
                      >
                        {aud === "All" ? "Students & Alumni" : aud}
                      </button>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 pt-3 dark:border-white/5">
                    <div className="flex items-center gap-1 text-zinc-500 dark:text-zinc-400">
                      <button
                        type="button"
                        className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-500/10 dark:hover:text-blue-300"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                          <circle cx="8.5" cy="8.5" r="1.5" />
                          <polyline points="21 15 16 10 5 21" />
                        </svg>
                        Photo
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition hover:bg-emerald-50 hover:text-emerald-700 dark:hover:bg-emerald-500/10 dark:hover:text-emerald-300"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
                          <line x1="7" y1="7" x2="7.01" y2="7" />
                        </svg>
                        Tag
                      </button>
                      <button
                        type="button"
                        className="flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition hover:bg-amber-50 hover:text-amber-700 dark:hover:bg-amber-500/10 dark:hover:text-amber-300"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="10" />
                          <line x1="2" y1="12" x2="22" y2="12" />
                          <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                        </svg>
                        Club
                      </button>
                    </div>
                    <button
                      type="button"
                      className="rounded-full bg-blue-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800 disabled:opacity-50"
                    >
                      Post to forum
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section id="feed" aria-labelledby="feed-heading" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2
                  id="feed-heading"
                  className="text-lg font-semibold tracking-tight"
                >
                  Latest from the halls
                </h2>
                <div className="flex items-center gap-1 rounded-full border border-zinc-200 bg-white p-0.5 text-xs font-medium dark:border-white/10 dark:bg-zinc-900">
                  {audienceFilters.map((aud, index) => (
                    <button
                      key={aud}
                      type="button"
                      className={`rounded-full px-3 py-1 transition ${
                        index === 0
                          ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                          : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white"
                      }`}
                    >
                      {aud === "All" ? "Everyone" : aud}
                    </button>
                  ))}
                </div>
              </div>

              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </section>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            <section
              id="guidelines"
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900/60"
            >
              <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Community guidelines
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                {guidelines.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section
              id="alumni"
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900/60"
            >
              <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Around campus & beyond
              </h2>
              <ul className="mt-3 space-y-4">
                {highlights.map((item) => (
                  <li key={item.title}>
                    <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                      {item.title}
                    </div>
                    <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-300">
                      {item.detail}
                    </p>
                    <div className="mt-1 text-xs text-zinc-400 dark:text-zinc-500">
                      {item.meta}
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section
              id="clubs"
              className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900/60"
            >
              <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                Popular tags
              </h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <a
                    key={tag}
                    href="#"
                    className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-700 transition hover:bg-blue-100 hover:text-blue-800 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-blue-500/10 dark:hover:text-blue-200"
                  >
                    {tag}
                  </a>
                ))}
              </div>
            </section>
          </aside>
        </div>

        <footer className="mt-12 border-t border-zinc-200 pt-6 text-sm text-zinc-500 dark:border-white/10 dark:text-zinc-400">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span>
              Built by Engineers, for Engineers. Not officially affiliated with
              Brooklyn Tech.
            </span>
            <div className="flex gap-4">
              <a className="hover:text-zinc-900 dark:hover:text-zinc-100" href="#">
                About
              </a>
              <a className="hover:text-zinc-900 dark:hover:text-zinc-100" href="#">
                Privacy
              </a>
              <a className="hover:text-zinc-900 dark:hover:text-zinc-100" href="#">
                Report an issue
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
