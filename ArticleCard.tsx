import { Article } from '../data/articles';
import { Bookmark, ExternalLink, Clock } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  isBookmarked: boolean;
  onBookmark: (id: number) => void;
}

export default function ArticleCard({ article, isBookmarked, onBookmark }: ArticleCardProps) {
  return (
    <div className="bg-[#161b22] border border-[#30363d] rounded-lg overflow-hidden hover:border-[#58a6ff] transition-all duration-300 hover:scale-[1.02] group">
      <div className="relative overflow-hidden h-48">
        <img 
          src={article.image} 
          alt={article.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-3 right-3">
          <button
            onClick={() => onBookmark(article.id)}
            className={`p-2 rounded-lg backdrop-blur-sm transition-colors ${
              isBookmarked 
                ? 'bg-[#58a6ff] text-white' 
                : 'bg-black/50 text-white hover:bg-[#58a6ff]'
            }`}
          >
            <Bookmark size={16} fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>
      
      <div className="p-5">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-2 py-1 bg-[#58a6ff]/10 text-[#58a6ff] text-xs rounded-md font-medium">
            {article.category}
          </span>
          <span className="text-[#8b949e] text-xs">{article.source}</span>
          <span className="text-[#8b949e] text-xs ml-auto flex items-center gap-1">
            <Clock size={12} />
            {article.readTime} min
          </span>
        </div>
        
        <h3 className="text-[#c9d1d9] font-semibold text-lg mb-2 line-clamp-2 group-hover:text-[#58a6ff] transition-colors">
          {article.title}
        </h3>
        
        <p className="text-[#8b949e] text-sm mb-4 line-clamp-2">
          {article.excerpt}
        </p>
        
        <div className="flex items-center justify-between">
          <span className="text-[#8b949e] text-xs">{article.timestamp}</span>
          <a 
            href={article.url}
            className="flex items-center gap-1 text-[#58a6ff] text-sm hover:underline"
          >
            Read more
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}
