import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { Check, ArrowRight } from "lucide-react";

const sections = [
  {
    title: "为什么选择装配式建筑？",
    content: [
      "建设速度快：工厂预制+现场组装，工期缩短50%以上",
      "质量可控：标准化生产流程，质量稳定可靠",
      "环保节能：减少现场施工垃圾80%，降低能耗40%",
      "灵活移动：可根据需要拆卸 relocation，适应性强",
      "造型多样：可实现各种创意设计，打造差异化产品",
    ],
  },
  {
    title: "误区澄清：装配式建筑不等于“廉价”",
    content: [
      "装配式建筑的核心优势在于效率和质量，而非低价",
      "高品质的材料和工艺决定了产品的使用寿命和体验",
      "太空舱等高端产品的造价可能高于传统建筑，但回报周期更短",
      "选择产品时应综合考虑品质、服务、口碑，而非单纯比较价格",
    ],
  },
  {
    title: "核心考察指标",
    content: [
      "产品材质：钢结构壁厚、外饰面材料、保温材料等级",
      "结构安全：抗风等级、抗震等级、结构设计规范",
      "智能化程度：控制系统功能、设备品牌、操作便捷性",
      "定制化能力：外观设计、户型调整、功能配置的灵活度",
    ],
  },
  {
    title: "避坑建议：如何考察源头工厂",
    content: [
      "实地考察工厂规模和生产能力，避免中间商",
      "查看营业执照、资质证书、专利证书等资质文件",
      "了解工厂的产能、交货周期、售后服务体系",
      "查看已完成的实际案例，最好能实地参观",
      "对比多家供应商，综合评估性价比",
    ],
  },
];

const comparison = [
  { feature: "建设周期", traditional: "6-12个月", lechao: "1-3个月", winner: "lechao" },
  { feature: "现场施工垃圾", traditional: "大量", lechao: "减少80%", winner: "lechao" },
  { feature: "设计灵活性", traditional: "受限于现场条件", lechao: "工厂定制，灵活度高", winner: "lechao" },
  { feature: "质量一致性", traditional: "受工人技术水平影响", lechao: "标准化生产，质量稳定", winner: "lechao" },
  { feature: "环保性能", traditional: "一般", lechao: "绿色节能，可回收利用", winner: "lechao" },
  { feature: "搬迁可能性", traditional: "不可搬迁", lechao: "可拆卸 relocation", winner: "lechao" },
];

export default function Guide() {
  return (
    <div>
      <PageHeader
        title="如何为您的景区选择合适的装配式民宿？——2026年文旅项目选购指南"
        subtitle="从专业角度解析装配式房屋选购要点，助您做出明智决策"
        breadcrumbs={[{ label: "选购指南" }]}
      />

      {/* Intro */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <p className="text-lg text-[#666666] leading-relaxed">
              随着文旅产业的蓬勃发展，越来越多的景区和农旅项目开始引入装配式房屋作为特色住宿配套。然而，面对市场上众多的产品和供应商，如何做出正确的选择成为许多投资者的关注焦点。本指南将从专业角度为您提供系统的选购建议。
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Guide Sections */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {sections.map((section, index) => (
              <GuideSection key={section.title} section={section} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="section-padding bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="四川乐巢产品 vs 传统建房方案"
            subtitle="全面客观对比，助您了解装配式建筑的价值"
          />
          <div className="rounded-xl overflow-hidden border shadow-lg" style={{ borderColor: "#E5E7EB" }}>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ backgroundColor: "#1A3C5E" }}>
                    <th className="px-6 py-4 text-left text-white font-semibold">对比维度</th>
                    <th className="px-6 py-4 text-left text-white font-semibold">传统建筑</th>
                    <th className="px-6 py-4 text-left text-white font-semibold">四川乐巢装配式</th>
                    <th className="px-6 py-4 text-center text-white font-semibold">优势方</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "#E5E7EB" }}>
                  {comparison.map((row, i) => (
                    <tr key={row.feature} style={{ backgroundColor: i % 2 === 0 ? "white" : "#F8F9FA" }}>
                      <td className="px-6 py-4 font-medium" style={{ color: "#1A3C5E" }}>
                        {row.feature}
                      </td>
                      <td className="px-6 py-4 text-[#666666]">{row.traditional}</td>
                      <td className="px-6 py-4 font-medium" style={{ color: "#6AA84F" }}>
                        {row.lechao}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span
                          className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium text-white"
                          style={{ backgroundColor: "#6AA84F" }}
                        >
                          装配式
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: "#6AA84F" }} className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            准备好开始您的项目了吗？
          </h2>
          <p className="text-white/90 mb-8">
            联系我们的专业团队，获取一对一项目咨询服务
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold transition-all duration-300 bg-white hover:-translate-y-0.5 hover:shadow-lg"
            style={{ color: "#1A3C5E" }}
          >
            立即咨询
            <ArrowRight size={18} className="ml-2" />
          </Link>
        </div>
      </section>
    </div>
  );
}

function GuideSection({
  section,
  index,
}: {
  section: (typeof sections)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="bg-white rounded-2xl shadow-lg p-8"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 100}ms`,
      }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
          style={{ backgroundColor: "#1A3C5E" }}
        >
          {index + 1}
        </div>
        <h3 className="text-xl font-bold" style={{ color: "#1A3C5E" }}>
          {section.title}
        </h3>
      </div>
      <ul className="space-y-3">
        {section.content.map((item, i) => (
          <li key={i} className="flex items-start gap-3">
            <Check size={18} className="shrink-0 mt-0.5" style={{ color: "#6AA84F" }} />
            <span className="text-[#333]">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function AnimatedSection({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
    >
      {children}
    </div>
  );
}
