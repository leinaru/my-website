"use client";

import { motion } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";
import { AnimatedCharacters } from "@/components/animations/AnimatedText";

export function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* 背景装饰 */}
      <div className="absolute inset-0 -z-10">
        {/* 网格背景 */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* 浮动装饰元素 */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-primary rounded-full border-3 border-black"
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, 0],
          }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute top-40 right-20 w-16 h-16 bg-accent-coral border-3 border-black"
          animate={{
            y: [0, 15, 0],
            rotate: [0, -10, 0],
          }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        />
        <motion.div
          className="absolute bottom-40 left-20 w-12 h-12 bg-accent-teal rounded-full border-3 border-black"
          animate={{
            y: [0, -15, 0],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-24 h-24 bg-accent-yellow border-3 border-black"
          animate={{
            rotate: [0, 90, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* 主内容 */}
      <div className="max-w-6xl mx-auto text-center">
        {/* 标签 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <span className="brutal-tag bg-accent-yellow">
            <Sparkles className="inline-block w-4 h-4 mr-1" />
            创意开发者 & 设计师
          </span>
        </motion.div>

        {/* 主标题 */}
        <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-6">
          <span className="block">
            <AnimatedCharacters text="你好，我是" delay={0.2} />
          </span>
          <span className="block mt-2 text-primary">
            <AnimatedCharacters text="创作者" delay={0.6} />
          </span>
        </h1>

        {/* 副标题 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.2 }}
          className="text-lg sm:text-xl md:text-2xl text-gray-700 max-w-2xl mx-auto mb-10 font-medium"
        >
          专注于 Web 应用开发、UI/UX 设计和创意交互体验
        </motion.p>

        {/* CTA 按钮 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={scrollToProjects}
            className="brutal-btn-primary text-lg flex items-center gap-2"
          >
            查看作品
            <ArrowDown className="w-5 h-5" />
          </button>
          <a
            href="#about"
            className="brutal-btn bg-white text-black text-lg"
          >
            了解更多
          </a>
        </motion.div>

        {/* 滚动提示 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2 text-gray-500"
          >
            <span className="text-sm font-medium">向下滚动</span>
            <ArrowDown className="w-5 h-5" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
