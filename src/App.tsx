/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Book, 
  Download, 
  Plus, 
  Trash2, 
  LogIn, 
  LogOut, 
  User, 
  GraduationCap, 
  Library,
  FileText,
  ShieldCheck,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

interface BookEntry {
  id: string;
  title: string;
  description: string;
  pdfUrl: string;
  coverImage: string;
}

const INITIAL_BOOKS: BookEntry[] = [
  {
    id: '1',
    title: 'مقدمة في الخدمة الاجتماعية',
    description: 'كتاب شامل يستعرض أساسيات الخدمة الاجتماعية وتطورها في المجتمع العربي السعودي.',
    pdfUrl: '#',
    coverImage: 'https://picsum.photos/seed/book1/400/600',
  },
  {
    id: '2',
    title: 'علم الاجتماع العائلي',
    description: 'دراسة تحليلية للتغيرات الاجتماعية التي تطرأ على الأسرة في العصر الحديث.',
    pdfUrl: '#',
    coverImage: 'https://picsum.photos/seed/book2/400/600',
  }
];

export default function App() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [books, setBooks] = useState<BookEntry[]>([]);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [password, setPassword] = useState('');
  
  // New book state
  const [newBook, setNewBook] = useState<Partial<BookEntry>>({
    title: '',
    description: '',
    pdfUrl: '',
    coverImage: ''
  });

  const [readingBook, setReadingBook] = useState<BookEntry | null>(null);

  useEffect(() => {
    const savedBooks = localStorage.getItem('prof_books');
    if (savedBooks) {
      setBooks(JSON.parse(savedBooks));
    } else {
      setBooks(INITIAL_BOOKS);
    }
  }, []);

  // Function to convert Google Drive links to preview links for embedding
  const getEmbedUrl = (url: string) => {
    if (url.includes('drive.google.com')) {
      const fileIdMatch = url.match(/\/d\/(.+?)\/(view|edit|preview)/) || url.match(/id=(.+?)(&|$)/);
      if (fileIdMatch && fileIdMatch[1]) {
        return `https://drive.google.com/file/d/${fileIdMatch[1]}/preview`;
      }
    }
    return url;
  };

  const saveBooks = (updatedBooks: BookEntry[]) => {
    setBooks(updatedBooks);
    localStorage.setItem('prof_books', JSON.stringify(updatedBooks));
  };

  const handleAddBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBook.title || !newBook.description) return;

    const bookToAdd: BookEntry = {
      id: Date.now().toString(),
      title: newBook.title,
      description: newBook.description,
      pdfUrl: newBook.pdfUrl || '#',
      coverImage: newBook.coverImage || `https://picsum.photos/seed/${Date.now()}/400/600`,
    };

    saveBooks([...books, bookToAdd]);
    setNewBook({ title: '', description: '', pdfUrl: '', coverImage: '' });
  };

  const handleDeleteBook = (id: string) => {
    saveBooks(books.filter(b => b.id !== id));
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'admin123') { // Simple mock password
      setIsAdmin(true);
      setShowAdminLogin(false);
      setPassword('');
    } else {
      alert('كلمة المرور خاطئة');
    }
  };

  return (
    <div className="min-h-screen flex flex-col dir-rtl" dir="rtl">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass-panel border-b border-academic-gold/20 py-4 px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <GraduationCap className="text-academic-gold w-8 h-8" />
          <h1 className="text-xl md:text-2xl font-serif font-bold text-academic-navy">أ.د. بدرية محمد العتيبي</h1>
        </div>
        
        <div className="flex gap-4 items-center">
          {!isAdmin ? (
            <button 
              onClick={() => setShowAdminLogin(true)}
              className="flex items-center gap-2 text-sm font-medium hover:text-academic-gold transition-colors"
            >
              <LogIn size={18} />
              <span>دخول الإدارة</span>
            </button>
          ) : (
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1 text-green-600 font-bold text-xs uppercase tracking-wider">
                <ShieldCheck size={14} />
                وضع المسؤول
              </span>
              <button 
                onClick={() => setIsAdmin(false)}
                className="flex items-center gap-2 text-sm font-medium hover:text-red-500 transition-colors"
              >
                <LogOut size={18} />
                <span>خروج</span>
              </button>
            </div>
          )}
        </div>
      </nav>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 px-6 md:px-12 overflow-hidden bg-white/50 border-b border-academic-gold/10">
          <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-6xl font-serif text-academic-navy mb-6 leading-tight">
                أستاذ دكتور في جامعة الإمام <br />
                محمد بن سعود الإسلامية
              </h2>
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg leading-relaxed text-right">
                أستاذ دكتور في كلية العلوم الاجتماعية بجامعة الإمام، متخصصة في علم الاجتماع والخدمة الاجتماعية. يهدف هذا الموقع إلى نشر المعرفة العلمية وتقديم مجموعة من المؤلفات والكتب الأكاديمية المتوفرة مجاناً للقراءة والتحميل المباشر لدعم الباحثين والطلاب.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#books" className="bg-academic-navy text-white px-8 py-3 rounded-full font-medium hover:bg-academic-gold transition-all flex items-center gap-2">
                  <Library size={18} />
                  عرض الكتب
                </a>
                <a 
                  href="https://drive.google.com/file/d/1F7ybtjnP0WYjRVPWgtYUDZRtq1N6fPGp/view?usp=drivesdk" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="border border-academic-navy text-academic-navy px-8 py-3 rounded-full font-medium hover:bg-academic-navy hover:text-white transition-all text-center"
                >
                  السيرة الذاتية
                </a>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-square md:aspect-auto md:h-[500px] bg-academic-gold/5 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center border border-academic-gold/20"
            >
              <img 
                src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=1074" 
                alt="Prof. Badryah Profile" 
                className="w-full h-full object-cover opacity-90 mix-blend-multiply"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-academic-navy/60 to-transparent"></div>
              <div className="absolute bottom-10 right-10 left-10 text-white text-right">
                <p className="text-sm uppercase tracking-widest mb-2 opacity-80">جامعة الإمام محمد بن سعود الإسلامية</p>
                <div className="h-1 w-20 bg-academic-gold mb-4 ml-auto"></div>
                <p className="font-serif italic text-lg">"العلم هو القوة الدافعة للتغيير الاجتماعي الإيجابي"</p>
              </div>
            </motion.div>
          </div>
          
          {/* Decorative elements */}
          <div className="absolute top-10 left-10 w-64 h-64 bg-academic-gold/5 rounded-full blur-3xl -z-10"></div>
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-academic-navy/5 rounded-full blur-3xl -z-10"></div>
        </section>

        {/* Admin Form Panel */}
        <AnimatePresence>
          {isAdmin && (
            <motion.section 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="bg-academic-navy text-white overflow-hidden"
            >
              <div className="max-w-4xl mx-auto py-12 px-6">
                <div className="flex items-center gap-3 mb-8">
                  <div className="bg-academic-gold p-2 rounded-lg">
                    <Plus className="text-white" />
                  </div>
                  <h3 className="text-2xl font-serif">إضافة كتاب جديد</h3>
                </div>
                
                <form onSubmit={handleAddBook} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider mb-2 opacity-70">عنوان الكتاب</label>
                      <input 
                        type="text" 
                        required
                        value={newBook.title}
                        onChange={e => setNewBook({...newBook, title: e.target.value})}
                        className="w-full bg-white/10 border border-white/20 rounded-lg py-3 px-4 focus:outline-none focus:border-academic-gold transition-colors text-right" 
                        placeholder="أدخل عنوان الكتاب..."
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider mb-2 opacity-70">رابط PDF (من Google Drive مثلاً)</label>
                      <input 
                        type="text" 
                        value={newBook.pdfUrl}
                        onChange={e => setNewBook({...newBook, pdfUrl: e.target.value})}
                        className="w-full bg-white/10 border border-white/20 rounded-lg py-3 px-4 focus:outline-none focus:border-academic-gold transition-colors text-left" 
                        placeholder="https://drive.google.com/..."
                      />
                      <p className="text-[10px] text-academic-gold mt-1">تأكد أن إعدادات مشاركة الملف هي "أي شخص لديه الرابط".</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider mb-2 opacity-70">وصف الكتاب</label>
                      <textarea 
                        required
                        value={newBook.description}
                        onChange={e => setNewBook({...newBook, description: e.target.value})}
                        className="w-full bg-white/10 border border-white/20 rounded-lg py-3 px-4 focus:outline-none focus:border-academic-gold transition-colors h-24 resize-none" 
                        placeholder="اكتب وصفاً مختصراً..."
                      ></textarea>
                    </div>
                    <div className="flex gap-4">
                      <div className="flex-grow">
                        <label className="block text-xs uppercase tracking-wider mb-2 opacity-70">رابط صورة الغلاف (اختياري)</label>
                        <input 
                          type="text" 
                          value={newBook.coverImage}
                          onChange={e => setNewBook({...newBook, coverImage: e.target.value})}
                          className="w-full bg-white/10 border border-white/20 rounded-lg py-3 px-4 focus:outline-none focus:border-academic-gold transition-colors" 
                          placeholder="رابط الصورة..."
                        />
                      </div>
                      <button 
                        type="submit"
                        className="self-end bg-academic-gold text-academic-navy px-8 py-3 rounded-lg font-bold hover:bg-white transition-all flex items-center gap-2"
                      >
                        <Plus size={20} />
                        إضافة
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Books Section */}
        <section id="books" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-academic-gold font-bold text-xs uppercase tracking-[0.2em] mb-4 block">مكتبة الدكتورة</span>
            <h2 className="text-4xl md:text-5xl font-serif text-academic-navy">الإصدارات والكتب العلمية</h2>
            <div className="h-1 w-24 bg-academic-gold mx-auto mt-6"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <AnimatePresence mode="popLayout">
              {books.map((book) => (
                <motion.div 
                  key={book.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="group bg-white rounded-2xl overflow-hidden book-card-shadow border border-academic-gold/10 flex flex-col"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-gray-100">
                    <img 
                      src={book.coverImage} 
                      alt={book.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-academic-navy/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                      <button 
                        onClick={() => setReadingBook(book)}
                        className="bg-white text-academic-navy px-6 py-2 rounded-full font-bold hover:bg-academic-gold hover:text-white transition-all shadow-xl flex items-center gap-2"
                      >
                        <Book size={20} />
                        قراءة الكتاب
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-8 flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-serif text-academic-navy font-bold leading-snug">{book.title}</h3>
                      {isAdmin && (
                        <button 
                          onClick={() => handleDeleteBook(book.id)}
                          className="text-red-400 hover:text-red-600 transition-colors p-1"
                          title="حذف الكتاب"
                        >
                          <Trash2 size={20} />
                        </button>
                      )}
                    </div>
                    <p className="text-gray-600 mb-8 line-clamp-3 text-right">
                      {book.description}
                    </p>
                    <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                      <a href={book.pdfUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-academic-gold font-bold text-sm hover:translate-x-[-4px] transition-transform">
                        <span>تحميل الكتاب</span>
                        <Download size={18} />
                      </a>
                      <button 
                        onClick={() => setReadingBook(book)}
                        className="text-academic-navy/60 hover:text-academic-navy text-xs font-bold"
                      >
                        معاينة
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            
            {books.length === 0 && (
              <div className="col-span-full py-20 text-center text-gray-400">
                <Book size={48} className="mx-auto mb-4 opacity-20" />
                <p>لا توجد كتب مضافة حالياً في المكتبة.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Reader Modal */}
      <AnimatePresence>
        {readingBook && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 md:p-10 bg-academic-navy/90 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white w-full h-full max-w-6xl rounded-2xl flex flex-col overflow-hidden shadow-2xl relative"
            >
              <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                <button 
                  onClick={() => setReadingBook(null)}
                  className="p-2 hover:bg-red-50 hover:text-red-500 rounded-full transition-colors"
                >
                  <LogOut className="rotate-90" size={24} />
                </button>
                <div className="flex items-center gap-3">
                  <Book className="text-academic-gold" />
                  <h4 className="font-serif font-bold text-academic-navy text-lg truncate max-w-[200px] md:max-w-md">{readingBook.title}</h4>
                </div>
                <div className="w-10"></div> {/* Spacer */}
              </div>
              
              <div className="flex-grow bg-gray-200">
                {readingBook.pdfUrl === '#' ? (
                  <div className="h-full flex items-center justify-center text-gray-500">
                    لا يوجد رابط لهذا الكتاب
                  </div>
                ) : (
                  <iframe 
                    src={getEmbedUrl(readingBook.pdfUrl)} 
                    className="w-full h-full border-none"
                    title={readingBook.title}
                  ></iframe>
                )}
              </div>
              
              <div className="p-2 bg-white text-center text-[10px] text-gray-400">
                ملاحظة: إذا ظهرت رسالة "طلب إذن"، يرجى التأكد من أن الملف في Google Drive متاح للمشاهدة للجميع.
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-academic-navy py-16 px-6 md:px-12 text-white border-t-4 border-academic-gold">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-6">
              <GraduationCap className="text-academic-gold w-8 h-8" />
              <h1 className="text-2xl font-serif font-bold">أ.د. بدرية العتيبي</h1>
            </div>
            <p className="text-gray-400 leading-relaxed text-sm">
              أستاذ دكتور بجامعة الإمام محمد بن سعود الإسلامية. متخصصة في علم الاجتماع والخدمة الاجتماعية والممارسات المهنية لتطوير المجتمع.
            </p>
          </div>
          
          <div className="flex flex-col gap-6">
            <h4 className="font-serif text-xl border-b border-white/10 pb-4 mb-2">تواصل أكاديمي</h4>
            <div className="flex gap-4">
              <a 
                href="https://x.com/bmbmdr?s=21" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-academic-gold hover:border-academic-gold transition-all cursor-pointer group"
                title="حساب X الرسمي"
              >
                <span className="font-bold text-xl group-hover:scale-110 transition-transform">𝕏</span>
              </a>
              <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-academic-gold hover:border-academic-gold transition-all cursor-pointer">
                <ExternalLink size={20} />
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-white/5 text-center text-xs text-gray-500 flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© {new Date().getFullYear()} جميع الحقوق محفوظة لأ.د. بدرية محمد العتيبي</p>
          <div className="flex gap-6">
            <span className="text-academic-gold/50">جامعة الإمام محمد بن سعود الإسلامية</span>
          </div>
        </div>
      </footer>

      {/* Admin Login Modal */}
      <AnimatePresence>
        {showAdminLogin && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-academic-navy/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl shadow-2xl p-10 w-full max-w-md relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-full h-2 bg-academic-gold"></div>
              <div className="flex flex-col items-center mb-8">
                <div className="bg-academic-gold/10 p-4 rounded-full mb-4">
                  <ShieldCheck className="text-academic-gold w-10 h-10" />
                </div>
                <h3 className="text-2xl font-serif text-academic-navy font-bold">دخول المسؤول</h3>
                <p className="text-gray-500 text-sm mt-2">يرجى إدخال كلمة المرور للوصول إلى لوحة الإدارة</p>
              </div>
              
              <form onSubmit={handleLogin} className="space-y-6">
                <div>
                  <input 
                    type="password" 
                    autoFocus
                    placeholder="كلمة المرور"
                    className="w-full border border-gray-200 rounded-xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-academic-gold/50 transition-all text-center text-lg"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="flex gap-4">
                  <button 
                    type="submit"
                    className="flex-grow bg-academic-navy text-white font-bold py-4 rounded-xl hover:bg-academic-gold transition-all"
                  >
                    دخول
                  </button>
                  <button 
                    type="button"
                    onClick={() => setShowAdminLogin(false)}
                    className="px-6 py-4 text-gray-500 font-medium hover:text-academic-navy transition-colors"
                  >
                    إلغاء
                  </button>
                </div>
              </form>
              <p className="mt-8 text-center text-[10px] text-gray-400 uppercase tracking-widest leading-loose">
                تنبيه: محاولة الدخول لغير المصرح لهم مخالف للأنظمة <br />
                كلمة المرور الافتراضية للتجربة: <b>admin123</b>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
