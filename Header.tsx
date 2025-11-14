import { Search, Moon, Sun, BookMarked, Github } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  darkMode: boolean;
  onDarkModeToggle: () => void;
  onShowBookmarks: () => void;
  bookmarkCount: number;
}

export default function Header({ 
  searchQuery, 
  onSearchChange, 
  darkMode, 
  onDarkModeToggle,
  onShowBookmarks,
  bookmarkCount 
}: HeaderProps) {
  return (
    <header className="bg-[#0d1117] border-b border-[#30363d] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Github className="text-[#58a6ff]" size={32} />
            <h1 className="text-[#c9d1d9] text-xl font-bold">DevNews</h1>
          </div>
          
          <div className="flex-1 max-w-xl relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b949e]" size={18} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search articles... (⌘K)"
              className="w-full bg-[#161b22] border border-[#30363d] rounded-lg pl-10 pr-4 py-2 text-[#c9d1d9] placeholder-[#8b949e] focus:border-[#58a6ff] focus:outline-none"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={onShowBookmarks}
              className="relative p-2 text-[#8b949e] hover:text-[#58a6ff] hover:bg-[#161b22] rounded-lg transition-colors"
            >
              <BookMarked size={20} />
              {bookmarkCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#58a6ff] text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {bookmarkCount}
                </span>
              )}
            </button>
            <button
              onClick={onDarkModeToggle}
              className="p-2 text-[#8b949e] hover:text-[#58a6ff] hover:bg-[#161b22] rounded-lg transition-colors"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
