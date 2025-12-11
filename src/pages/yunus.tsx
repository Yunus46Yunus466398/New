// pages/cool.tsx
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function CoolPage() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <div className="min-h-screen bg-black text-white overflow-hidden relative">
        {/* Анимированный градиентный фон */}
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 opacity-50"
            style={{
              background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, #7c3aed, transparent 80%)`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-black to-blue-900" />
        </div>

        <div className="relative z-10 flex min-h-screen items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-center"
          >
            {/* Стеклянная карточка */}
            <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-16 shadow-2xl max-w-2xl mx-4">
              <motion.h1
                animate={{ 
                  backgroundImage: [
                    'linear-gradient(90deg, #a855f7, #3b82f6)',
                    'linear-gradient(90deg, #ec4899, #f59e0b)',
                    'linear-gradient(90deg, #10b981, #06b6d4)',
                    'linear-gradient(90deg, #a855f7, #3b82f6)',
                  ],
                  backgroundSize: '200%',
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className="bg-clip-text text-transparent text-7xl md:text-8xl font-black mb-6"
                style={{ backgroundImage: 'linear-gradient(90deg, #a855f7, #3b82f6)', backgroundSize: '200%' }}
              >
                ТЫ КРУТ
              </motion.h1>

              <p className="text-xl md:text-2xl text-gray-300 mb-10">
                И эта страница тоже 🔥
              </p>

              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-lg font-semibold hover:bg-white/20 transition-all duration-300"
              >
                Жми, если не боишься
              </motion.button>
            </div>

            {/* Маленькие плавающие частицы */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-white/20 rounded-full"
                animate={{
                  y: [0, -30, 0],
                  x: [0, 30, -20, 0],
                  opacity: [0.2, 1, 0.2],
                }}
                transition={{
                  duration: 8 + i * 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.5,
                }}
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + i * 10}%`,
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>
    </>
  );
}