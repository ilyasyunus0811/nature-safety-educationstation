'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface IntroScreenProps {
  onComplete: () => void;
}

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  const completedRef = useRef(false);

  useEffect(() => {
    if (completedRef.current) return;
    
    // 1秒后完成
    const timer = setTimeout(() => {
      completedRef.current = true;
      onComplete();
    }, 1000);

    return () => {
      clearTimeout(timer);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2, ease: 'easeInOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950"
    >
      {/* 主内容 */}
      <div className="relative flex flex-col items-center gap-3">
        {/* Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="w-16 h-16 rounded-xl shadow-xl shadow-amber-500/20 overflow-hidden"
        >
          <Image 
            src="/logo.png" 
            alt="自然异闻录" 
            width={64} 
            height={64}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25, delay: 0.1 }}
          className="text-center"
        >
          <h1 className="text-xl font-bold bg-gradient-to-r from-amber-400 to-red-400 bg-clip-text text-transparent">
            自然异闻录
          </h1>
          <p className="mt-0.5 text-slate-400 text-xs">
            生命安全教育平台
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}
