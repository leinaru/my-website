export type ProjectCategory = "all" | "webapp" | "miniprogram" | "design";

export interface Project {
  id: string;
  title: string;
  description: string;
  category: Exclude<ProjectCategory, "all">;
  tags: string[];
  thumbnail: string;
  images?: string[];
  demoUrl?: string;
  codeUrl?: string;
  qrCode?: string;
  figmaUrl?: string;
}

export const projects: Project[] = [
  {
    id: "1",
    title: "ENTP 荣格八维成长助手",
    description: "面向 ENTP 人格类型的个人成长与认知系统可视化 Web 应用。基于荣格八维功能（Ne/Ti/Fe/Si 及阴影功能），通过测评问卷、雷达图仪表盘、对话实验室和档案库，帮助用户觉察认知模式并引导形成更稳固的认知系统。",
    category: "webapp",
    tags: ["Next.js 14", "React 18", "Tailwind CSS", "Radix UI", "Framer Motion", "Recharts"],
    thumbnail: "/images/projects/entp-1-onboarding.png",
    images: [
      "/images/projects/entp-1-onboarding.png",
      "/images/projects/entp-2-dashboard.png",
      "/images/projects/entp-3-report.png",
      "/images/projects/entp-4-archive.png",
      "/images/projects/entp-5-chat.png",
      "/images/projects/entp-6-chat-detail.png",
    ],
    demoUrl: "https://entp-growth-app-1r71.vercel.app",
  },
];

export const categories: { id: ProjectCategory; label: string; color: string }[] = [
  { id: "all", label: "全部", color: "bg-black text-white" },
  { id: "webapp", label: "Web 应用", color: "bg-primary text-white" },
  { id: "miniprogram", label: "小程序", color: "bg-accent-teal text-white" },
  { id: "design", label: "UI/UX 设计", color: "bg-accent-coral text-white" },
];
