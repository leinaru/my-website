"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Rocket, Zap } from "lucide-react";

const skills = [
  { name: "React / Next.js", color: "bg-primary" },
  { name: "TypeScript", color: "bg-accent-teal" },
  { name: "Node.js", color: "bg-accent-coral" },
  { name: "UI/UX 设计", color: "bg-accent-yellow" },
  { name: "Figma", color: "bg-primary" },
  { name: "Tailwind CSS", color: "bg-accent-teal" },
  { name: "小程序开发", color: "bg-accent-coral" },
  { name: "创意动效", color: "bg-accent-yellow" },
];

const features = [
  {
    icon: Code2,
    title: "全栈开发",
    desc: "从后端 API 到前端交互，构建完整的 Web 应用",
  },
  {
    icon: Palette,
    title: "UI/UX 设计",
    desc: "注重用户体验，打造美观且易用的界面",
  },
  {
    icon: Rocket,
    title: "快速迭代",
    desc: "敏捷开发，快速验证想法并持续优化",
  },
  {
    icon: Zap,
    title: "性能优化",
    desc: "关注加载速度和运行时性能，提供流畅体验",
  },
];

export function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* 标题区域 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="brutal-tag bg-accent-teal mb-4 inline-block">关于我</span>
          <h2 className="section-title mb-6">
            创造<span className="text-primary">有价值</span>的产品
          </h2>
        </motion.div>

        {/* 内容区域 - 非对称布局 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
          {/* 左侧 - 个人介绍 */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="brutal-card p-8 h-full">
              <h3 className="font-heading text-2xl font-bold mb-4">
                热爱技术与设计的创作者
              </h3>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                <p>
                  我是一名专注于现代 Web 技术的开发者，热衷于将创意想法转化为实际产品。
                  我相信好的设计不仅美观，更要解决实际问题。
                </p>
                <p>
                  在开发过程中，我注重代码质量、用户体验和性能优化。
                  无论是复杂的 Web 应用还是精致的移动端体验，我都能从容应对。
                </p>
                <p>
                  业余时间，我喜欢探索新的技术栈，参与开源项目，
                  并通过设计作品不断提升自己的审美能力。
                </p>
              </div>
            </div>
          </motion.div>

          {/* 右侧 - 装饰性图片/元素 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-5"
          >
            <div className="brutal-card bg-accent-yellow p-8 h-full flex flex-col justify-between relative overflow-hidden">
              {/* 装饰元素 */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent-coral border-3 border-black rounded-full" />
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary border-3 border-black" />

              <div className="relative z-10">
                <h4 className="font-heading text-xl font-bold mb-2">工作经验</h4>
                <p className="text-gray-700">3+ 年 Web 开发经验</p>
              </div>

              <div className="relative z-10 mt-8">
                <h4 className="font-heading text-xl font-bold mb-2">项目经验</h4>
                <p className="text-gray-700">10+ 完整项目</p>
              </div>

              <div className="relative z-10 mt-8">
                <h4 className="font-heading text-xl font-bold mb-2">地理位置</h4>
                <p className="text-gray-700">中国，随时远程协作</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 技能标签 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-20"
        >
          <h3 className="font-heading text-2xl font-bold mb-6 flex items-center gap-2">
            <span className="w-3 h-3 bg-accent-coral border-2 border-black inline-block" />
            技能栈
          </h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.8 + index * 0.05 }}
                className={`brutal-tag ${skill.color} text-black border-2`}
              >
                {skill.name}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* 特点卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 1 + index * 0.1 }}
            >
              <div className="brutal-card p-6 h-full hover:bg-gray-50 transition-colors">
                <div className="w-12 h-12 bg-primary border-3 border-black flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="font-heading text-lg font-bold mb-2">{feature.title}</h4>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
