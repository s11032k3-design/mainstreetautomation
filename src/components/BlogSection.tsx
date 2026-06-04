import { BLOG_POSTS } from '../data/blog';
import { BlogPost, Screen } from '../types';
import { BookOpen, Calendar, ArrowRight, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface BlogSectionProps {
  onSelectBlog: (slug: string) => void;
  setScreen: (screen: Screen) => void;
  blogsList?: BlogPost[];
}

export default function BlogSection({ onSelectBlog, setScreen, blogsList = BLOG_POSTS }: BlogSectionProps) {
  const handleBlogClick = (slug: string) => {
    onSelectBlog(slug);
    setScreen('blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredSlug = blogsList[0]?.slug || 'auto-text-tailor-shops';

  return (
    <section className="py-20 bg-white border-t border-b border-slate-200" id="blog-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 gap-4">
          <div className="max-w-xl">
            <span className="px-3 py-1 bg-blue-50 text-[#3182CE] text-xs font-bold uppercase tracking-widest rounded-full">
              Resources & Insights
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight mt-4">
              Avenue insights for busy storefronts.
            </h2>
            <p className="text-sm text-slate-500 font-sans mt-2">
              Unpack exactly how other boutiques, salons, and tailors are cutting down manual calling hours and booking clients automatically.
            </p>
          </div>
          {blogsList.length > 0 && (
            <button 
              onClick={() => handleBlogClick(featuredSlug)}
              className="text-xs font-bold text-[#3182CE] flex items-center gap-1 hover:underline shrink-0 font-sans cursor-pointer"
            >
              Read Featured Story <ArrowRight className="h-4 w-4 text-[#3182CE]" />
            </button>
          )}
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogsList.map((post) => (

            <motion.div
              key={post.id}
              whileHover={{ y: -6 }}
              onClick={() => handleBlogClick(post.slug)}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              {/* Image banner */}
              <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="w-full h-full object-cover hover:scale-105 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-4 left-4 text-[10px] font-bold text-[#1A365D] bg-white border border-slate-200 px-2.5 py-1 rounded-md uppercase tracking-wider shadow-sm">
                  {post.category}
                </span>
              </div>

              {/* Text content area */}
              <div className="p-5 flex-1 flex flex-col justify-between pb-6">
                <div>
                  <div className="flex items-center gap-3 text-[10px] text-slate-400 font-mono mb-3.5">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3 text-slate-400" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-slate-400" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 hover:text-[#3182CE] transition-colors leading-snug tracking-tight mb-2">
                    {post.title}
                  </h3>
                  
                  <p className="text-xs text-slate-500 font-sans leading-relaxed line-clamp-3 mb-5">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-100 pt-4 mt-auto">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-display font-medium text-[#1A365D] leading-none">{post.author}</span>
                    <span className="text-[9px] text-slate-400 font-sans mt-0.5">{post.authorRole}</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold text-[#3182CE] flex items-center gap-1 hover:translate-x-1 transition-all">
                    Full Reading <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
