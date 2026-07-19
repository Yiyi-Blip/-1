import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { FileText, Download, Shield, Cpu, Leaf, Lightbulb, ArrowRight } from "lucide-react";

const advantages = [
  {
    icon: Shield,
    title: "结构安全技术",
    desc: "采用热镀锌钢框架结构，抗震等级达8级，抗风等级12级，使用寿命30年以上。",
  },
  {
    icon: Cpu,
    title: "智能控制系统",
    desc: "全屋语音智控系统，支持灯光、空调、窗帘、音响等设备的智能联动控制。",
  },
  {
    icon: Leaf,
    title: "绿色环保技术",
    desc: "工厂预制减少现场施工垃圾80%，节能材料应用降低能耗40%。",
  },
  {
    icon: Lightbulb,
    title: "模块化设计",
    desc: "标准化模块组合，可根据需求灵活调整户型和功能布局。",
  },
];

const articles = [
  {
    title: "双层太空舱ERA-85结构强度分析报告",
    desc: "详细分析ERA-85在风荷载、雪荷载、地震作用下的结构性能，验证其安全可靠。",
    date: "2026-06-01",
    category: "技术报告",
  },
  {
    title: "装配式建筑在高原地区的保温隔热技术应用",
    desc: "针对海拔3000米以上地区的气候特点，介绍多层保温隔热系统的设计与应用。",
    date: "2026-05-15",
    category: "应用研究",
  },
  {
    title: "四川乐巢“四新”技术应用白皮书",
    desc: "系统阐述新材料、新工艺、新技术、新设备在装配式建筑中的创新应用。",
    date: "2026-04-20",
    category: "白皮书",
  },
  {
    title: "太空舱民宿声学环境优化设计",
    desc: "从隔音材料选择到结构优化，全方位提升太空舱的声学舒适度。",
    date: "2026-04-01",
    category: "技术报告",
  },
  {
    title: "装配式建筑快速连接节点研发",
    desc: "创新连接节点设计，实现现场安装效率提升50%以上。",
    date: "2026-03-15",
    category: "研发成果",
  },
];

const downloads = [
  { title: "ERA系列产品手册", format: "PDF", size: "8.5 MB" },
  { title: "装配式建筑技术规格书", format: "PDF", size: "12.3 MB" },
  { title: "四新技术应用白皮书", format: "PDF", size: "15.1 MB" },
  { title: "项目案例集2026", format: "PDF", size: "22.6 MB" },
];

export default function Technology() {
  return (
    <div>
      <PageHeader
        title="装配式建筑技术研发与创新中心"
        subtitle="以技术创新驱动行业发展，持续投入研发力量"
        breadcrumbs={[{ label: "技术中心" }]}
      />

      {/* Core Advantages */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="核心技术优势"
            subtitle="持续技术创新，引领行业发展方向"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {advantages.map((adv, index) => (
              <AdvantageCard key={adv.title} advantage={adv} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="技术文章与报告"
            subtitle="分享前沿技术研究成果和行业洞察"
          />
          <div className="space-y-4">
            {articles.map((article, index) => (
              <ArticleRow key={article.title} article={article} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Downloads */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="下载中心"
            subtitle="获取产品手册、技术规格书等资料"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {downloads.map((file, index) => (
              <DownloadCard key={file.title} file={file} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* R&D Stats */}
      <section className="section-padding gradient-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="研发投入与成果"
            subtitle="持续加大研发投入，推动行业技术进步"
            light
          />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "20+", label: "研发专利" },
              { value: "50+", label: "技术论文" },
              { value: "5%", label: "年营收研发投入占比" },
              { value: "30+", label: "研发团队规模" },
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl border border-white/10">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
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
      className="p-6 rounded-xl border hover:shadow-lg transition-all text-center"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
        borderColor: "#E5E7EB",
        backgroundColor: "white",
      }}
    >
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
        style={{ backgroundColor: "#6AA84F15" }}
      >
        <advantage.icon size={28} style={{ color: "#6AA84F" }} />
      </div>
      <h3 className="font-bold mb-2" style={{ color: "#1A3C5E" }}>
        {advantage.title}
      </h3>
      <p className="text-sm text-[#666666]">{advantage.desc}</p>
    </div>
  );
}

function ArticleRow({
  article,
  delay,
}: {
  article: (typeof articles)[0];
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateX(0)" : "translateX(-20px)",
        transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <div
        className="shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: "#1A3C5E10" }}
      >
        <FileText size={20} style={{ color: "#1A3C5E" }} />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span
            className="px-2 py-0.5 rounded text-xs font-medium"
            style={{ backgroundColor: "#6AA84F15", color: "#6AA84F" }}
          >
            {article.category}
          </span>
          <span className="text-xs text-[#666666]">{article.date}</span>
        </div>
        <h4 className="font-medium truncate" style={{ color: "#1A3C5E" }}>
          {article.title}
        </h4>
        <p className="text-sm text-[#666666] line-clamp-1 mt-1">{article.desc}</p>
      </div>
      <ArrowRight size={18} className="shrink-0 mt-3" style={{ color: "#C0CCDA" }} />
    </div>
  );
}

function DownloadCard({
  file,
  delay,
}: {
  file: (typeof downloads)[0];
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="flex items-center gap-4 p-5 rounded-xl border hover:shadow-md transition-all cursor-pointer"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
        borderColor: "#E5E7EB",
      }}
    >
      <div
        className="shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
        style={{ backgroundColor: "#6AA84F15" }}
      >
        <Download size={20} style={{ color: "#6AA84F" }} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium truncate" style={{ color: "#1A3C5E" }}>
          {file.title}
        </h4>
        <div className="flex items-center gap-2 text-sm text-[#666666]">
          <span className="px-1.5 py-0.5 rounded text-xs border" style={{ borderColor: "#E5E7EB" }}>
            {file.format}
          </span>
          <span>{file.size}</span>
        </div>
      </div>
      <Download size={18} className="shrink-0" style={{ color: "#C0CCDA" }} />
    </div>
  );
}
