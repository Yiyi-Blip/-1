import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "首页", href: "/" },
  { label: "产品中心", href: "/products" },
  { label: "解决方案", href: "/solutions" },
  { label: "项目案例", href: "/cases" },
  { label: "技术中心", href: "/technology" },
  { label: "关于我们", href: "/about" },
  { label: "企业动态", href: "/news" },
  { label: "联系我们", href: "/contact" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-xl shadow-[0_2px_20px_rgba(0,0,0,0.08)]"
          : "bg-white/80 backdrop-blur-md"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <span
              className="text-xl md:text-2xl font-bold tracking-tight"
              style={{ color: "#1A3C5E" }}
            >
              乐巢建筑科技
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={`px-3 py-2 rounded-lg text-[15px] font-medium transition-all duration-200 ${
                  location.pathname === item.href
                    ? "text-white"
                    : "hover:bg-[#1A3C5E]/5"
                }`}
                style={
                  location.pathname === item.href
                    ? { backgroundColor: "#1A3C5E" }
                    : { color: "#1A3C5E" }
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:block">
            <Link
              to="/contact"
              className="btn-primary text-sm px-4 py-2 rounded-lg"
            >
              获取报价
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-[#1A3C5E]/5 transition-colors"
            style={{ color: "#1A3C5E" }}
            aria-label="菜单"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-[72px] z-40 transition-all duration-300 ${
          isMobileMenuOpen
            ? "opacity-100 translate-x-0"
            : "opacity-0 translate-x-full pointer-events-none"
        }`}
        style={{ backgroundColor: "#1A3C5E" }}
      >
        <nav className="flex flex-col p-6 gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`px-4 py-3 rounded-lg text-base font-medium transition-all ${
                location.pathname === item.href
                  ? "bg-white/20 text-white"
                  : "text-white hover:bg-white/10"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            className="text-center mt-4 text-base py-3 px-4 rounded-lg font-semibold text-white transition-all"
            style={{ backgroundColor: "#6AA84F" }}
          >
            获取报价
          </Link>
        </nav>
      </div>
    </header>
  );
}
