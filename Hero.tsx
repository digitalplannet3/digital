export default function Hero() {
  return (
    <div className="relative bg-[#0d1117] overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img 
          src="https://d64gsuwffb70l.cloudfront.net/69173afbc4eaa9e836df7d01_1763130386634_ca18518c.webp"
          alt="Hero background"
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-[#c9d1d9] mb-6">
          Stay Updated with
          <span className="text-[#58a6ff]"> Developer News</span>
        </h1>
        <p className="text-xl text-[#8b949e] mb-8 max-w-2xl mx-auto">
          Curated tech articles, open source updates, and developer insights from across the web
        </p>
        <div className="flex items-center justify-center gap-4">
          <button className="px-6 py-3 bg-[#58a6ff] text-white rounded-lg font-medium hover:bg-[#4493e8] transition-colors">
            Explore Articles
          </button>
          <button className="px-6 py-3 bg-[#161b22] text-[#c9d1d9] border border-[#30363d] rounded-lg font-medium hover:border-[#58a6ff] transition-colors">
            Subscribe to Feed
          </button>
        </div>
      </div>
    </div>
  );
}
