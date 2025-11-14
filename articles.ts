export interface Article {
  id: number;
  title: string;
  excerpt: string;
  source: string;
  category: string;
  image: string;
  readTime: number;
  timestamp: string;
  url: string;
}

export const articles: Article[] = [
  {
    id: 1,
    title: "New React 19 Features Transform Frontend Development",
    excerpt: "React 19 introduces revolutionary changes including automatic batching improvements and enhanced server components.",
    source: "Dev.to",
    category: "Tech",
    image: "https://d64gsuwffb70l.cloudfront.net/69173afbc4eaa9e836df7d01_1763130388160_e913b641.webp",
    readTime: 5,
    timestamp: "2 hours ago",
    url: "#"
  },
  {
    id: 2,
    title: "AI Models Now Capable of Complex Code Generation",
    excerpt: "Latest AI advancements show models generating production-ready code with minimal human intervention.",
    source: "TechCrunch",
    category: "AI/ML",
    image: "https://d64gsuwffb70l.cloudfront.net/69173afbc4eaa9e836df7d01_1763130392958_aa95d546.webp",
    readTime: 7,
    timestamp: "4 hours ago",
    url: "#"
  },
  {
    id: 3,
    title: "Critical Security Vulnerability Found in Popular NPM Package",
    excerpt: "Developers urged to update immediately as zero-day exploit affects millions of installations.",
    source: "GitHub Security",
    category: "Security",
    image: "https://d64gsuwffb70l.cloudfront.net/69173afbc4eaa9e836df7d01_1763130397795_b4507326.webp",
    readTime: 4,
    timestamp: "6 hours ago",
    url: "#"
  },
  {
    id: 4,
    title: "Kubernetes 1.30 Brings Major Performance Improvements",
    excerpt: "Container orchestration platform sees 40% faster deployment times with latest release.",
    source: "CNCF",
    category: "DevOps",
    image: "https://d64gsuwffb70l.cloudfront.net/69173afbc4eaa9e836df7d01_1763130403386_1cc9be51.webp",
    readTime: 6,
    timestamp: "8 hours ago",
    url: "#"
  },
  {
    id: 5,
    title: "Open Source Project Reaches 100K GitHub Stars",
    excerpt: "Community-driven initiative becomes one of the most popular repositories on GitHub.",
    source: "Hacker News",
    category: "Open Source",
    image: "https://d64gsuwffb70l.cloudfront.net/69173afbc4eaa9e836df7d01_1763130390135_a10c457c.webp",
    readTime: 3,
    timestamp: "10 hours ago",
    url: "#"
  },
  {
    id: 6,
    title: "Machine Learning Framework Simplifies Model Training",
    excerpt: "New framework reduces training time by 60% while maintaining accuracy across various model types.",
    source: "ArXiv",
    category: "AI/ML",
    image: "https://d64gsuwffb70l.cloudfront.net/69173afbc4eaa9e836df7d01_1763130394889_2181ba8e.webp",
    readTime: 8,
    timestamp: "12 hours ago",
    url: "#"
  }
];
