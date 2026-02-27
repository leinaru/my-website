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
    title: "智能任务管理 Web 应用",
    description: "一个功能丰富的任务管理应用，支持拖拽排序、标签分类、数据统计等功能。采用 React + TypeScript + Tailwind CSS 构建，注重用户体验和交互细节。",
    category: "webapp",
    tags: ["React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    thumbnail: "/images/projects/task-app.jpg",
    images: ["/images/projects/task-app-1.jpg", "/images/projects/task-app-2.jpg"],
    demoUrl: "https://task-app.example.com",
    codeUrl: "https://github.com/username/task-app",
  },
  {
    id: "2",
    title: "电商小程序",
    description: "为本地商家开发的微信小程序，包含商品展示、购物车、订单管理、支付集成等功能。",
    category: "miniprogram",
    tags: ["微信小程序", "云开发", "微信支付"],
    thumbnail: "/images/projects/shop-miniprogram.jpg",
    demoUrl: "pages/index/index",
    qrCode: "/images/projects/shop-qr.jpg",
  },
  {
    id: "3",
    title: "音乐流媒体平台 UI 设计",
    description: "为一款音乐流媒体应用设计的完整 UI 套件，包含深色/浅色模式、播放器界面、歌单管理等 50+ 页面。",
    category: "design",
    tags: ["Figma", "UI 设计", "Design System"],
    thumbnail: "/images/projects/music-ui.jpg",
    images: ["/images/projects/music-ui-1.jpg", "/images/projects/music-ui-2.jpg", "/images/projects/music-ui-3.jpg"],
    figmaUrl: "https://figma.com/file/example",
  },
  {
    id: "4",
    title: "数据可视化仪表盘",
    description: "企业级数据可视化平台，支持多数据源接入、实时图表更新、自定义报表生成等功能。",
    category: "webapp",
    tags: ["Next.js", "D3.js", "PostgreSQL", "Redis"],
    thumbnail: "/images/projects/dashboard.jpg",
    demoUrl: "https://dashboard.example.com",
    codeUrl: "https://github.com/username/dashboard",
  },
  {
    id: "5",
    title: "健康管理小程序",
    description: "个人健康管理工具，支持运动记录、饮食追踪、睡眠分析等功能，与健康设备数据同步。",
    category: "miniprogram",
    tags: ["微信小程序", "蓝牙 API", "图表可视化"],
    thumbnail: "/images/projects/health-miniprogram.jpg",
    qrCode: "/images/projects/health-qr.jpg",
  },
  {
    id: "6",
    title: "品牌视觉设计",
    description: "为初创科技公司打造的品牌视觉识别系统，包含 Logo、名片、宣传物料等全套设计方案。",
    category: "design",
    tags: ["品牌设计", "Illustrator", "平面设计"],
    thumbnail: "/images/projects/brand-design.jpg",
    images: ["/images/projects/brand-1.jpg", "/images/projects/brand-2.jpg"],
  },
];

export const categories: { id: ProjectCategory; label: string; color: string }[] = [
  { id: "all", label: "全部", color: "bg-black text-white" },
  { id: "webapp", label: "Web 应用", color: "bg-primary text-white" },
  { id: "miniprogram", label: "小程序", color: "bg-accent-teal text-white" },
  { id: "design", label: "UI/UX 设计", color: "bg-accent-coral text-white" },
];
