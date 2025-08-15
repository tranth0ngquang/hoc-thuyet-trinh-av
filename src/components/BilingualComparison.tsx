'use client';

import { useState, useEffect } from 'react';
import { PlusIcon, TrashIcon, CloudArrowUpIcon, CloudArrowDownIcon } from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';
import BentoCard from './BentoCard';
import { FloatingIcon, LanguageBadge, GlassButton } from './UIComponents';
import Toast from './Toast';

interface TranslationPair {
  id: string;
  english: string;
  vietnamese: string;
}

export default function BilingualComparison() {
  const [pairs, setPairs] = useState<TranslationPair[]>([
    { id: '1', english: '', vietnamese: '' }
  ]);
  const [isLoading, setIsLoading] = useState(true);
  const [lastSaved, setLastSaved] = useState<string>('');
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error' | 'info';
    isVisible: boolean;
  }>({
    message: '',
    type: 'success',
    isVisible: false
  });

  const showToast = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setToast({ message, type, isVisible: true });
  };

  const hideToast = () => {
    setToast(prev => ({ ...prev, isVisible: false }));
  };

  // Load data from localStorage on component mount
  useEffect(() => {
    try {
      const savedData = localStorage.getItem('bilingual-comparison-data');
      const savedTimestamp = localStorage.getItem('bilingual-comparison-timestamp');
      
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        if (parsedData && parsedData.length > 0) {
          setPairs(parsedData);
          showToast(`Đã khôi phục ${parsedData.length} cặp dữ liệu`, 'success');
        }
      }
      
      if (savedTimestamp) {
        setLastSaved(savedTimestamp);
      }
    } catch (error) {
      console.error('Error loading data from localStorage:', error);
      showToast('Có lỗi khi tải dữ liệu đã lưu', 'error');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Save data to localStorage whenever pairs change
  useEffect(() => {
    if (!isLoading && pairs.length > 0) {
      try {
        localStorage.setItem('bilingual-comparison-data', JSON.stringify(pairs));
        const timestamp = new Date().toLocaleString('vi-VN');
        localStorage.setItem('bilingual-comparison-timestamp', timestamp);
        setLastSaved(timestamp);
      } catch (error) {
        console.error('Error saving data to localStorage:', error);
      }
    }
  }, [pairs, isLoading]);

  const addNewRow = () => {
    const newId = Date.now().toString();
    setPairs([...pairs, { id: newId, english: '', vietnamese: '' }]);
  };

  const deleteRow = (id: string) => {
    if (pairs.length > 1) {
      setPairs(pairs.filter(pair => pair.id !== id));
    }
  };

  const updatePair = (id: string, field: 'english' | 'vietnamese', value: string) => {
    setPairs(pairs.map(pair => 
      pair.id === id ? { ...pair, [field]: value } : pair
    ));
  };

  const clearAllData = () => {
    if (confirm('Bạn có chắc chắn muốn xóa tất cả dữ liệu? Hành động này không thể hoàn tác.')) {
      localStorage.removeItem('bilingual-comparison-data');
      localStorage.removeItem('bilingual-comparison-timestamp');
      setPairs([{ id: Date.now().toString(), english: '', vietnamese: '' }]);
      setLastSaved('');
      showToast('Đã xóa tất cả dữ liệu', 'info');
    }
  };

  const exportData = () => {
    try {
      const dataStr = JSON.stringify(pairs, null, 2);
      const dataBlob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `bilingual-comparison-${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      showToast('Đã xuất dữ liệu thành công!', 'success');
    } catch (error) {
      console.error('Error exporting data:', error);
      showToast('Có lỗi xảy ra khi xuất dữ liệu!', 'error');
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <motion.div
          className="glass-card p-8 rounded-3xl text-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          <p className="text-white/80 text-lg">Đang tải dữ liệu của bạn...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg relative overflow-hidden">
      {/* Enhanced animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute -top-10 -left-10 w-72 h-72 bg-white/8 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.2, 0.4, 0.2],
            x: [0, 50, 0],
            y: [0, 30, 0]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute top-1/2 -right-20 w-96 h-96 bg-purple-400/15 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.15, 0.3, 0.15],
            x: [0, -30, 0],
            y: [0, -40, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        <motion.div 
          className="absolute -bottom-20 left-1/3 w-80 h-80 bg-pink-400/12 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.5, 0.3],
            x: [0, 40, 0],
            y: [0, -20, 0]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
        />
        
        {/* Additional floating orbs */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-400/8 rounded-full blur-2xl"
          animate={{
            scale: [0.8, 1.1, 0.8],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-yellow-400/6 rounded-full blur-2xl"
          animate={{
            scale: [1.1, 0.9, 1.1],
            opacity: [0.08, 0.2, 0.08],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 py-12">
        {/* Enhanced Header */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.h1 
            className="text-7xl md:text-8xl font-bold text-white mb-8 tracking-tight"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <motion.span 
              className="bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent inline-block"
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
              }}
              transition={{ 
                duration: 8, 
                repeat: Infinity, 
                ease: "easeInOut" 
              }}
            >
              Bilingual
            </motion.span>
            <br />
            <motion.span 
              className="bg-gradient-to-r from-purple-100 via-pink-100 to-white bg-clip-text text-transparent inline-block"
              animate={{ 
                backgroundPosition: ["100% 50%", "0% 50%", "100% 50%"]
              }}
              transition={{ 
                duration: 8, 
                repeat: Infinity, 
                ease: "easeInOut",
                delay: 0.5
              }}
            >
              Comparison
            </motion.span>
          </motion.h1>
          
          <motion.div
            className="max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            <p className="text-white/80 text-2xl leading-relaxed mb-6">
              Compare English and Vietnamese side by side with beautiful glassmorphism design
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-white/60 mb-4">
              <span className="px-4 py-2 glass-morphism rounded-full text-sm">✨ Glassmorphism</span>
              <span className="px-4 py-2 glass-morphism rounded-full text-sm">🎨 Bento Grid</span>
              <span className="px-4 py-2 glass-morphism rounded-full text-sm">🚀 Real-time</span>
              <span className="px-4 py-2 glass-morphism rounded-full text-sm">📱 Responsive</span>
              <span className="px-4 py-2 glass-morphism rounded-full text-sm">💾 Auto-save</span>
            </div>
            <motion.div
              className="text-center text-white/60 text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              🔒 Dữ liệu của bạn được lưu tự động trên thiết bị này
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Enhanced Add Row Button with Storage Info */}
        <motion.div 
          className="flex flex-col items-center gap-6 mb-12"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          {/* Storage Status */}
          {lastSaved && (
            <motion.div
              className="glass-morphism px-6 py-3 rounded-2xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 1.1 }}
            >
              <div className="flex items-center gap-3 text-white/80">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <CloudArrowUpIcon className="w-5 h-5 text-green-300" />
                </motion.div>
                <span className="text-sm">
                  Đã lưu tự động lúc: <span className="text-green-300 font-semibold">{lastSaved}</span>
                </span>
              </div>
            </motion.div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4">
            <GlassButton
              onClick={addNewRow}
              className="group flex items-center gap-4 px-10 py-5 rounded-2xl font-semibold text-xl shadow-xl"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <PlusIcon className="w-7 h-7" />
              </motion.div>
              Add New Translation Pair
            </GlassButton>

            <GlassButton
              onClick={exportData}
              className="flex items-center gap-3 px-8 py-5 rounded-2xl font-semibold text-lg"
            >
              <CloudArrowDownIcon className="w-6 h-6" />
              Export Data
            </GlassButton>

            <GlassButton
              onClick={clearAllData}
              variant="danger"
              className="flex items-center gap-3 px-8 py-5 rounded-2xl font-semibold text-lg"
            >
              <TrashIcon className="w-6 h-6" />
              Clear All
            </GlassButton>
          </div>
        </motion.div>

        {/* Enhanced Bilingual Pairs with Bento Grid */}
        <div className="max-w-8xl mx-auto">
          <AnimatePresence mode="popLayout">
            {pairs.map((pair, index) => (
              <motion.div
                key={pair.id}
                className="mb-10"
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -50, scale: 0.9, height: 0 }}
                transition={{ 
                  duration: 0.6,
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                layout
              >
                <BentoCard delay={index * 0.1} className="p-10">
                  {/* Enhanced Header */}
                  <div className="flex justify-between items-center mb-8">
                    <div className="flex items-center gap-6">
                      <FloatingIcon 
                        gradient="bg-gradient-to-r from-blue-400 to-purple-400"
                      >
                        {index + 1}
                      </FloatingIcon>
                      <div>
                        <h3 className="text-white font-bold text-2xl">
                          Translation Pair #{index + 1}
                        </h3>
                        <p className="text-white/60 text-sm mt-1">
                          Compare your text translations
                        </p>
                      </div>
                    </div>
                    {pairs.length > 1 && (
                      <GlassButton
                        onClick={() => deleteRow(pair.id)}
                        variant="danger"
                        className="p-4 rounded-xl"
                      >
                        <TrashIcon className="w-6 h-6" />
                      </GlassButton>
                    )}
                  </div>

                  {/* Enhanced Side by Side Layout - Equal Height */}
                  <div className="grid xl:grid-cols-2 gap-10 items-stretch">
                    {/* English Side - Enhanced */}
                    <motion.div 
                      className="space-y-6 flex flex-col"
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
                    >
                      <LanguageBadge 
                        code="EN" 
                        language="English" 
                        gradient="bg-gradient-to-r from-blue-500 to-cyan-500"
                      />
                      <div className="relative flex-1">
                        <textarea
                          value={pair.english}
                          onChange={(e) => updatePair(pair.id, 'english', e.target.value)}
                          placeholder="Enter your English text here... Start typing to see the magic! ✨

You can write multiple paragraphs here. The text area will expand to accommodate longer content while maintaining equal height with the Vietnamese side.

Feel free to add detailed explanations, stories, or any lengthy content you want to compare!"
                          className="glass-input w-full h-80 p-8 rounded-3xl text-white placeholder-white/60 resize-none text-lg leading-relaxed border-2 border-transparent focus:border-blue-400/40 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/30 hover:scrollbar-thumb-white/40"
                          style={{
                            minHeight: '320px',
                            scrollbarWidth: 'thin'
                          }}
                        />
                        <div className="absolute top-4 right-4 text-white/60 text-sm font-semibold bg-blue-500/30 px-3 py-1 rounded-lg backdrop-blur-sm border border-blue-400/20">
                          EN
                        </div>
                      </div>
                    </motion.div>

                    {/* Vietnamese Side - Enhanced */}
                    <motion.div 
                      className="space-y-6 flex flex-col"
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, delay: 0.3 + index * 0.1 }}
                    >
                      <LanguageBadge 
                        code="VI" 
                        language="Tiếng Việt" 
                        gradient="bg-gradient-to-r from-red-500 to-pink-500"
                      />
                      <div className="relative flex-1">
                        <textarea
                          value={pair.vietnamese}
                          onChange={(e) => updatePair(pair.id, 'vietnamese', e.target.value)}
                          placeholder="Nhập văn bản tiếng Việt tại đây... Bắt đầu gõ để thấy điều kỳ diệu! ✨

Bạn có thể viết nhiều đoạn văn ở đây. Vùng văn bản sẽ mở rộng để chứa nội dung dài hơn trong khi vẫn duy trì chiều cao bằng với phần tiếng Anh.

Hãy thoải mái thêm các giải thích chi tiết, câu chuyện, hoặc bất kỳ nội dung dài nào bạn muốn so sánh!"
                          className="glass-input w-full h-80 p-8 rounded-3xl text-white placeholder-white/60 resize-none text-lg leading-relaxed border-2 border-transparent focus:border-pink-400/40 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/30 hover:scrollbar-thumb-white/40"
                          style={{
                            minHeight: '320px',
                            scrollbarWidth: 'thin'
                          }}
                        />
                        <div className="absolute top-4 right-4 text-white/60 text-sm font-semibold bg-pink-500/30 px-3 py-1 rounded-lg backdrop-blur-sm border border-pink-400/20">
                          VI
                        </div>
                      </div>
                    </motion.div>
                  </div>

                  {/* Enhanced Character count and stats */}
                  <motion.div 
                    className="mt-8 p-6 glass-morphism rounded-2xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
                  >
                    <div className="grid md:grid-cols-3 gap-6 text-center">
                      <div>
                        <div className="text-2xl font-bold text-blue-300">{pair.english.length}</div>
                        <div className="text-white/60 text-sm">English Characters</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-pink-300">{pair.vietnamese.length}</div>
                        <div className="text-white/60 text-sm">Vietnamese Characters</div>
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-purple-300">
                          {pair.english.split(' ').filter(w => w.length > 0).length + 
                           pair.vietnamese.split(' ').filter(w => w.length > 0).length}
                        </div>
                        <div className="text-white/60 text-sm">Total Words</div>
                      </div>
                    </div>
                  </motion.div>
                </BentoCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Enhanced Footer */}
        <motion.div 
          className="text-center mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <div className="glass-morphism inline-block px-8 py-4 rounded-2xl">
            <p className="text-white/80 text-lg">
              Built with ❤️ using{' '}
              <span className="text-blue-300 font-semibold">Next.js</span>,{' '}
              <span className="text-purple-300 font-semibold">Framer Motion</span> &{' '}
              <span className="text-pink-300 font-semibold">Modern CSS</span>
            </p>
          </div>
        </motion.div>
      </div>

      {/* Toast Notifications */}
      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.isVisible}
        onClose={hideToast}
      />
    </div>
  );
}
