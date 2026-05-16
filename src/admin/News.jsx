import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Newspaper, 
  Calendar,
  Eye,
  X,
  ImageIcon
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { formatDate } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function AdminNews() {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    image: ''
  });

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    setLoading(true);
    const { data } = await supabase.from('news').select('*').order('created_at', { ascending: false });
    if (data) setNews(data);
    else {
        // Mock
        setNews([
            { id: 1, title: 'Summer Special: Ice Brew Festival', content: 'Our annual festival is back with new tropical flavors.', image: 'https://images.unsplash.com/photo-1559496417-e7f25cb247f3?w=100', created_at: new Date().toISOString() }
        ]);
    }
    setLoading(false);
  };

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        title: item.title,
        content: item.content,
        image: item.image
      });
    } else {
      setEditingItem(null);
      setFormData({
        title: '',
        content: '',
        image: ''
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingItem) {
        await supabase.from('news').update(formData).eq('id', editingItem.id);
      } else {
        await supabase.from('news').insert(formData);
      }
      setShowModal(false);
      fetchNews();
    } catch (err) {
      console.error(err);
      setShowModal(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this news item?")) {
      await supabase.from('news').delete().eq('id', id);
      fetchNews();
    }
  };

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-[#2D1B14] mb-1">News & Announcements</h1>
          <p className="text-gray-400 font-medium">Keep your customers updated with the latest stories.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-[#2D1B14] text-white px-6 py-4 rounded-2xl font-bold flex items-center space-x-2 shadow-lg shadow-[#2D1B14]/10 hover:bg-black transition-all"
        >
          <Plus className="h-5 w-5 text-[#D4AF37]" />
          <span>New Announcement</span>
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {news.map((item) => (
          <motion.div 
            key={item.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-[40px] overflow-hidden shadow-sm border border-gray-100 flex flex-col group"
          >
            <div className="h-48 overflow-hidden relative">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button 
                    onClick={() => handleOpenModal(item)}
                    className="p-2 bg-white/90 backdrop-blur text-blue-600 rounded-xl shadow-sm hover:bg-white transition-all"
                 >
                   <Edit2 className="h-4 w-4" />
                 </button>
                 <button 
                    onClick={() => handleDelete(item.id)}
                    className="p-2 bg-white/90 backdrop-blur text-red-600 rounded-xl shadow-sm hover:bg-white transition-all"
                 >
                   <Trash2 className="h-4 w-4" />
                 </button>
              </div>
            </div>
            <div className="p-8 flex flex-col flex-grow">
               <div className="flex items-center space-x-2 text-gray-400 text-[10px] font-bold uppercase tracking-widest mb-4">
                  <Calendar className="h-3 w-3" />
                  <span>{formatDate(item.created_at).split(',')[0]}</span>
               </div>
               <h3 className="text-lg font-bold text-[#2D1B14] mb-3 line-clamp-2 leading-snug group-hover:text-[#D4AF37] transition-colors">{item.title}</h3>
               <p className="text-gray-400 text-sm font-light leading-relaxed line-clamp-2 mb-6">{item.content}</p>
               <div className="mt-auto pt-6 border-t border-gray-50">
                  <button className="text-[#4B2C20] font-bold text-xs uppercase tracking-widest flex items-center group/btn">
                    <span>Preview Page</span>
                    <Eye className="h-4 w-4 ml-2 group-hover/btn:scale-110 transition-transform" />
                  </button>
               </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
              className="absolute inset-0 bg-[#2D1B14]/40 backdrop-blur-sm"
            ></motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white w-full max-w-xl rounded-[40px] shadow-2xl overflow-hidden font-sans border border-gray-100"
            >
              <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                <h3 className="text-2xl font-bold text-[#2D1B14]">{editingItem ? 'Edit Announcement' : 'Create Weekly Post'}</h3>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-white rounded-full transition-colors">
                  <X className="h-6 w-6 text-gray-400" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-10 space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Story Title</label>
                  <input 
                    required
                    type="text" 
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                    className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all font-medium" 
                    placeholder="Headline..."
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Story Image URL</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-300" />
                    <input 
                      required
                      type="url" 
                      value={formData.image}
                      onChange={(e) => setFormData({...formData, image: e.target.value})}
                      className="w-full pl-14 pr-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all font-medium" 
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Story Content</label>
                  <textarea 
                    required
                    rows={6}
                    value={formData.content}
                    onChange={(e) => setFormData({...formData, content: e.target.value})}
                    className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all font-medium resize-none shadow-inner" 
                    placeholder="Write your announcement here..."
                  />
                </div>

                <div className="pt-6 border-t border-gray-50 flex space-x-4">
                  <button 
                    type="button" 
                    onClick={() => setShowModal(false)}
                    className="flex-grow py-4 rounded-2xl font-bold bg-gray-100 text-gray-500 hover:bg-gray-200 transition-all"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-grow py-4 rounded-2xl font-bold bg-[#D4AF37] text-[#2D1B14] hover:bg-opacity-90 transition-all shadow-lg"
                  >
                    {editingItem ? 'Publish Update' : 'Publish Story'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
