import { useParams, Link, Navigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { getNewsBySlug } from "../data/news";
import { Calendar, Tag, ArrowLeft, ArrowRight } from "lucide-react";

export default function NewsDetail() {
  const { slug } = useParams();
  const newsItem = getNewsBySlug(slug || "");
  const { ref: contentRef, isVisible } = useScrollAnimation();

  if (!newsItem) {
    return <Navigate to="/news" replace />;
  }

  // Split content into paragraphs
  const paragraphs = newsItem.content.split("\n\n").filter((p) => p.trim());

  return (
    <div>
      <PageHeader
        title={newsItem.title}
        subtitle={`${newsItem.category} · ${newsItem.date}`}
        breadcrumbs={[
          { label: "企业动态", href: "/news" },
          { label: newsItem.title },
        ]}
      />

      {/* Article Content */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={contentRef}
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            {/* Meta info */}
            <div className="flex flex-wrap items-center gap-4 mb-8 pb-6 border-b" style={{ borderColor: "#E5E7EB" }}>
              <span
                className="px-3 py-1 rounded-full text-sm font-medium"
                style={{ backgroundColor: "#6AA84F15", color: "#6AA84F" }}
              >
                <Tag size={12} className="inline mr-1" />
                {newsItem.category}
              </span>
              <span className="text-sm text-[#666666] flex items-center gap-1">
                <Calendar size={14} /> {newsItem.date}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold mb-8 leading-relaxed" style={{ color: "#1A3C5E" }}>
              {newsItem.title}
            </h1>

            {/* Content */}
            <div className="prose max-w-none">
              {paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[#333] leading-relaxed mb-4 text-base md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Back button */}
            <div className="mt-12 pt-6 border-t flex items-center justify-between" style={{ borderColor: "#E5E7EB" }}>
              <Link
                to="/news"
                className="inline-flex items-center gap-2 text-sm font-medium transition-colors"
                style={{ color: "#1A3C5E" }}
              >
                <ArrowLeft size={16} />
                返回企业动态列表
              </Link>
              <Link
                to="/contact"
                className="btn-primary text-sm px-5 py-2.5"
              >
                咨询相关项目
                <ArrowRight size={14} className="ml-1" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
