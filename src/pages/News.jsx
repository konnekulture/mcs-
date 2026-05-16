import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Newspaper, Calendar, ArrowRight, Share2, Coffee } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { formatDate } from '../lib/utils';

export default function News() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('news')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (data && data.length > 0) {
      setNews(data);
    } else {
      // Mock news
      setNews([
        {
          id: 1,
          title: "Announcing Our New Ethiopia Yirgacheffe Series",
          content: "We are thrilled to introduce a new single-origin roast from the heart of Ethiopia. This light-bodied coffee features distinct floral notes of jasmine and a bright, lemony finish. Available for a limited time at all locations.",
          image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=800&auto=format&fit=crop&q=60",
          created_at: new Date().toISOString()
        },
        {
          id: 2,
          title: "Morning Joy: Our New Handcrafted Pastries",
          content: "Starting next Monday, enjoy our brand-new range of artisanal pastries, baked fresh every morning in our Brew City central kitchen. From honey-glazed danishes to triple-chocolate croissants, there's something for every palate.",
          image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&auto=format&fit=crop&q=60",
          created_at: new Date(Date.now() - 86400000 * 2).toISOString()
        },
        {
          id: 3,
          title: "Barista Workshop: Master the Art of Latte",
          content: "Join our head barista for an exclusive evening workshop on June 15th. Learn the secrets behind perfect microfoam and heart art. Limited spots available, book via the MCS App.",
          image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=800&auto=format&fit=crop&q=60",
          created_at: new Date(Date.now() - 86400000 * 5).toISOString()
        }
      ]);
    }
    setLoading(false);
  };

  return (
    <div className="bg-[#FDFCF0] min-h-screen py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-20 text-center max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="inline-block px-3 py-1 bg-[#2D1B14] text-[#D4AF37] rounded-full text-xs font-bold uppercase tracking-widest mb-6 border border-[#D4AF37]/20">
              The Daily Brew
            </span>
            <h1 className="text-6xl font-bold text-[#2D1B14] mb-6 leading-tight">Latest Stories & Promotions</h1>
            <p className="text-gray-500 text-lg leading-relaxed">Stay updated with our latest roast releases, community workshops, and fresh morning arrivals.</p>
          </motion.div>
        </header>

        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#4B2C20]"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {news.map((item, idx) => (
              <motion.article 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="group flex flex-col bg-white rounded-[40px] overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-gray-100"
              >
                <div className="h-72 overflow-hidden relative">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-8">
                     <button className="text-white flex items-center space-x-2 text-sm font-bold">
                       <Share2 className="h-4 w-4" />
                       <span>Share Story</span>
                     </button>
                  </div>
                </div>
                <div className="p-10 flex flex-col flex-grow">
                  <div className="flex items-center space-x-2 text-gray-400 text-xs font-bold uppercase tracking-widest mb-6">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(item.created_at).split(',')[0]}</span>
                    <span className="h-1 w-1 bg-gray-200 rounded-full mx-1"></span>
                    <span>By MCS Brew Team</span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#2D1B14] mb-6 group-hover:text-[#D4AF37] transition-colors leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-gray-500 leading-relaxed font-light mb-8 line-clamp-3">
                    {item.content}
                  </p>
                  <div className="mt-auto pt-8 border-t border-gray-50">
                    <button className="flex items-center text-[#4B2C20] font-bold text-sm tracking-wide group/btn">
                      <span>Read More</span>
                      <ArrowRight className="h-4 w-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}
        
        {/* Newsletter Promo */}
        <div className="mt-24 bg-[#2D1B14] rounded-[50px] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/5 rounded-full -mr-20 -mt-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#4B2C20]/20 rounded-full -ml-20 -mb-20 blur-3xl"></div>
          
          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="bg-[#4B2C20] p-4 rounded-3xl inline-block mb-8 shadow-inner border border-[#D4AF37]/10">
              <Newspaper className="h-10 w-10 text-[#D4AF37]" />
            </div>
            <h3 className="text-[#F5F5DC] text-4xl font-bold mb-6">Never miss a brew.</h3>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">Join over 5,000 coffee enthusiasts who get our weekly stories, roasting tips, and event invites.</p>
            <div className="flex flex-col sm:flex-row gap-4">
               <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-[#1a100b] border border-[#4B2C20] px-8 py-4 rounded-full w-full focus:outline-none focus:border-[#D4AF37] text-white" 
                />
                <button className="bg-[#D4AF37] text-[#2D1B14] px-10 py-4 rounded-full font-bold hover:scale-105 transition-all whitespace-nowrap">
                  Join Newsletter
                </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
