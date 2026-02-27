"use client";

import { motion } from "framer-motion";
import { useState, useRef } from "react";
import { useInView } from "framer-motion";
import { projects, categories, ProjectCategory, Project } from "@/lib/data";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectModal } from "@/components/ProjectModal";

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const openModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <>
      <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-white" ref={ref}>
        <div className="max-w-6xl mx-auto">
          {/* 标题区域 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <span className="brutal-tag bg-accent-coral mb-4 inline-block">项目作品</span>
            <h2 className="section-title mb-6">
              精选<span className="text-primary">作品</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl">
              这里展示了我的 Web 应用、小程序和 UI/UX 设计作品。点击查看详情。
            </p>
          </motion.div>

          {/* 分类筛选 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-3 mb-10"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-5 py-2.5 font-heading font-bold border-3 border-black transition-all duration-200 ${
                  activeCategory === category.id
                    ? `${category.color} shadow-brutal-hover translate-x-0.5 translate-y-0.5`
                    : "bg-white text-black shadow-brutal hover:shadow-brutal-hover hover:translate-x-0.5 hover:translate-y-0.5"
                }`}
              >
                {category.label}
                <span className="ml-2 text-xs opacity-70">
                  (
                  {category.id === "all"
                    ? projects.length
                    : projects.filter((p) => p.category === category.id).length}
                  )
                </span>
              </button>
            ))}
          </motion.div>

          {/* 项目网格 */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => openModal(project)}
                index={index}
              />
            ))}
          </motion.div>

          {/* 空状态 */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-500 font-heading text-lg">
                该分类下暂无项目
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* 项目详情弹窗 */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={closeModal}
      />
    </>
  );
}
