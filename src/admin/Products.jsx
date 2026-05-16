import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit2, 
  Trash2, 
  Coffee, 
  Filter,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  AlertCircle,
  X
} from 'lucide-react';
import { supabase } from '../lib/supabase';
import { formatPrice, cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    category: 'Espresso',
    stock: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    const { data } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (data) setProducts(data);
    else {
        // Mock
        setProducts([
            { id: 1, name: 'Velvet Espresso', description: 'Rich chocolate notes', price: 4.50, category: 'Espresso', stock: 15, image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=100' },
            { id: 2, name: 'Golden Latte', description: 'Silky microfoam', price: 5.25, category: 'Latte', stock: 10, image: 'https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=100' }
        ]);
    }
    setLoading(false);
  };

  const handleOpenModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        image: product.image,
        category: product.category,
        stock: product.stock
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        description: '',
        price: '',
        image: '',
        category: 'Espresso',
        stock: ''
      });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingProduct) {
        await supabase.from('products').update(formData).eq('id', editingProduct.id);
      } else {
        await supabase.from('products').insert(formData);
      }
      setShowModal(false);
      fetchProducts();
    } catch (err) {
      console.error("Operation failed", err);
      // Fallback for mock demo
      setShowModal(false);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this product?")) {
      await supabase.from('products').delete().eq('id', id);
      fetchProducts();
    }
  };

  return (
    <div className="space-y-10">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-bold text-[#2D1B14] mb-1">Product Inventory</h1>
          <p className="text-gray-400 font-medium">Manage your shop menu items.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-[#2D1B14] text-white px-6 py-4 rounded-2xl font-bold flex items-center space-x-2 shadow-lg shadow-[#2D1B14]/10 hover:bg-black transition-all"
        >
          <Plus className="h-5 w-5 text-[#D4AF37]" />
          <span>New Product</span>
        </button>
      </header>

      {/* Table Section */}
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all text-sm font-medium"
            />
          </div>
          <div className="flex items-center space-x-4">
             <button className="p-3 bg-gray-50 rounded-xl text-gray-400 hover:text-[#2D1B14] transition-colors border border-transparent hover:border-gray-200">
               <Filter className="h-5 w-5" />
             </button>
             <div className="h-10 w-px bg-gray-100"></div>
             <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Showing {products.length} Results</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-gray-400 text-[10px] font-bold uppercase tracking-widest border-b border-gray-100">
                <th className="px-8 py-4">Product Info</th>
                <th className="px-8 py-4">Category</th>
                <th className="px-8 py-4">Price</th>
                <th className="px-8 py-4">Stock</th>
                <th className="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-4">
                      <div className="h-14 w-14 rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex-shrink-0">
                        <img src={product.image} alt={product.name} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#2D1B14] group-hover:text-[#D4AF37] transition-colors">{product.name}</h4>
                        <p className="text-xs text-gray-400 line-clamp-1 max-w-[200px]">{product.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="px-3 py-1 bg-[#F5F5DC] text-[#4B2C20] rounded-full text-[10px] font-bold uppercase tracking-widest border border-[#4B2C20]/10">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-8 py-6 font-bold text-[#2D1B14]">{formatPrice(product.price)}</td>
                  <td className="px-8 py-6">
                    <div className="flex items-center space-x-2">
                       <span className={cn(
                           "h-2 w-2 rounded-full",
                           product.stock > 10 ? "bg-green-500" : product.stock > 0 ? "bg-yellow-500" : "bg-red-500"
                       )}></span>
                       <span className="text-sm font-bold text-gray-600">{product.stock} units</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex items-center justify-end space-x-2">
                       <button 
                        onClick={() => handleOpenModal(product)}
                        className="p-2 bg-gray-50 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-xl transition-all"
                       >
                         <Edit2 className="h-4 w-4" />
                       </button>
                       <button 
                        onClick={() => handleDelete(product.id)}
                        className="p-2 bg-gray-50 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                       >
                         <Trash2 className="h-4 w-4" />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        <div className="p-8 border-t border-gray-50 flex justify-between items-center bg-gray-50/20">
           <p className="text-sm text-gray-400 font-medium font-sans">Page 1 of 1</p>
           <div className="flex items-center space-x-2">
              <button disabled className="p-2 rounded-xl text-gray-300 pointer-events-none">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex items-center space-x-1">
                 <button className="h-10 w-10 flex items-center justify-center bg-[#2D1B14] text-white rounded-xl font-bold text-sm">1</button>
              </div>
              <button disabled className="p-2 rounded-xl text-gray-300 pointer-events-none">
                <ChevronRight className="h-5 w-5" />
              </button>
           </div>
        </div>
      </div>

      {/* Modal Overlay */}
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
              className="relative bg-white w-full max-w-2xl rounded-[40px] shadow-2xl overflow-hidden font-sans border border-gray-100"
            >
              <div className="p-8 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                <h3 className="text-2xl font-bold text-[#2D1B14]">{editingProduct ? 'Edit Product' : 'Create New Product'}</h3>
                <button onClick={() => setShowModal(false)} className="p-2 hover:bg-white rounded-full transition-colors">
                  <X className="h-6 w-6 text-gray-400" />
                </button>
              </div>
              
              <form onSubmit={handleSubmit} className="p-10 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Product Name</label>
                    <input 
                      required
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all font-medium" 
                      placeholder="e.g. Velvet Espresso"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({...formData, category: e.target.value})}
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all font-medium appearance-none"
                    >
                      <option>Espresso</option>
                      <option>Latte</option>
                      <option>Cold Brew</option>
                      <option>Pastry</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Price ($)</label>
                    <input 
                      required
                      type="number" 
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({...formData, price: e.target.value})}
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all font-medium" 
                      placeholder="0.00"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Stock Level</label>
                    <input 
                      required
                      type="number" 
                      value={formData.stock}
                      onChange={(e) => setFormData({...formData, stock: e.target.value})}
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all font-medium" 
                      placeholder="0"
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Description</label>
                    <textarea 
                      required
                      rows={3}
                      value={formData.description}
                      onChange={(e) => setFormData({...formData, description: e.target.value})}
                      className="w-full px-5 py-4 bg-gray-50 border border-transparent rounded-2xl focus:bg-white focus:border-[#D4AF37]/30 focus:outline-none transition-all font-medium resize-none" 
                      placeholder="Brief product description..."
                    />
                  </div>
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-widest pl-1">Image URL</label>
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
                </div>

                <div className="pt-6 border-t border-gray-50 flex space-x-4">
                  <button 
                    type="button" 
                    onClick={() => setShowModal(false)}
                    className="flex-grow py-4 rounded-2xl font-bold bg-gray-100 text-gray-500 hover:bg-gray-200 transition-all font-sans"
                  >
                    Cancel
                  </button>
                  <button 
                    type="submit"
                    className="flex-grow py-4 rounded-2xl font-bold bg-[#2D1B14] text-white hover:bg-black transition-all shadow-lg shadow-[#2D1B14]/10 font-sans"
                  >
                    {editingProduct ? 'Update Product' : 'Create Product'}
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
