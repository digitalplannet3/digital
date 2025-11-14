import { Github, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0d1117] border-t border-[#30363d] mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-[#c9d1d9] font-semibold mb-4">About DevNews</h4>
            <p className="text-[#8b949e] text-sm">
              Curating the best developer news and tech articles from across the web.
            </p>
          </div>
          
          <div>
            <h4 className="text-[#c9d1d9] font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              {['Tech', 'AI/ML', 'Security', 'DevOps', 'Open Source'].map((cat) => (
                <li key={cat}>
                  <button className="text-[#8b949e] hover:text-[#58a6ff] text-sm transition-colors">
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-[#c9d1d9] font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {['API Docs', 'RSS Feeds', 'Submit Article', 'Guidelines'].map((item) => (
                <li key={item}>
                  <button className="text-[#8b949e] hover:text-[#58a6ff] text-sm transition-colors">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-[#c9d1d9] font-semibold mb-4">Connect</h4>
            <div className="flex gap-3">
              {[Github, Twitter, Linkedin, Mail].map((Icon, i) => (
                <button key={i} className="p-2 bg-[#161b22] text-[#8b949e] hover:text-[#58a6ff] hover:bg-[#21262d] rounded-lg transition-colors">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="border-t border-[#30363d] pt-8 text-center text-[#8b949e] text-sm">
          © 2025 DevNews. Built with React & Tailwind CSS
        </div>
      </div>
    </footer>
  );
}
