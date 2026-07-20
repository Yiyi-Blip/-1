import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { getCasesByCategory, getAllCategories } from "../data/cases";
import allCases from "../data/cases";
import type { CaseDetailData } from "../data/cases";
import { ArrowRight, MapPin, Filter } from "lucide-react";

export default function Cases() {
  const [activeCategory, setActiveCategory] = useState("全部");
  const categories = getAllCategories();
  const filteredCases = getCasesByCategory(activeCategory);

  return (
    <div>
      <PageHeader
        title="智造落地，赋能美好人居"
        subtitle="跨越国界，从图纸到实景，我们以“设计-制造-建设-运营”全链条闭环，让绿色智能的装配式建筑在每一个场景中完美落地，用真实的国内外标杆案例，诠释中国“智造”力量。"
        breadcrumbs={[{ label: "项目案例" }]}
      />

      {/* Filter */}
      <section className="py-6 md:py-8 bg-white border-b" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 flex-wrap">
            <Filter size={18} style={{ color: "#1A3C5E" }} />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? "text-white"
                    : "hover:bg-[#1A3C5E]/5"
                }`}
                style={
                  activeCategory === cat
                    ? { backgroundColor: "#1A3C5E" }
                    : { color: "#1A3C5E" }
                }
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Cases Grid */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCases.map((caseItem, index) => (
              <CaseCardLink key={caseItem.title} caseItem={caseItem} delay={index * 100} />
            ))}
          </div>
          {filteredCases.length === 0 && (
            <div className="text-center py-20 text-[#666666]">
              该分类下暂无案例
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function CaseCardLink({ caseItem, delay }: { caseItem: CaseDetailData; delay: number }) {
  const { ref, isVisible } = useScrollAnimation();
  const slug = Object.entries(allCases).find(
    ([_, v]) => v.title === caseItem.title
  )?.[0] || "";

  return (
    <div
      ref={ref}
      className="bg-white rounded-xl shadow-lg overflow-hidden card-hover group"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <Link to={`/cases/${slug}`} className="block">
        <div className="img-zoom h-56 relative">
          <img src={caseItem.image} alt={caseItem.title} className="w-full h-full object-cover" loading="lazy" />
          <div className="absolute top-4 left-4">
            <span
              className="px-3 py-1 rounded-full text-xs font-medium text-white"
              style={{ backgroundColor: "#6AA84F" }}
            >
              {caseItem.category}
            </span>
          </div>
        </div>
        <div className="p-6">
          <h3 className="text-xl font-bold mb-2" style={{ color: "#1A3C5E" }}>
            {caseItem.title}
          </h3>
          <div className="flex items-center gap-4 text-sm text-[#666666] mb-3">
            <span className="flex items-center gap-1">
              <MapPin size={14} /> {caseItem.location}
            </span>
            <span>{caseItem.scale}</span>
          </div>
          <p className="text-[#666666] text-sm mb-4 line-clamp-2">
            {caseItem.challenge.slice(0, 80)}...
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {caseItem.products.slice(0, 3).map((p) => (
              <span
                key={p}
                className="px-2 py-0.5 rounded text-xs"
                style={{ backgroundColor: "#1A3C5E10", color: "#1A3C5E" }}
              >
                {p}
              </span>
            ))}
          </div>
          <span
            className="inline-flex items-center gap-1 text-sm font-medium"
            style={{ color: "#6AA84F" }}
          >
            查看详情 <ArrowRight size={14} />
          </span>
        </div>
      </Link>
    </div>
  );
}
