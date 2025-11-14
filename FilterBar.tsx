interface FilterBarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = ['All', 'Tech', 'AI/ML', 'Security', 'DevOps', 'Open Source'];

export default function FilterBar({ selectedCategory, onCategoryChange }: FilterBarProps) {
  return (
    <div className="bg-[#0d1117] border-b border-[#30363d] py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-3 overflow-x-auto">
          <span className="text-[#8b949e] text-sm font-medium whitespace-nowrap">Filter by:</span>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-[#58a6ff] text-white'
                  : 'bg-[#161b22] text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#21262d]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
