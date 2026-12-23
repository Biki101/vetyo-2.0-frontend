export type Post = {
  id: string;
  slug: string;
  category: string;
  /** Display name shown on the card, e.g. "Guest · Martin K." or "Anonymous". */
  author: string;
  /** Pre-formatted publication date, e.g. "Dec 22, 2026". */
  publishedAt: string;
  title: string;
  excerpt: string;
  comments: number;
};

export type TrendingDiscussion = {
  id: string;
  slug: string;
  title: string;
  comments: number;
  category: string;
};

export const CATEGORIES = [
  "All",
  "Technology",
  "Everyday Philosophy",
  "Design & Craft",
  "Work & Culture",
  "Books & Writing",
] as const;

/** Total number of public posts the dummy dataset claims to represent. */
export const TOTAL_PUBLIC_POSTS = 148;

export const POSTS: Post[] = [
  {
    id: "1",
    slug: "why-small-text-only-forums-still-produce-the-clearest-thinking",
    category: "Technology",
    author: "Guest · Martin K.",
    publishedAt: "Dec 22, 2026",
    title:
      "Why small, text-only forums still produce the clearest thinking on the web",
    excerpt:
      "When there are no profile avatars, follower counts, or algorithmic feeds competing for attention, every sentence has to stand on its own merit. Readers slow down, and replies actually address the argument.",
    comments: 24,
  },
  {
    id: "2",
    slug: "the-quiet-relief-of-walking-without-headphones",
    category: "Everyday Philosophy",
    author: "Anonymous",
    publishedAt: "Dec 22, 2026",
    title:
      "The quiet relief of walking without headphones for thirty minutes a day",
    excerpt:
      "I realized last month that I hadn't heard my own neighborhood in over a year. Every errand had a podcast queued up. Leaving my earbuds at home felt restless for three days, and then surprisingly peaceful.",
    comments: 19,
  },
  {
    id: "3",
    slug: "why-65-characters-per-line-still-feels-like-the-sweet-spot",
    category: "Design & Craft",
    author: "Guest · Nora",
    publishedAt: "Dec 21, 2026",
    title:
      "Why 65 characters per line still feels like the sweet spot for reading on screens",
    excerpt:
      "Wide monitors tempt us to stretch paragraphs across 1,100 pixels, but the eye loses its place on the return sweep. Constraining measure is the simplest gift you can give a reader.",
    comments: 11,
  },
  {
    id: "4",
    slug: "async-memos-replaced-half-our-weekly-status-meetings",
    category: "Work & Culture",
    author: "Anonymous",
    publishedAt: "Dec 21, 2026",
    title:
      "Async memos replaced half our weekly status meetings—here is what actually changed",
    excerpt:
      "Writing a three-paragraph update forces clarity before you ask six colleagues for thirty minutes of their Tuesday morning. We kept two live sessions for debate and moved everything else to written threads.",
    comments: 32,
  },
  {
    id: "5",
    slug: "keeping-a-plain-text-reading-log-for-five-years",
    category: "Books & Writing",
    author: "Guest · Samira",
    publishedAt: "Dec 20, 2026",
    title:
      "Keeping a plain-text reading log for five years taught me what I actually remember",
    excerpt:
      "Not a single rating system or star count—just the date I finished a book and two honest sentences about what stayed with me a week later.",
    comments: 8,
  },
];

export const TRENDING_DISCUSSIONS: TrendingDiscussion[] = [
  {
    id: "4",
    slug: "async-memos-replaced-half-our-weekly-status-meetings",
    title: "Async memos replaced half our weekly status meetings",
    comments: 32,
    category: "Work & Culture",
  },
  {
    id: "1",
    slug: "why-small-text-only-forums-still-produce-the-clearest-thinking",
    title: "Why small, text-only forums still produce the clearest thinking",
    comments: 24,
    category: "Technology",
  },
  {
    id: "2",
    slug: "the-quiet-relief-of-walking-without-headphones",
    title: "The quiet relief of walking without headphones",
    comments: 19,
    category: "Everyday Philosophy",
  },
];

export const HOW_VETYO_WORKS = [
  "No registration, login, or user accounts.",
  "Text-only posts and public comments.",
  "Moderated for spam and abuse, never algorithms.",
] as const;