export type Comment = {
  id: string;
  /** Display name shown on the comment, e.g. "Guest · Quiet Reader" or "Anonymous". */
  author: string;
  /** Age of the comment in minutes — used for sorting and the relative label. */
  minutesAgo: number;
  body: string;
};

export type Post = {
  id: string;
  slug: string;
  category: string;
  /** Display name shown on the card, e.g. "Guest · Martin K." or "Anonymous". */
  author: string;
  /** Short pre-formatted date for the feed, e.g. "Dec 22, 2026". */
  publishedAt: string;
  /** Long pre-formatted date for the details page, e.g. "December 22, 2026". */
  publishedAtLong: string;
  title: string;
  excerpt: string;
  /** Full article body, one entry per paragraph. */
  body: string[];
  /**
   * The one source of truth for comment counts: feed cards, the trending
   * sidebar, and the details page all derive their counts from this list.
   */
  commentsList: Comment[];
};

export type TrendingDiscussion = {
  slug: string;
  /** Display title for the sidebar (may be a shortened form of the post title). */
  title: string;
  category: string;
};

export type Category = {
  name: string;
  /** URL-friendly identifier used under /categories/[category]. */
  slug: string;
  description: string;
};

export const CATEGORY_LIST: Category[] = [
  {
    name: "Technology",
    slug: "technology",
    description:
      "Conversations about software craft, open web standards, digital privacy, and building calmer tools.",
  },
  {
    name: "Everyday Philosophy",
    slug: "everyday-philosophy",
    description:
      "Reflections on attention, silence, habits, and the small decisions that shape an ordinary day.",
  },
  {
    name: "Design & Craft",
    slug: "design-craft",
    description:
      "Notes on typography, interfaces, and the quiet details that make digital spaces pleasant to use.",
  },
  {
    name: "Work & Culture",
    slug: "work-culture",
    description:
      "How teams meet, write, and collaborate — and what changes when meetings shrink and memos grow.",
  },
  {
    name: "Books & Writing",
    slug: "books-writing",
    description:
      "Reading lives, writing habits, and the plain-text systems that help both survive.",
  },
];

export const CATEGORIES = ["All", ...CATEGORY_LIST.map((category) => category.name)];

/** Number of feed posts shown per page on the homepage. */
export const FEED_PAGE_SIZE = 5;

/** Total number of public posts the dummy dataset claims to represent. */
export const TOTAL_PUBLIC_POSTS = 148;

export const POSTS: Post[] = [
  {
    id: "1",
    slug: "why-small-text-only-forums-still-produce-the-clearest-thinking",
    category: "Technology",
    author: "Guest · Martin K.",
    publishedAt: "Dec 22, 2026",
    publishedAtLong: "December 22, 2026",
    title:
      "Why small, text-only forums still produce the clearest thinking on the web",
    excerpt:
      "When there are no profile avatars, follower counts, or algorithmic feeds competing for attention, every sentence has to stand on its own merit. Readers slow down, and replies actually address the argument.",
    body: [
      "When there are no profile avatars, follower counts, or algorithmic feeds competing for attention, every sentence has to stand on its own merit. Readers slow down, and replies actually address the argument rather than the person making it.",
      "Most modern platforms optimize for immediate reaction. A sharp one-liner or a carefully cropped screenshot travels faster than a nuanced paragraph. Over time, people begin writing for the timeline rather than for the conversation.",
      "In contrast, removing accounts and media uploads lowers the temperature in the room. You do not need to maintain a persona or worry about how a question affects your follower ratio. You can simply ask what you want to ask, read what others have noticed, and move on with your day.",
    ],
    commentsList: [
      {
        id: "1-c1",
        author: "Guest · Ada",
        minutesAgo: 8,
        body: "Reading this thread is proof of the thesis — three paragraphs of actual argument and nobody piling on.",
      },
      {
        id: "1-c2",
        author: "Guest · Quiet Reader",
        minutesAgo: 14,
        body: "Removing accounts completely changes the tone of a room. People write to think out loud rather than to build a personal brand or defend an old take.",
      },
      {
        id: "1-c3",
        author: "Anonymous",
        minutesAgo: 45,
        body: "I miss the old web for exactly this reason. No likes, no ratio, just people saying thoughtful things at each other.",
      },
      {
        id: "1-c4",
        author: "Anonymous",
        minutesAgo: 60,
        body: "Agreed. Also, not having image or video embeds means the page loads instantaneously even on a slow train connection. That alone makes me read more carefully.",
      },
      {
        id: "1-c5",
        author: "Guest · Priya",
        minutesAgo: 150,
        body: "The \"writing for the timeline rather than the conversation\" line hit hard. I catch myself doing it in every app I use.",
      },
      {
        id: "1-c6",
        author: "Guest · Tomas",
        minutesAgo: 180,
        body: "The only challenge with anonymous spaces is keeping spam out, which is why transparent moderation without algorithmic ranking feels like the right balance.",
      },
      {
        id: "1-c7",
        author: "Guest · Lena",
        minutesAgo: 390,
        body: "Anonymous works until it doesn't — moderation is the whole game. Glad this place is transparent about it.",
      },
    ],
  },
  {
    id: "2",
    slug: "the-quiet-relief-of-walking-without-headphones",
    category: "Everyday Philosophy",
    author: "Anonymous",
    publishedAt: "Dec 22, 2026",
    publishedAtLong: "December 22, 2026",
    title:
      "The quiet relief of walking without headphones for thirty minutes a day",
    excerpt:
      "I realized last month that I hadn't heard my own neighborhood in over a year. Every errand had a podcast queued up. Leaving my earbuds at home felt restless for three days, and then surprisingly peaceful.",
    body: [
      "I realized last month that I hadn't heard my own neighborhood in over a year. Every errand had a podcast queued up, every walk had a commentary track. The first three days without earbuds felt unbearably restless — my hand kept reaching for a pocket that wasn't there.",
      "By the second week something had shifted. I started noticing the bakery vent that exhales warm yeast air at exactly 8 a.m., the old oak in the courtyard that sounds different in rain, the two-note chime of the crosswalk that nobody has time to hear when they are streaming.",
      "Thirty minutes a day is not a detox or a productivity hack. It is just silence, borrowed back. If anything, the experiment taught me that boredom is not the enemy of a good walk — it is the raw material.",
    ],
    commentsList: [
      {
        id: "2-c1",
        author: "Anonymous",
        minutesAgo: 18,
        body: "The day-four wall is so real. The silence doesn't arrive so much as the noise stops, and whatever was hiding underneath shows up.",
      },
      {
        id: "2-c2",
        author: "Guest · Priya",
        minutesAgo: 35,
        body: "The bakery vent detail got me. I've started leaving my phone at home for the evening walk and the difference is honestly startling.",
      },
      {
        id: "2-c3",
        author: "Anonymous",
        minutesAgo: 120,
        body: "I tried this for a week and hit a wall around day four — turned out I was using the silence to sit with some decisions I'd been avoiding. Walked it through anyway. Recommend the discomfort.",
      },
      {
        id: "2-c4",
        author: "Guest · Marco",
        minutesAgo: 300,
        body: "Crosswalk chimes are the best unintended soundtrack. Two notes, forever, and I never notice them until they're gone.",
      },
      {
        id: "2-c5",
        author: "Guest · Nadia",
        minutesAgo: 500,
        body: "Started doing this on the commute instead of the walk. Same effect, fewer side-eyes from people talking to themselves.",
      },
    ],
  },
  {
    id: "3",
    slug: "why-65-characters-per-line-still-feels-like-the-sweet-spot",
    category: "Design & Craft",
    author: "Guest · Nora",
    publishedAt: "Dec 21, 2026",
    publishedAtLong: "December 21, 2026",
    title:
      "Why 65 characters per line still feels like the sweet spot for reading on screens",
    excerpt:
      "Wide monitors tempt us to stretch paragraphs across 1,100 pixels, but the eye loses its place on the return sweep. Constraining measure is the simplest gift you can give a reader.",
    body: [
      "Wide monitors tempt us to stretch paragraphs across 1,100 pixels, but the eye loses its place on the return sweep. At forty characters the line ends before the reader is ready; at a hundred and ten the return sweep becomes a small gamble. Somewhere in between, around sixty-five characters, the rhythm disappears and the text simply flows.",
      "The number is not magic — it shifts with typeface, size, and script. But it is a useful center of gravity. Set your measure, then check it by squinting: if your fingertip can't find the next line's start without hunting, the measure is too wide.",
      "Constraining measure is the simplest gift you can give a reader. It costs nothing, asks nothing back, and makes every paragraph feel half a page shorter than it is.",
    ],
    commentsList: [
      {
        id: "3-c1",
        author: "Guest · Elif",
        minutesAgo: 22,
        body: "The squint test is underrated. I set my blog to 68ch after reading this kind of advice years ago and never went back.",
      },
      {
        id: "3-c2",
        author: "Guest · Rui",
        minutesAgo: 95,
        body: "68ch here too. Combined with a 1.5 line height it becomes basically invisible reading — which is the point.",
      },
      {
        id: "3-c3",
        author: "Anonymous",
        minutesAgo: 1440,
        body: "Worth noting CJK text behaves differently — measure rules of thumb from Latin typography don't transfer cleanly.",
      },
      {
        id: "3-c4",
        author: "Guest · Jonas",
        minutesAgo: 2880,
        body: "Sixty-five characters, forty-five minute edits, and a column that never exceeds eighty. The old typesetter's rules survive because they compensate for eyes, not fashion.",
      },
    ],
  },
  {
    id: "4",
    slug: "async-memos-replaced-half-our-weekly-status-meetings",
    category: "Work & Culture",
    author: "Anonymous",
    publishedAt: "Dec 21, 2026",
    publishedAtLong: "December 21, 2026",
    title:
      "Async memos replaced half our weekly status meetings—here is what actually changed",
    excerpt:
      "Writing a three-paragraph update forces clarity before you ask six colleagues for thirty minutes of their Tuesday morning. We kept two live sessions for debate and moved everything else to written threads.",
    body: [
      "Writing a three-paragraph update forces clarity before you ask six colleagues for thirty minutes of their Tuesday morning. The memo format did something no facilitation technique ever did: it made vagueness expensive.",
      "We kept two live sessions — one for debate where positions actually collide, one for social continuity so the team still hears each other's voices. Everything else moved to written threads with a shared doc for decisions.",
      "The surprising side effect: quieter teammates started speaking up in writing, and their input stopped being interrupted. The meeting didn't die. It just stopped being the only room where work could be heard.",
    ],
    commentsList: [
      {
        id: "4-c1",
        author: "Guest · Marta",
        minutesAgo: 25,
        body: "We ran the same experiment last year. Deciding what actually counts as \"debate\" was the hard part — took us two quarters.",
      },
      {
        id: "4-c2",
        author: "Guest · Sana",
        minutesAgo: 48,
        body: "\"Vagueness expensive\" is going on a poster. Our status meetings produce transcripts nobody reads; the memos produce decisions we can point to six months later.",
      },
      {
        id: "4-c3",
        author: "Anonymous",
        minutesAgo: 180,
        body: "How do you handle the debate session without it becoming the dominant channel? We found live rooms slowly ate the written threads.",
      },
      {
        id: "4-c4",
        author: "Anonymous",
        minutesAgo: 420,
        body: "Curious how this survives a reorg. Written culture needs continuity, and memos don't survive people leaving.",
      },
      {
        id: "4-c5",
        author: "Guest · Felix",
        minutesAgo: 1440,
        body: "The interruption point is real. Written input changes who gets heard — that's the whole reason our async experiment worked too.",
      },
      {
        id: "4-c6",
        author: "Guest · Ken",
        minutesAgo: 2880,
        body: "The \"quieter teammates speaking up\" effect is the strongest finding here. Written channels redistribute who gets heard, for better and worse.",
      },
    ],
  },
  {
    id: "5",
    slug: "keeping-a-plain-text-reading-log-for-five-years",
    category: "Books & Writing",
    author: "Guest · Samira",
    publishedAt: "Dec 20, 2026",
    publishedAtLong: "December 20, 2026",
    title:
      "Keeping a plain-text reading log for five years taught me what I actually remember",
    excerpt:
      "Not a single rating system or star count—just the date I finished a book and two honest sentences about what stayed with me a week later.",
    body: [
      "Not a single rating system or star count — just the date I finished a book and two honest sentences about what stayed with me a week later. Five years, four hundred entries, one plain text file.",
      "Ratings measure what you thought at the moment; the log measures what survived. When I reread an entry from 2021, I learn more about my own attention than about the book. Some \"great\" books I couldn't defend in two sentences; some quiet ones I now reach for again because past-me insisted they mattered.",
      "The format matters because it's small. A database feels like a commitment; a text file feels like a habit. Five years in, the habit won.",
    ],
    commentsList: [
      {
        id: "5-c1",
        author: "Guest · Hana",
        minutesAgo: 12,
        body: "\"Ratings measure the moment, the log measures what survived\" — that's the whole thing. Starting a txt log tonight.",
      },
      {
        id: "5-c2",
        author: "Guest · Ines",
        minutesAgo: 40,
        body: "Frozen impressions, for me. Editing them would be like retroactively grading my past self, and past-me always cheated.",
      },
      {
        id: "5-c3",
        author: "Anonymous",
        minutesAgo: 240,
        body: "Do you ever go back and edit the two sentences, or is the point that they're frozen impressions?",
      },
      {
        id: "5-c4",
        author: "Anonymous",
        minutesAgo: 1800,
        body: "Five years of four hundred entries is about one a week. The habit framing is what makes that sustainable — I quit every system that demanded more.",
      },
      {
        id: "5-c5",
        author: "Guest · Omar",
        minutesAgo: 2880,
        body: "Plain text outlived every reading app I've pledged loyalty to. Same reason I keep this blog.",
      },
    ],
  },
  {
    id: "6",
    slug: "moving-my-personal-notes-back-to-plain-markdown-files",
    category: "Technology",
    author: "Anonymous",
    publishedAt: "Dec 20, 2026",
    publishedAtLong: "December 20, 2026",
    title:
      "Moving my personal notes back to plain Markdown files after six years in cloud apps",
    excerpt:
      "Sync conflicts, subscription tiers, and sluggish search pushed me back to a folder of text files. It opens in 10 milliseconds and will still be readable in thirty years.",
    body: [
      "Six years ago my notes lived in a cloud app that promised they would be there forever. Last month it announced a storage tier change, and the export button produced a zip I couldn't open. The turning point was realizing I had not owned my notes for years — I had been renting them.",
      "Now everything is Markdown files in a folder, synced by a tool I chose and a backup script I wrote. Search is a plain grep that finishes before I finish reading the results. Nothing phones home, nothing upsells, and the file format will outlive every app I have ever used.",
      "I miss almost nothing. What I gained is smaller and more valuable: my thinking, in a format that cannot expire.",
    ],
    commentsList: [
      {
        id: "6-c1",
        author: "Guest · Dev",
        minutesAgo: 90,
        body: "The \"renting, not owning\" framing is exactly why I moved too. grep really is faster than most search UIs.",
      },
      {
        id: "6-c2",
        author: "Anonymous",
        minutesAgo: 360,
        body: "Which sync tool do you use? Curious how you handle conflicts across laptops without a service mediating.",
      },
      {
        id: "6-c3",
        author: "Guest · Ana",
        minutesAgo: 2880,
        body: "Markdown files also age well in comments and docs. Everything I wrote in proprietary formats needed a migration eventually.",
      },
    ],
  },
];

export const TRENDING_DISCUSSIONS: TrendingDiscussion[] = [
  {
    slug: "async-memos-replaced-half-our-weekly-status-meetings",
    title: "Async memos replaced half our weekly status meetings",
    category: "Work & Culture",
  },
  {
    slug: "why-small-text-only-forums-still-produce-the-clearest-thinking",
    title: "Why small, text-only forums still produce the clearest thinking",
    category: "Technology",
  },
  {
    slug: "the-quiet-relief-of-walking-without-headphones",
    title: "The quiet relief of walking without headphones",
    category: "Everyday Philosophy",
  },
];

export const HOW_VETYO_WORKS = [
  "No registration, login, or user accounts.",
  "Text-only posts and public comments.",
  "Moderated for spam and abuse, never algorithms.",
] as const;

export function getPostBySlug(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return CATEGORY_LIST.find((category) => category.slug === slug);
}

export function getCategoryByName(name: string): Category | undefined {
  return CATEGORY_LIST.find((category) => category.name === name);
}