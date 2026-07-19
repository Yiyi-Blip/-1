import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import {
  ArrowRight,
  TrendingUp,
  Layers,
  Building2,
  HardHat,
  Handshake,
  Check,
  Mountain,
  Home,
  Store,
  Landmark,
} from "lucide-react";

const steps = [
  {
    icon: TrendingUp,
    step: "01",
    title: "策划",
    subtitle: "Investment Planning",
    desc: "深入市场调研，精准项目定位，科学投资分析。我们帮助客户分析目标客群、竞争格局和盈利模型，制定最优投资策略。",
    details: ["市场调研与可行性分析", "项目定位与业态规划", "投资回报测算", "运营策略建议"],
  },
  {
    icon: Layers,
    step: "02",
    title: "设计",
    subtitle: "Design",
    desc: "整合全球设计资源，将创意与功能完美融合。从外观造型到室内布局，从景观规划到灯光氛围，打造差异化产品。",
    details: ["概念方案设计", "效果图与VR体验", "施工图深化", "景观与灯光设计"],
  },
  {
    icon: Building2,
    step: "03",
    title: "生产",
    subtitle: "Production",
    desc: "1000+产业链合作伙伴，标准化工厂预制。严格质量管控体系，确保每一个组件都精益求精。",
    details: ["工厂预制生产", "严格质量管控", "模块化组装", "出厂前调试测试"],
  },
  {
    icon: HardHat,
    step: "04",
    title: "建设",
    subtitle: "Construction",
    desc: "100+战略施工单位，专业安装团队。现场快速组装，缩短工期50%以上，减少施工对环境的影响。",
    details: ["基础施工", "模块吊装安装", "设备调试", "竣工验收"],
  },
  {
    icon: Handshake,
    step: "05",
    title: "运营",
    subtitle: "Operation",
    desc: "提供全方位运营支持，从人员培训到营销推广，从日常维护到持续优化，确保项目长期稳定盈利。",
    details: ["运营团队培训", "营销推广支持", "设备维护保养", "持续优化升级"],
  },
];

const scenarios = [
  {
    icon: Mountain,
    title: "文旅景区",
    desc: "为景区提供太空舱民宿、苹果舱、木屋等特色住宿产品，打造网红打卡地，提升景区吸引力和盈利能力。",
    products: ["太空舱系列", "苹果舱", "星空房", "蛋屋"],
    color: "#1A3C5E",
  },
  {
    icon: Home,
    title: "美丽乡村",
    desc: "助力乡村振兴战略，提供装配式民宿、田园小屋等产品，打造乡村旅游新亮点，带动地方经济发展。",
    products: ["苹果舱", "装配式木屋", "野奢帐篷", "蛋屋"],
    color: "#6AA84F",
  },
  {
    icon: Store,
    title: "城市商业",
    desc: "集装箱商业街、创意市集、快闪店等商业空间解决方案，快速搭建、灵活组合、成本可控。",
    products: ["集装箱建筑", "模块化商铺", "创意市集"],
    color: "#1A3C5E",
  },
  {
    icon: Landmark,
    title: "市政配套",
    desc: "智慧驿站、景观小品、公共卫生间等市政配套设施，提升城市形象，改善公共服务体验。",
    products: ["智慧驿站", "景观配套", "公共设施"],
    color: "#6AA84F",
  },
];

const advantages = [
  "29年行业深耕，积累了丰富的项目经验和行业资源",
  "全产业链配套，从策划到运营一站式服务",
  "1000+产业链合作伙伴，确保产品质量和交付周期",
  "源头厂家直供，价格透明，成本可控",
  "专业设计团队，提供个性化定制方案",
  "完善的售后服务体系，7x24小时响应",
];

export default function Solutions() {
  return (
    <div>
      <PageHeader
        title="构建投资、策划、设计、生产、建设、运营五位一体的全过程系统化解决方案"
        subtitle="基于全新的产品组合，助力项目快捷、高效地创造“特色+体验+吸引力”动态消费圈"
        breadcrumbs={[{ label: "解决方案" }]}
      />

      {/* Core Value */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="max-w-3xl mx-auto text-center">
            <div className="border-left-accent mx-auto mb-6" style={{ maxWidth: "fit-content" }}>
              <h2 className="text-2xl md:text-3xl font-bold" style={{ color: "#1A3C5E" }}>
                我们的核心价值主张
              </h2>
            </div>
            <p className="text-lg text-[#666666] leading-relaxed">
              四川乐巢建筑科技有限公司以29年行业经验为基础，整合全国优质资源，构建了覆盖策划、设计、生产、建设、运营全产业链的服务体系。我们不只是卖产品，更是为您的项目成功保驾护航。
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Process Timeline */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="五位一体服务流程"
            subtitle="从项目构想到成功运营，全程陪伴式服务"
          />
          <div className="relative">
            {/* Vertical line - desktop */}
            <div
              className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2"
              style={{ backgroundColor: "#C0CCDA" }}
            />
            <div className="space-y-12">
              {steps.map((step, index) => (
                <ProcessStep key={step.step} step={step} index={index} isLeft={index % 2 === 0} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Scenarios */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="四大应用场景解决方案"
            subtitle="针对不同场景需求，提供定制化产品组合和服务方案"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {scenarios.map((scenario, index) => (
              <ScenarioCard key={scenario.title} scenario={scenario} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding gradient-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="为什么选择四川乐巢"
            subtitle="29年行业积淀，全产业链优势，让我们成为您值得信赖的合作伙伴"
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {advantages.map((adv, index) => (
              <AdvantageRow key={index} text={adv} delay={index * 100} />
            ))}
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
            联系我们的专业团队，获取定制化解决方案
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

function ProcessStep({
  step,
  index,
  isLeft,
}: {
  step: (typeof steps)[0];
  index: number;
  isLeft: boolean;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`relative flex flex-col lg:flex-row items-center gap-8 ${
        isLeft ? "lg:flex-row" : "lg:flex-row-reverse"
      }`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 100}ms`,
      }}
    >
      {/* Content */}
      <div className={`flex-1 ${isLeft ? "lg:text-right" : "lg:text-left"}`}>
        <div className={`bg-white rounded-xl p-6 shadow-lg inline-block max-w-lg ${isLeft ? "lg:ml-auto" : ""}`}>
          <div className="flex items-center gap-3 mb-3 justify-start">
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center text-white"
              style={{ backgroundColor: "#6AA84F" }}
            >
              <step.icon size={24} />
            </div>
            <div>
              <div className="text-xs text-[#666666]">{step.subtitle}</div>
              <h3 className="text-xl font-bold" style={{ color: "#1A3C5E" }}>
                {step.title}
              </h3>
            </div>
            <div
              className="ml-auto text-3xl font-bold opacity-20"
              style={{ color: "#1A3C5E" }}
            >
              {step.step}
            </div>
          </div>
          <p className="text-[#666666] mb-4">{step.desc}</p>
          <ul className="space-y-1">
            {step.details.map((d) => (
              <li key={d} className="flex items-center gap-2 text-sm text-[#333]">
                <Check size={14} style={{ color: "#6AA84F" }} />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Center dot */}
      <div className="hidden lg:flex shrink-0 w-12 h-12 rounded-full items-center justify-center text-white font-bold z-10"
        style={{ backgroundColor: "#1A3C5E" }}
      >
        {step.step}
      </div>

      {/* Spacer */}
      <div className="flex-1" />
    </div>
  );
}

function ScenarioCard({
  scenario,
  delay,
}: {
  scenario: (typeof scenarios)[0];
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="rounded-xl overflow-hidden shadow-lg border hover:shadow-xl transition-all"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
        borderColor: "#E5E7EB",
      }}
    >
      <div className="p-6" style={{ backgroundColor: `${scenario.color}08` }}>
        <div className="flex items-center gap-4 mb-4">
          <div
            className="w-14 h-14 rounded-xl flex items-center justify-center text-white"
            style={{ backgroundColor: scenario.color }}
          >
            <scenario.icon size={28} />
          </div>
          <h3 className="text-xl font-bold" style={{ color: "#1A3C5E" }}>
            {scenario.title}
          </h3>
        </div>
        <p className="text-[#666666] mb-4">{scenario.desc}</p>
        <div className="flex flex-wrap gap-2">
          {scenario.products.map((p) => (
            <span
              key={p}
              className="px-3 py-1 rounded-full text-sm"
              style={{ backgroundColor: `${scenario.color}15`, color: scenario.color }}
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function AdvantageRow({ text, delay }: { text: string; delay: number }) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="flex items-start gap-3 p-4 bg-white/10 backdrop-blur-sm rounded-lg border border-white/10"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateX(0)" : "translateX(-20px)",
        transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <Check size={20} style={{ color: "#6AA84F" }} className="shrink-0 mt-0.5" />
      <span className="text-gray-200">{text}</span>
    </div>
  );
}
