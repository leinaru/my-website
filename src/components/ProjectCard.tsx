"use client";

import { motion } from "framer-motion";
import { ExternalLink, Figma, Smartphone, Eye } from "lucide-react";
import { Project } from "@/lib/data";

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  index: number;
}

const categoryConfig = {
  webapp: {
    icon: ExternalLink,
    label: "Web 应用",
    color: "bg-primary",
  },
  miniprogram: {
    icon: Smartphone,
    label: "小程序",
    color: "bg-accent-teal",
  },
  design: {
    icon: Figma,
    label: "UI/UX 设计",
    color: "bg-accent-coral",
  },
};

export function ProjectCard({ project, onClick, index }: ProjectCardProps) {
  const config = categoryConfig[project.category];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      layout
      onClick={onClick}
      className="group cursor-pointer"
    >
      <div className="brutal-card overflow-hidden bg-white">
        {/* 缩略图区域 */}
        <div className="relative aspect-[4/3] bg-gray-100 overflow-hidden">
          {/* 占位符 - 实际使用时替换为真实图片 */}
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
            <div className="text-center">
              <div className={`w-16 h-16 ${config.color} border-3 border-black flex items-center justify-center mx-auto mb-2`}>
                <Icon className="w-8 h-8 text-white" />
              </div>
              <span className="text-sm text-gray-500 font-medium">{project.title}</span>
            </div>
          </div>

          {/* 悬停遮罩 */}
          <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <span className="brutal-btn bg-white text-black flex items-center gap-2">
              <Eye className="w-5 h-5" />
              查看详情
            </span>
          </div>

          {/* 分类标签 */}
          <div className="absolute top-3 left-3">
            <span className={`inline-flex items-center gap-1 px-3 py-1 text-xs font-bold border-2 border-black ${config.color} text-white`}>
              <Icon className="w-3 h-3" />
              {config.label}
            </span>
          </div>
        </div>

        {/* 内容区域 */}
        <div className="p-5">
          <h3 className="font-heading text-xl font-bold mb-2 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-gray-600 text-sm line-clamp-2 mb-4">
            {project.description}
          </p>

          {/* 技术标签 */}
          <div className="flex flex-wrap gap-2">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 bg-gray-100 border border-black font-medium"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="text-xs px-2 py-1 bg-gray-100 border border-black font-medium">
                +{project.tags.length - 3}
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
