import { useParams, Link, Navigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { getCaseBySlug } from "../data/cases";
import { ArrowRight, MapPin, Calendar, Building2, Check } from "lucide-react";

export default function CaseDetail() {
  const { slug } = useParams();
  const caseItem = getCaseBySlug(slug || "");
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();

  // 如果案例不存在，重定向到案例列表页
  if (!caseItem) {
    return <Navigate to="/cases" replace />;
  }

  return (
    <div>
      <PageHeader
        title={caseItem.title}
        subtitle={`${caseItem.location} \u00b7 ${caseItem.scale}装配式房屋打造景区新名片`}
        breadcrumbs={[
          { label: "项目案例", href: "/cases" },
          { label: caseItem.title },
        ]}
      />

      {/* Case Overview */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={heroRef}
            className="rounded-2xl overflow-hidden shadow-2xl mb-12"
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <img
              src={caseItem.image}
              alt={caseItem.title}
              className="w-full h-[400px] md:h-[500px] object-cover"
            />
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {[
              { label: "项目地点", value: caseItem.location, icon: MapPin },
              { label: "建设规模", value: caseItem.scale, icon: Building2 },
              { label: "竣工年份", value: caseItem.year, icon: Calendar },
              { label: "应用产品", value: caseItem.products.join(", "), icon: Building2 },
            ].map((info) => (
              <div
                key={info.label}
                className="p-5 rounded-xl text-center"
                style={{ backgroundColor: "#F8F9FA" }}
              >
                <info.icon size={20} className="mx-auto mb-2" style={{ color: "#6AA84F" }} />
                <div className="text-xs text-[#666666]">{info.label}</div>
                <div className="font-semibold mt-1" style={{ color: "#1A3C5E" }}>
                  {info.value}
                </div>
              </div>
            ))}
          </div>
        </div>
                                  {caseItem.video && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
                <h3 className="text-xl font-bold mb-4 text-\[#1A3C5E\]">项目实拍视频</h3>
                <video
                  src={caseItem.video}
                  controls
                  className="w-full rounded-xl shadow-2xl"
                />
              </div>
            )}
      </section>

      {/* Challenge & Solution */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <div className="border-left-accent mb-6">
                <h2 className="text-2xl font-bold" style={{ color: "#1A3C5E" }}>
                  项目背景与挑战
                </h2>
              </div>
              <p className="text-[#666666] leading-relaxed">{caseItem.challenge}</p>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <div className="border-left-accent mb-6">
                <h2 className="text-2xl font-bold" style={{ color: "#6AA84F" }}>
                  解决方案
                </h2>
              </div>
              <p className="text-[#666666] leading-relaxed">{caseItem.solution}</p>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Result */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ backgroundColor: "#6AA84F15" }}
              >
                <Check size={32} style={{ color: "#6AA84F" }} />
              </div>
              <h2 className="text-3xl font-bold mb-6" style={{ color: "#1A3C5E" }}>
                项目成果
              </h2>
              <p className="text-lg text-[#666666] leading-relaxed">{caseItem.result}</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle title="项目展示" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {caseItem.images.map((img, index) => (
              <GalleryImage key={index} src={img} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Related Cases CTA */}
      <section style={{ backgroundColor: "#1A3C5E" }} className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
            想了解更多项目案例？
          </h2>
          <p className="text-gray-300 mb-8">
            查看我们的完整案例库，获取更多项目灵感
          </p>
          <Link
            to="/cases"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold transition-all duration-300 bg-white hover:-translate-y-0.5"
            style={{ color: "#1A3C5E" }}
          >
            查看全部案例
            <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function GalleryImage({ src, delay }: { src: string; delay: number }) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="rounded-xl overflow-hidden shadow-lg img-hover"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "scale(1)" : "scale(0.95)",
        transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <img src={src} alt="" className="w-full h-64 object-cover" loading="lazy" />
    </div>
  );
}
