export interface Article {
  id: string;
  title: string;
  slug: string;
  author: string;
  reviewedDate: string;
  readingTime: string;
  summary: string;
  content: string; // HTML or Markdown, keeping it simple for now as string
  relatedServiceId?: string;
}

export const articles: Article[] = [
  {
    id: "cost-garden-maintenance",
    title: "What affects the cost of garden maintenance in Leeds?",
    slug: "what-affects-cost-garden-maintenance-leeds",
    author: "Cut 'n' Edge Team",
    reviewedDate: "2023-10-15",
    readingTime: "4 min read",
    summary: "Understanding how garden size, current condition and required frequency influence maintenance quotes.",
    content: "<p>When requesting a quote for garden maintenance, the price is not a simple flat rate. It depends heavily on the current state of the garden, its size, and how frequently you need visits.</p><p>We always recommend sending photos first so we can give a realistic estimate before visiting the property.</p>",
    relatedServiceId: "garden-maintenance"
  },
  {
    id: "photos-quote",
    title: "What to photograph before requesting a garden quote",
    slug: "what-to-photograph-before-requesting-garden-quote",
    author: "Cut 'n' Edge Team",
    reviewedDate: "2023-10-10",
    readingTime: "3 min read",
    summary: "How to take photos that help us understand the scope of the work before we speak.",
    content: "<p>Good photos save time. Try to capture the whole garden from a few different angles, and then take close-ups of specific problem areas, like overgrown hedges or broken fencing.</p>",
  }
];
