export interface Article {
  title: string;
  slug: string;
  category: string;
  summary?: string;
  pageTitle?: string;
  pageSummary?: string;
  topicCount?: number;
  author?: string;
  published: boolean;
  featured?: boolean;
  order?: number;
  faqSection?: string;
  faqOrder?: number;
  lastUpdated?: string;
  audience: string[];
  tags: string[];
  content: string;
  readingTime: string;
  fileName: string;
}
