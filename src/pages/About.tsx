import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import {
  Target,
  Clock,
  Award,
  HeartHandshake,
  Zap,
  Globe,
} from "lucide-react";

const timeline = [
  {
    "year": "1997",
    "title": "踏入行业",
    "desc": "明波实业正式成立，整个装配式建筑业务的“创始起点”，只做建材生产与基础装修"
  },
  {
    "year": "2008",
    "title": "业务拓展",
    "desc": "设立四川奥菲克斯建设工程有限公司，深耕装配式建筑工程领域，拓展文旅地产业务，启动西南地区钢结构装配式建筑本土化实践。"
  },
  {
    "year": "2015",
    "title": "技术突破",
    "desc": "自主研发初代太空舱装配式产品，斩获多项技术专利，构筑核心技术优势，完成主力产品技术定型。"
  },
  {
    "year": "2019",
    "title": "产业园建成",
    "desc": "建成中国西部农旅装配式房屋产业园，四川乐巢建筑科技作为生产主体落地，西部农旅作为销售运营主体成立，搭建研发、生产、施工、销售运营一体化全产业链体系。"
  },
  {
    "year": "2023",
    "title": "品牌升级",
    "desc": "品牌体系全面升级，以四川乐巢建筑科技为核心品牌面向全国市场，依托产业园成熟产能，规模化推进全国市场业务。"
  },
  {
    "year": "2025",
    "title": "行业标杆",
    "desc": "项目覆盖全国多地，服务客户超500家，落地项目100余个，整合全产业链上下游资源，成长为文旅农旅装配式建筑领域标杆企业。"
  }
]


const advantages = [
  {
    icon: Clock,
    title: "29年专注",
    desc: "近三十年的行业深耕，积累了丰富的项目经验和深厚的行业资源。",
  },
  {
    icon: Target,
    title: "全产业链配套",
    desc: "覆盖策划、设计、生产、建设、运营的全产业链服务体系。",
  },
  {
    icon: HeartHandshake,
    title: "一站式服务",
    desc: "从项目构想到成功运营，全程陪伴式服务，让客户省心省力。",
  },
  {
    icon: Globe,
    title: "文旅深耕",
    desc: "专注文旅农旅场景，深度理解行业需求，提供精准解决方案。",
  },
  {
    icon: Zap,
    title: "快速交付",
    desc: "工厂预制+现场组装模式，建设周期缩短50%以上。",
  },
  {
    icon: Award,
    title: "品质保障",
    desc: "严格的质量管控体系，完善的售后服务，让客户无后顾之忧。",
  },
];

export default function About() {
  return (
    <div>
      <PageHeader
        title="关于四川乐巢建筑科技有限公司"
        subtitle="提供全球智能装配式建筑全产业链解决方案的服务商"
        breadcrumbs={[{ label: "关于我们" }]}
      />

      {/* Company Intro */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="/images/hero-banner.jpg"
                  alt="四川乐巢建筑科技有限公司"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <div className="border-left-accent mb-6">
                <h2 className="text-3xl font-bold" style={{ color: "#1A3C5E" }}>
                  企业简介
                </h2>
              </div>
              <div className="space-y-4 text-[#666666] leading-relaxed">
                <p>
                  <strong style={{ color: "#1A3C5E" }}>四川乐巢建筑科技有限公司</strong>品牌溯源 1997 年明波实业，2008 年成立奥菲克斯深耕装配式工程；2019 年打造中国西部农旅装配式房屋产业园，拆分乐巢（生产智造）、奥菲克斯（工程建设）、西部农旅（销售策划运营）三大主体，构建分工明确的全产业链体系。我们以新质生产力驱动产业升级，通过绿色化、智能化的全链条解决方案，为城市更新、乡村振兴、特色街区、景区升级改造及品质旅居打造等领域注入创新动能，赋能美好未来。
                </p>
                <p>
                  公司产品涵盖太空舱、苹果舱、木屋、集装箱、智慧驿站等多元化装配式房屋产品，广泛应用于文旅景区、美丽乡村、城市商业、市政配套等领域。
                </p>
                <p>
                  截至目前，公司业务辐射全国，服务客户超过500家，完成项目100+个。公司整合20+合作设计单位、1000+产业链材料合作伙伴、100+战略施工单位、50+配套设施单位，为客户提供一站式全场景解决方案。
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="发展历程"
            subtitle="从行业新秀到标杆企业，见证29年成长之路"
          />
          <div className="relative">
            <div
              className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2"
              style={{ backgroundColor: "#C0CCDA" }}
            />
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <TimelineItem key={item.year} item={item} index={index} isLeft={index % 2 === 0} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="企业优势"
            subtitle="六大核心优势，铸就行业标杆地位"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advantages.map((adv, index) => (
              <AdvantageCard key={adv.title} advantage={adv} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding gradient-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="资质荣誉"
            subtitle="权威认证，实力见证"
            light
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "ISO9001质量管理体系认证",
              "装配式建筑行业甲级资质",
              "国家高新技术企业",
              "20+项技术专利",
            ].map((cert) => (
              <div
                key={cert}
                className="p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10 text-center"
              >
                <Award size={32} className="mx-auto mb-3" style={{ color: "#6AA84F" }} />
                <p className="text-white text-sm">{cert}</p>
              </div>
            ))}
          </div>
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

function TimelineItem({
  item,
  index,
  isLeft,
}: {
  item: (typeof timeline)[0];
  index: number;
  isLeft: boolean;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`relative flex flex-col md:flex-row items-center gap-8 ${
        isLeft ? "md:flex-row" : "md:flex-row-reverse"
      }`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 100}ms`,
      }}
    >
      <div className={`flex-1 ${isLeft ? "md:text-right" : "md:text-left"}`}>
        <div className={`inline-block bg-white rounded-xl p-5 shadow-lg max-w-md ${isLeft ? "md:ml-auto" : ""}`}>
          <div
            className="text-2xl font-bold mb-1"
            style={{ color: "#6AA84F" }}
          >
            {item.year}
          </div>
          <h3 className="text-lg font-bold mb-2" style={{ color: "#1A3C5E" }}>
            {item.title}
          </h3>
          <p className="text-sm text-[#666666]">{item.desc}</p>
        </div>
      </div>
      <div
        className="hidden md:flex shrink-0 w-10 h-10 rounded-full items-center justify-center text-white font-bold z-10"
        style={{ backgroundColor: "#1A3C5E" }}
      >
        {index + 1}
      </div>
      <div className="flex-1" />
    </div>
  );
}

function AdvantageCard({
  advantage,
  delay,
}: {
  advantage: (typeof advantages)[0];
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="p-6 rounded-xl border hover:shadow-lg transition-all"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
        borderColor: "#E5E7EB",
      }}
    >
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
        style={{ backgroundColor: "#6AA84F15" }}
      >
        <advantage.icon size={24} style={{ color: "#6AA84F" }} />
      </div>
      <h3 className="font-bold mb-2" style={{ color: "#1A3C5E" }}>
        {advantage.title}
      </h3>
      <p className="text-sm text-[#666666]">{advantage.desc}</p>
    </div>
  );
}
