import { TrendingUp, Rss } from 'lucide-react';

export default function Sidebar() {
  const trending = [
    'React 19 Release',
    'AI Code Generation',
    'Kubernetes Updates',
    'Security Patches',
    'Open Source Funding'
  ];

  const sources = [
    'GitHub Blog',
    'Dev.to',
    'Hacker News',
    'TechCrunch',
    'ArXiv'
  ];

  return (
    <aside className="w-80 bg-[#0d1117] border-l border-[#30363d] p-6 overflow-y-auto">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="text-[#58a6ff]" size={20} />
          <h3 className="text-[#c9d1d9] font-semibold">Trending Topics</h3>
        </div>
        <ul className="space-y-2">
          {trending.map((topic, index) => (
            <li key={index}>
              <button className="text-[#8b949e] hover:text-[#58a6ff] text-sm transition-colors w-full text-left">
                {topic}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-4">
          <Rss className="text-[#58a6ff]" size={20} />
          <h3 className="text-[#c9d1d9] font-semibold">Popular Sources</h3>
        </div>
        <ul className="space-y-2">
          {sources.map((source, index) => (
            <li key={index}>
              <button className="text-[#8b949e] hover:text-[#58a6ff] text-sm transition-colors w-full text-left">
                {source}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <button className="w-full mt-8 px-4 py-2 bg-[#161b22] border border-[#30363d] text-[#c9d1d9] rounded-lg hover:border-[#58a6ff] transition-colors">
        Subscribe to RSS
      </button>
    </aside>
  );
}
