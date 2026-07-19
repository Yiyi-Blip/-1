import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

const footerLinks = {
  products: [
    { label: "太空舱系列", href: "/products" },
    { label: "苹果舱民宿", href: "/products" },
    { label: "装配式木屋", href: "/products" },
    { label: "智慧驿站", href: "/products" },
  ],
  solutions: [
    { label: "文旅景区", href: "/solutions" },
    { label: "美丽乡村", href: "/solutions" },
    { label: "城市商业", href: "/solutions" },
    { label: "市政配套", href: "/solutions" },
  ],
  company: [
    { label: "关于我们", href: "/about" },
    { label: "项目案例", href: "/cases" },
    { label: "技术中心", href: "/technology" },
    { label: "企业动态", href: "/news" },
  ],
  support: [
    { label: "联系我们", href: "/contact" },
    { label: "选购指南", href: "/guide" },
    { label: "常见问题", href: "/faq" },
    { label: "站点地图", href: "/sitemap" },
  ],
};

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#1A3C5E" }} className="text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 md:pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-12 gap-6 md:gap-12">
          {/* Company Info */}
          <div className="col-span-2 lg:col-span-4">
            <h3 className="text-lg md:text-2xl font-bold mb-3 md:mb-4">四川乐巢建筑科技有限公司</h3>
            <p className="text-gray-300 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
              专注文旅农旅的装配式建筑全产业链服务商，传承29年行业深耕经验，提供从策划、设计、生产到建设运营的一站式解决方案。
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="shrink-0 mt-0.5" style={{ color: "#6AA84F" }} />
                <span className="text-gray-300 text-sm">
                  四川省成都市大邑县
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="shrink-0" style={{ color: "#6AA84F" }} />
                <span className="text-gray-300 text-sm">18011413270</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="shrink-0" style={{ color: "#6AA84F" }} />
                <span className="text-gray-300 text-sm">contact@lechaojianzhu.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={18} className="shrink-0" style={{ color: "#6AA84F" }} />
                <span className="text-gray-300 text-sm">周一至周六 9:00-18:00</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-sm md:text-lg font-semibold mb-2 md:mb-4">产品中心</h4>
            <ul className="space-y-2">
              {footerLinks.products.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-[#6AA84F] transition-colors text-xs md:text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-sm md:text-lg font-semibold mb-2 md:mb-4">解决方案</h4>
            <ul className="space-y-2">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-[#6AA84F] transition-colors text-xs md:text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-sm md:text-lg font-semibold mb-2 md:mb-4">关于公司</h4>
            <ul className="space-y-2">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-[#6AA84F] transition-colors text-xs md:text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 lg:col-span-2">
            <h4 className="text-sm md:text-lg font-semibold mb-2 md:mb-4">帮助支持</h4>
            <ul className="space-y-2">
              {footerLinks.support.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="text-gray-300 hover:text-[#6AA84F] transition-colors text-xs md:text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-2 md:gap-4">
            <p className="text-gray-400 text-xs md:text-sm text-center md:text-left">
              &copy; 2026 四川乐巢建筑科技有限公司. All Rights Reserved.
            </p>
            <div className="flex items-center gap-4 md:gap-6">
              <Link
                to="/sitemap"
                className="text-gray-400 hover:text-[#6AA84F] transition-colors text-xs md:text-sm"
              >
                站点地图
              </Link>
              <span className="text-gray-600">|</span>
              <span className="text-gray-400 text-xs md:text-sm">
                川ICP备XXXXXXXX号
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
