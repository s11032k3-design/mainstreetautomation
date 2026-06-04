import { ArrowLeft, Calendar, Clock, User, Share2, CornerDownRight, Bot } from 'lucide-react';
import { BLOG_POSTS } from '../data/blog';
import { BlogPost, Screen } from '../types';
import { motion } from 'motion/react';

interface BlogDetailProps {
  slug: string;
  setScreen: (screen: Screen) => void;
  onBackToHome: () => void;
  blogsList?: BlogPost[];
}

export default function BlogDetail({ slug, setScreen, onBackToHome, blogsList = BLOG_POSTS }: BlogDetailProps) {
  const post = blogsList.find(p => p.slug === slug) || blogsList[0] || BLOG_POSTS[0];

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Article link copied to clipboard!');
  };

  const handleReadAnother = (otherSlug: string) => {
    setScreen('blog');
    window.location.hash = `#blog-${otherSlug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const otherPosts = blogsList.filter(p => p.id !== post.id);


  return (
    <article className="py-12 bg-white" id="blog-detail-view">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Navigation Indicator / Back button */}
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[#3182CE] bg-blue-50/70 hover:bg-blue-100/80 px-3.5 py-2 rounded-xl transition-all mb-8 cursor-pointer"
          id="btn-blog-back"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to MainStreet Home
        </button>

        {/* Category & Metadata header */}
        <div className="mb-4">
          <span className="text-[10px] font-mono font-bold tracking-widest text-[#3182CE] bg-[#3182CE]/10 px-3 py-1 rounded-full uppercase">
            {post.category}
          </span>
        </div>

        {/* Big article title with elegant serif/display heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold text-[#1A365D] tracking-tight leading-[1.12] mb-6">
          {post.title}
        </h1>

        {/* Author row & Publish stats */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-t border-b border-slate-100 py-4 mb-10 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-[#1A365D] font-display font-medium border border-blue-100">
              {post.author.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-display font-bold text-[#1A365D]">{post.author}</p>
              <p className="text-xs text-slate-400 font-sans">{post.authorRole}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-slate-300" />
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-slate-300" />
              {post.readTime}
            </span>
            <button
              onClick={handleShare}
              className="p-1 px-2.5 rounded-lg border border-slate-200 hover:border-blue-400 hover:text-blue-500 cursor-pointer flex items-center gap-1 text-[10px]"
              title="Share link"
            >
              <Share2 className="h-3 w-3" />
              Share
            </button>
          </div>
        </div>

        {/* Feature Banner Photo with explicit dimensions to avoid layout cls */}
        <div className="h-[280px] sm:h-[400px] w-full rounded-2xl overflow-hidden shadow-sm border border-slate-100 mb-10 bg-slate-50">
          <img
            src={post.imageUrl}
            alt={post.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Main Prose / Article Body */}
        <div 
          className="prose prose-blue max-w-none text-slate-700 font-sans leading-relaxed tracking-wide space-y-6 text-sm sm:text-base pr-0 sm:pr-4"
          id="prose-content"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Elegant Action Frame at bottom of deep read */}
        <div className="bg-slate-50 border border-slate-100 p-6 sm:p-10 rounded-3xl mt-14 shadow-xs relative overflow-hidden" id="blog-conversion-tile">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-100/40 rounded-full blur-2xl -z-10" />
          <h3 className="text-lg sm:text-xl font-display font-bold text-[#1A365D] mb-2 flex items-center gap-2">
            <Bot className="h-5.5 w-5.5 text-[#3182CE]" />
            Put your local business line on Autopilot.
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 font-sans leading-relaxed mb-6">
            MainStreet handles missed calls, schedules fittings, and secures reviews with zero management overhead. Speak to Sarah on our team for a risk-free 14-day pipeline test.
          </p>

          <button
            onClick={() => {
              setScreen('home');
              setTimeout(() => {
                const el = document.getElementById('contact');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 100);
            }}
            className="inline-flex items-center gap-1.5 px-6 py-3 bg-[#1A365D] hover:bg-[#3182CE] text-white text-xs font-mono font-bold rounded-xl transition-all shadow-md hover:shadow-lg cursor-pointer"
          >
            Claim Free Storefront Audit
            <CornerDownRight className="h-4 w-4" />
          </button>
        </div>

        {/* Read other resources container */}
        {otherPosts.length > 0 && (
          <div className="border-t border-slate-100 pt-12 mt-16">
            <h4 className="text-sm font-display font-bold text-[#1A365D] mb-6">Other Resources & Deep Reads:</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {otherPosts.map((other) => (
                <div
                  key={other.id}
                  onClick={() => handleReadAnother(other.slug)}
                  className="bg-slate-50 border border-slate-100 p-4 rounded-xl cursor-pointer hover:border-blue-300 transition-all flex flex-col justify-between"
                >
                  <p className="text-[10px] font-mono text-slate-400 uppercase font-bold mb-1">{other.category}</p>
                  <h5 className="text-xs sm:text-sm font-display font-bold text-[#1A365D] leading-snug line-clamp-2 mb-2 hover:text-[#3182CE]">{other.title}</h5>
                  <span className="text-[10px] font-mono font-bold text-[#3182CE] inline-block mt-2">Read Article &rarr;</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </article>
  );
}
