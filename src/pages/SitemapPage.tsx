import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import {
  Home,
  Package,
  Lightbulb,
  FolderOpen,
  Cpu,
  Building2,
  Newspaper,
  Phone,
  BookOpen,
  HelpCircle,
  Map,
} from "lucide-react";

const sitemapSections = [
  {
    title: "首页",
    icon: Home,
    href: "/",
    description: "四川乐巢建筑科技有限公司官网首页",
  },
  {
    title: "产品中心",
    icon: Package,
    href: "/products",
    description: "全系列装配式房屋产品",
    children: [
      { label: "双层太空舱ERA-85", href: "/products/era-85" },
      { label: "苹果舱民宿", href: "/products" },
      { label: "装配式木屋", href: "/products" },
      { label: "单层太空舱", href: "/products" },
      { label: "船屋/水上民宿", href: "/products" },
      { label: "集装箱建筑", href: "/products" },
      { label: "蛋屋/星空房", href: "/products" },
      { label: "野奢帐篷", href: "/products" },
      { label: "智慧驿站", href: "/products" },
    ],
  },
  {
    title: "解决方案",
    icon: Lightbulb,
    href: "/solutions",
    description: "一站式全场景解决方案",
    children: [
      { label: "文旅景区", href: "/solutions" },
      { label: "美丽乡村", href: "/solutions" },
      { label: "城市商业", href: "/solutions" },
      { label: "市政配套", href: "/solutions" },
    ],
  },
  {
    title: "项目案例",
    icon: FolderOpen,
    href: "/cases",
    description: "全国及海外项目案例",
    children: [
      { label: "山西鹳雀楼景区民宿", href: "/cases/shanxi-que-building" },
      { label: "新疆昭苏高山度假区", href: "/cases" },
      { label: "成都麓湖水上民宿", href: "/cases" },
      { label: "四川乡村振兴项目", href: "/cases" },
    ],
  },
  {
    title: "技术中心",
    icon: Cpu,
    href: "/technology",
    description: "技术研发与创新",
    children: [
      { label: "核心技术优势", href: "/technology" },
      { label: "技术文章与报告", href: "/technology" },
      { label: "下载中心", href: "/technology" },
    ],
  },
  {
    title: "关于我们",
    icon: Building2,
    href: "/about",
    description: "公司简介与发展历程",
    children: [
      { label: "企业简介", href: "/about" },
      { label: "发展历程", href: "/about" },
      { label: "企业优势", href: "/about" },
      { label: "资质荣誉", href: "/about" },
    ],
  },
  {
    title: "企业动态",
    icon: Newspaper,
    href: "/news",
    description: "最新资讯与行业动态",
  },
  {
    title: "联系我们",
    icon: Phone,
    href: "/contact",
    description: "联系方式与在线咨询",
  },
  {
    title: "选购指南",
    icon: BookOpen,
    href: "/guide",
    description: "装配式房屋选购指南",
  },
  {
    title: "常见问题",
    icon: HelpCircle,
    href: "/faq",
    description: "FAQ常见问题解答",
  },
  {
    title: "站点地图",
    icon: Map,
    href: "/sitemap",
    description: "全站导航页面",
  },
];

function SitemapSection({
  section,
  index,
}: {
  section: (typeof sitemapSections)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="bg-white rounded-xl shadow-md overflow-hidden"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${index * 80}ms`,
      }}
    >
      <div className="p-6 border-b" style={{ borderColor: "#E5E7EB" }}>
        <Link to={section.href} className="flex items-center gap-3 group">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center transition-colors"
            style={{ backgroundColor: "#1A3C5E" }}
          >
            <section.icon size={20} className="text-white" />
          </div>
          <div>
            <h3
              className="font-bold text-lg group-hover:text-[#6AA84F] transition-colors"
              style={{ color: "#1A3C5E" }}
            >
              {section.title}
            </h3>
            {section.description && (
              <p className="text-sm text-[#666666]">{section.description}</p>
            )}
          </div>
        </Link>
      </div>
      {section.children && section.children.length > 0 && (
        <div className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {section.children.map((child) => (
              <Link
                key={child.label}
                to={child.href}
                className="px-4 py-2.5 rounded-lg text-sm transition-colors hover:bg-[#F8F9FA]"
                style={{ color: "#333" }}
              >
                {child.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function SitemapPage() {
  return (
    <div>
      <PageHeader
        title="站点地图"
        subtitle="快速导航至网站的各个页面"
        breadcrumbs={[{ label: "站点地图" }]}
      />

      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sitemapSections.map((section, index) => (
              <SitemapSection key={section.title} section={section} index={index} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
