import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs: BreadcrumbItem[];
  backgroundImage?: string;
}

export default function PageHeader({ title, subtitle, breadcrumbs, backgroundImage }: PageHeaderProps) {
  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden"
      style={{ backgroundColor: "#1A3C5E" }}
    >
      {backgroundImage && (
        <div className="absolute inset-0">
          <img
            src={backgroundImage}
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A3C5E]/80 to-[#1A3C5E]" />
        </div>
      )}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumbs */}
        <nav className="flex flex-wrap items-center gap-2 text-xs sm:text-sm mb-4 md:mb-6 text-gray-300">
          <Link to="/" className="flex items-center gap-1 hover:text-[#6AA84F] transition-colors">
            <Home size={14} />
            首页
          </Link>
          {breadcrumbs.map((item, index) => (
            <div key={index} className="flex items-center gap-2">
              <ChevronRight size={14} className="text-gray-500" />
              {item.href ? (
                <Link to={item.href} className="hover:text-[#6AA84F] transition-colors">
                  {item.label}
                </Link>
              ) : (
                <span className="text-[#6AA84F]">{item.label}</span>
              )}
            </div>
          ))}
        </nav>

        <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold text-white mb-3 md:mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm sm:text-base md:text-xl text-gray-300 max-w-3xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
