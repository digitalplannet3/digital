import { useState, useEffect } from 'react';
import Header from './Header';
import Hero from './Hero';
import FilterBar from './FilterBar';
import ArticleCard from './ArticleCard';
import Sidebar from './Sidebar';
import Footer from './Footer';
import { articles } from '../data/articles';
import { extendedArticles } from '../data/extendedArticles';

export default function AppLayout() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [darkMode, setDarkMode] = useState(true);
  const [bookmarks, setBookmarks] = useState<number[]>([]);
  const [showBookmarks, setShowBookmarks] = useState(false);

  const allArticles = [...articles, ...extendedArticles];

  useEffect(() => {
    const saved = localStorage.getItem('bookmarks');
    if (saved) setBookmarks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const handleBookmark = (id: number) => {
    setBookmarks(prev => 
      prev.includes(id) ? prev.filter(b => b !== id) : [...prev, id]
    );
  };

  const filteredArticles = allArticles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesBookmark = !showBookmarks || bookmarks.includes(article.id);
    return matchesSearch && matchesCategory && matchesBookmark;
  });

  return (
    <div className={darkMode ? 'bg-[#0d1117] min-h-screen' : 'bg-white min-h-screen'}>
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        darkMode={darkMode}
        onDarkModeToggle={() => setDarkMode(!darkMode)}
        onShowBookmarks={() => setShowBookmarks(!showBookmarks)}
        bookmarkCount={bookmarks.length}
      />
      
      {!showBookmarks && <Hero />}
      
      <FilterBar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <div className="flex">
        <main className="flex-1 max-w-7xl mx-auto px-4 py-8">
          {showBookmarks && (
            <h2 className="text-2xl font-bold text-[#c9d1d9] mb-6">
              Bookmarked Articles ({bookmarks.length})
            </h2>
          )}
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map(article => (
              <ArticleCard
                key={article.id}
                article={article}
                isBookmarked={bookmarks.includes(article.id)}
                onBookmark={handleBookmark}
              />
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <div className="text-center py-16">
              <p className="text-[#8b949e] text-lg">No articles found</p>
            </div>
          )}
        </main>

        <Sidebar />
      </div>

      <Footer />
    </div>
  );
}
