import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { ChevronDown, ArrowRight } from "lucide-react";

const faqs = [
  {
    question: "四川乐巢的产品可以定制吗？",
    answer:
      "可以的。四川乐巢提供全面的定制化服务，包括外观颜色、户型布局、功能配置、智能化程度等多个方面。我们拥有专业的设计团队，可以根据您的项目需求和场地条件，为您量身打造个性化的解决方案。定制周期一般为2-4周，具体取决于定制内容的复杂程度。",
  },
  {
    question: "太空舱的运输和安装周期是多久？",
    answer:
      "运输周期取决于项目地点的远近，一般为3-7天。安装周期则根据产品类型和数量而定：单套太空舱的现场安装时间为3-5天，一个包含20套太空舱的民宿集群安装周期约为2-3周。整体来说，从下单到交付使用的总周期通常为4-8周，远快于传统建筑方式。",
  },
  {
    question: "你们提供售后维保服务吗？",
    answer:
      "当然。四川乐巢提供完善的售后服务体系：产品质保期为2年，结构质保5年；质保期内免费上门维修；质保期后提供终身维护服务，只收取材料成本费；设立7x24小时服务热线，紧急问题2小时内响应；每年提供2次免费上门巡检服务。",
  },
  {
    question: "项目的投资回报周期大概是多久？",
    answer:
      "根据我们的项目经验和客户反馈，装配式民宿的投资回报周期通常为2-4年，具体取决于以下因素：项目地理位置和客流量、产品定价策略、运营成本控制、营销推广效果等。以我们的山西鹳雀楼项目为例，100套民宿年入住率85%，投资回收期约2.5年。我们可以为您的项目提供详细的投资回报测算。",
  },
  {
    question: "装配式建筑的使用寿命是多长？",
    answer:
      "四川乐巢的装配式房屋设计使用寿命为30-50年。我们采用热镀锌钢框架结构，配合高品质的铝单板外饰面和多层保温系统，确保产品在各种气候条件下的耐久性。同时，我们提供定期的维护建议，帮助客户延长产品使用寿命。",
  },
  {
    question: "产品能适应极端气候条件吗？",
    answer:
      "可以的。我们的产品经过专门设计，能够适应各种极端气候条件：抗风等级可达12级（台风级别）；抗震等级8级；保温隔热系统适应-30°C至50°C温度范围；防水等级IP65。我们的新疆昭苏项目就位于海拔2000米以上的高原地区，冬季气温低至-25°C，产品运行良好。",
  },
  {
    question: " minimum订购量是多少？",
    answer:
      "我们没有严格的 minimum订购量要求。无论是单套采购还是大规模项目，我们都提供同样的优质服务。对于大批量订单（50套以上），我们会提供更优惠的价格和优先排产服务。",
  },
  {
    question: "如何开始合作流程？",
    answer:
      "合作流程很简单：1）通过电话、邮件或在线咨询表单联系我们；2）我们的项目顾问会在24小时内与您联系，了解您的需求；3）根据您的需求提供初步方案和报价；4）双方确认方案后签订合同；5）启动设计和生产流程。整个过程我们会有专人全程跟进，确保沟通顺畅。",
  },
];

function FAQItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: (typeof faqs)[0];
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="bg-white rounded-xl shadow-md overflow-hidden"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${index * 80}ms`,
      }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 text-left hover:bg-[#F8F9FA] transition-colors"
      >
        <div className="flex items-center gap-4">
          <span
            className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white"
            style={{ backgroundColor: "#1A3C5E" }}
          >
            {index + 1}
          </span>
          <span className="font-medium text-lg" style={{ color: "#1A3C5E" }}>
            {faq.question}
          </span>
        </div>
        <ChevronDown
          size={20}
          className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
          style={{ color: "#6AA84F" }}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${isOpen ? "max-h-96" : "max-h-0"}`}
      >
        <div className="px-6 pb-6 pl-16">
          <p className="text-[#666666] leading-relaxed">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div>
      <PageHeader
        title="常见问题"
        subtitle="关于产品、合作、售后等常见问题的解答"
        breadcrumbs={[{ label: "常见问题" }]}
      />

      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                faq={faq}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => setOpenIndex(openIndex === index ? null : index)}
              />
            ))}
          </div>

          {/* Additional Help */}
          <div className="mt-12 text-center p-8 rounded-2xl" style={{ backgroundColor: "#1A3C5E" }}>
            <h3 className="text-xl font-bold text-white mb-2">
              没有找到您想要的答案？
            </h3>
            <p className="text-gray-300 mb-6">
              欢迎直接联系我们的专业顾问，我们将为您提供一对一的咨询服务
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-3 rounded-lg font-semibold transition-all duration-300 bg-white hover:-translate-y-0.5"
              style={{ color: "#1A3C5E" }}
            >
              联系顾问
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
