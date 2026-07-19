import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { getAllNews } from "../data/news";
import type { NewsItem } from "../data/news";
import { Calendar, ArrowRight } from "lucide-react";

function NewsCard({
  item,
  delay,
}: {
  item: NewsItem;
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <Link
        to={`/news/${item.slug}`}
        className="flex flex-col md:flex-row gap-6 p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-all group"
      >
        <div
          className="shrink-0 w-full md:w-32 h-24 md:h-32 rounded-lg flex flex-col items-center justify-center text-white"
          style={{ backgroundColor: "#1A3C5E" }}
        >
          <span className="text-xs opacity-80">{item.date.split("-")[0]}年</span>
          <span className="text-2xl font-bold">{item.date.split("-")[1]}月</span>
          <span className="text-sm">{item.date.split("-")[2]}日</span>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <span
              className="px-2 py-0.5 rounded text-xs font-medium"
              style={{ backgroundColor: "#6AA84F15", color: "#6AA84F" }}
            >
              {item.category}
            </span>
            <span className="text-xs text-[#666666] flex items-center gap-1">
              <Calendar size={12} /> {item.date}
            </span>
          </div>
          <h3 className="text-lg font-bold mb-2 line-clamp-1" style={{ color: "#1A3C5E" }}>
            {item.title}
          </h3>
          <p className="text-sm text-[#666666] line-clamp-2 mb-3">{item.desc}</p>
          <span
            className="inline-flex items-center gap-1 text-sm font-medium group-hover:gap-2 transition-all"
            style={{ color: "#6AA84F" }}
          >
            阅读全文 <ArrowRight size={14} />
          </span>
        </div>
      </Link>
    </div>
  );
}

export default function News() {
  const news = getAllNews();

  return (
    <div>
      <PageHeader
        title="企业动态"
        subtitle="了解四川乐巢最新资讯、行业动态和企业发展"
        breadcrumbs={[{ label: "企业动态" }]}
      />

      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {news.map((item, index) => (
              <NewsCard key={item.slug} item={item} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
