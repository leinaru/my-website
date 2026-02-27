"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Code2, Figma, Smartphone, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Project } from "@/lib/data";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!project) return null;

  const images = project.images || [project.thumbnail];
  const hasMultipleImages = images.length > 1;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const getCategoryLabel = () => {
    switch (project.category) {
      case "webapp":
        return { icon: ExternalLink, label: "Web 应用", color: "bg-primary" };
      case "miniprogram":
        return { icon: Smartphone, label: "微信小程序", color: "bg-accent-teal" };
      case "design":
        return { icon: Figma, label: "UI/UX 设计", color: "bg-accent-coral" };
    }
  };

  const category = getCategoryLabel();
  const CategoryIcon = category.icon;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 背景遮罩 */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-50"
          />

          {/* 弹窗内容 */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-4 md:inset-8 lg:inset-16 bg-white z-50 overflow-hidden brutal-card shadow-brutal-lg"
          >
            {/* 关闭按钮 */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white border-3 border-black flex items-center justify-center hover:bg-gray-100 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="h-full overflow-y-auto">
              <div className="grid grid-cols-1 lg:grid-cols-2 h-full">
                {/* 左侧 - 图片展示 */}
                <div className="relative bg-gray-100 min-h-[300px] lg:min-h-full">
                  {/* 图片轮播 */}
                  <div className="absolute inset-0 flex items-center justify-center p-8">
                    <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 border-3 border-black flex items-center justify-center">
                      <span className="text-gray-500 font-medium">{project.title}</span>
                    </div>
                  </div>

                  {/* 轮播控制 */}
                  {hasMultipleImages && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border-3 border-black flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border-3 border-black flex items-center justify-center hover:bg-gray-100 transition-colors"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      {/* 指示器 */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                        {images.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`w-3 h-3 border-2 border-black ${
                              index === currentImageIndex ? "bg-primary" : "bg-white"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {/* 图片计数 */}
                  {hasMultipleImages && (
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white border-2 border-black text-sm font-bold">
                      {currentImageIndex + 1} / {images.length}
                    </div>
                  )}
                </div>

                {/* 右侧 - 项目信息 */}
                <div className="p-6 lg:p-8">
                  {/* 分类标签 */}
                  <span className={`inline-flex items-center gap-1 px-3 py-1 text-sm font-bold border-2 border-black ${category.color} text-white mb-4`}>
                    <CategoryIcon className="w-4 h-4" />
                    {category.label}
                  </span>

                  {/* 标题 */}
                  <h2 className="font-heading text-3xl lg:text-4xl font-bold mb-4">{project.title}</h2>

                  {/* 描述 */}
                  <p className="text-gray-700 leading-relaxed mb-6">{project.description}</p>

                  {/* 技术标签 */}
                  <div className="mb-8">
                    <h4 className="font-heading text-sm font-bold text-gray-500 mb-2 uppercase tracking-wider">
                      技术栈 / 工具
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="brutal-tag bg-white text-black border-2"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* 操作按钮 - 根据项目类型显示不同按钮 */}
                  <div className="flex flex-wrap gap-3">
                    {project.category === "webapp" && (
                      <>
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="brutal-btn-primary flex items-center gap-2"
                          >
                            <ExternalLink className="w-4 h-4" />
                            体验应用
                          </a>
                        )}
                        {project.codeUrl && (
                          <a
                            href={project.codeUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="brutal-btn bg-white text-black flex items-center gap-2"
                          >
                            <Code2 className="w-4 h-4" />
                            查看代码
                          </a>
                        )}
                      </>
                    )}

                    {project.category === "miniprogram" && (
                      <div className="w-full">
                        <div className="brutal-card p-4 bg-accent-yellow">
                          <h4 className="font-heading font-bold mb-2">微信扫码体验</h4>
                          <div className="w-32 h-32 bg-white border-3 border-black flex items-center justify-center mx-auto">
                            <span className="text-xs text-gray-500">小程序码</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-2 text-center">
                            打开微信扫描二维码体验小程序
                          </p>
                        </div>
                      </div>
                    )}

                    {project.category === "design" && (
                      <>
                        {project.figmaUrl && (
                          <a
                            href={project.figmaUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="brutal-btn bg-accent-coral text-white flex items-center gap-2"
                          >
                            <Figma className="w-4 h-4" />
                            Figma 中查看
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
