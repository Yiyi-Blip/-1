import { Link } from "react-router-dom";
import SectionTitle from "../components/SectionTitle";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import {
  ArrowRight,
  Building2,
  Mountain,
  Ruler,
  Zap,
  Handshake,
  HardHat,
  Layers,
  TrendingUp,
} from "lucide-react";

// Animated Section Wrapper
function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`transition-all duration-600 ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

// Stat Card with count animation
function StatCard({
  value,
  label,
  delay = 0,
}: {
  value: number;
  label: string;
  delay?: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="text-center p-6 bg-white rounded-xl shadow-lg"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <div className="text-4xl md:text-5xl font-bold mb-2" style={{ color: "#1A3C5E" }}>
        {value}+
      </div>
      <div className="text-[#666666]">{label}</div>
    </div>
  );
}

// Product Card
function ProductCard({
  image,
  name,
  desc,
  href,
  delay = 0,
}: {
  image: string;
  name: string;
  desc: string;
  href: string;
  delay?: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <div className="img-zoom h-48">
        <img src={image} alt={name} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2" style={{ color: "#1A3C5E" }}>
          {name}
        </h3>
        <p className="text-[#666666] text-sm mb-4 line-clamp-2">{desc}</p>
        <Link
          to={href}
          className="inline-flex items-center gap-1 text-sm font-medium transition-colors"
          style={{ color: "#6AA84F" }}
        >
          查看详情 <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

// Case Card
function CaseCard({
  image,
  title,
  location,
  delay = 0,
}: {
  image: string;
  title: string;
  location: string;
  delay?: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="group relative rounded-xl overflow-hidden shadow-lg cursor-pointer"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <div className="img-zoom h-72">
        <img src={image} alt={title} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
        <p className="text-gray-300 text-sm flex items-center gap-1">
          <Mountain size={14} /> {location}
        </p>
      </div>
    </div>
  );
}

// Timeline Item
function TimelineItem({
  step,
  title,
  desc,
  icon: Icon,
  delay = 0,
}: {
  step: string;
  title: string;
  desc: string;
  icon: React.ElementType;
  delay?: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center mb-4 text-white"
        style={{ backgroundColor: "#6AA84F" }}
      >
        <Icon size={28} />
      </div>
      <div
        className="text-sm font-bold mb-2 px-3 py-1 rounded-full text-white"
        style={{ backgroundColor: "#1A3C5E" }}
      >
        {step}
      </div>
      <h3 className="text-lg font-bold mb-2" style={{ color: "#1A3C5E" }}>
        {title}
      </h3>
      <p className="text-[#666666] text-sm">{desc}</p>
    </div>
  );
}

// News Item
function NewsItem({
  title,
  date,
  category,
  delay = 0,
}: {
  title: string;
  date: string;
  category: string;
  delay?: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="flex items-start gap-4 p-4 rounded-lg hover:bg-white hover:shadow-md transition-all cursor-pointer"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateX(0)" : "translateX(-20px)",
        transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <div
        className="shrink-0 w-14 h-14 rounded-lg flex flex-col items-center justify-center text-white"
        style={{ backgroundColor: "#1A3C5E" }}
      >
        <span className="text-xs opacity-80">{date.split("-")[0]}</span>
        <span className="text-lg font-bold">{date.split("-")[1]}</span>
      </div>
      <div>
        <span
          className="text-xs px-2 py-0.5 rounded-full mb-1 inline-block"
          style={{ backgroundColor: "#6AA84F20", color: "#6AA84F" }}
        >
          {category}
        </span>
        <h4 className="font-medium text-[#333] line-clamp-2">{title}</h4>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/images/hero-banner.jpg"
            alt="四川乐巢装配式建筑全景"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0" style={{backgroundColor:"rgba(0,0,0,0.4)"}} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <AnimatedSection>
            <div className="max-w-3xl">
              <h1 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4 md:mb-6">
                装配未来·筑造美好生活
                <span className="block mt-1 md:mt-2 text-lg sm:text-xl md:text-3xl lg:text-4xl font-semibold text-[#6AA84F]">
                  四川乐巢 |提供全球智能装配式建筑全产业链解决方案的服务商
                </span>
              </h1>
              <p className="text-sm sm:text-base md:text-xl text-gray-200 mb-6 md:mb-8 leading-relaxed">
                公司是集方案设计、工艺定制、产品生产制造、建设运营为一体的智能建筑科技企业。我们以新质生产力驱动产业升级，通过绿色化、智能化的全链条解决方案，为城市更新、乡村振兴、特色街区、景区升级改造及品质旅居打造等领域注入创新动能，赋能美好未来。
              </p>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                <Link to="/solutions" className="btn-primary text-sm sm:text-base px-4 sm:px-8 py-3 sm:py-4 justify-center">
                  获取解决方案
                  <ArrowRight size={16} className="ml-2" />
                </Link>
                <Link to="/products" className="btn-outline border-white text-white hover:bg-white hover:text-[#1A3C5E] text-sm sm:text-base px-4 sm:px-8 py-3 sm:py-4 justify-center">
                  查看产品
                </Link>
              </div>
            </div>
          </AnimatedSection>

          {/* Stats Bar */}
          <AnimatedSection delay={300} className="mt-16">
            <div className="grid grid-cols-3 md:grid-cols-5 gap-2 sm:gap-4">
              {[
                { value: 29, label: "行业深耕" },
                { value: 500, label: "国内外案例" },
                { value: 20, label: "合作设计单位" },
                { value: 1000, label: "产业链材料合作伙伴" },
                { value: 100, label: "战略施工单位" },
                { value: 50, label: "配套设施单位" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white/10 backdrop-blur-md rounded-lg sm:rounded-xl p-2 sm:p-4 text-center border border-white/20"
                >
                  <div className="text-lg sm:text-2xl md:text-3xl font-bold text-white">
                    {stat.value}+
                  </div>
                  <div className="text-gray-300 text-xs sm:text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== CORE EVIDENCE SECTION ===== */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="用数据与实力说话，29年铸就行业标杆"
            subtitle="四川乐巢建筑科技有限公司深耕装配式建筑领域，构建了覆盖全产业链的强大合作网络"
          />
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            <StatCard value={29} label="行业深耕经验" delay={0} />
            <StatCard value={20} label="合作设计单位" delay={100} />
            <StatCard value={1000} label="产业链材料合作伙伴" delay={200} />
            <StatCard value={100} label="战略施工单位" delay={300} />
            <StatCard value={50} label="配套设施单位" delay={400} />
          </div>
        </div>
      </section>

      {/* ===== PRODUCTS SECTION ===== */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="全场景装配式房屋产品体系"
            subtitle="涵盖太空舱、苹果舱、木屋、集装箱等多元化产品，满足不同场景需求"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProductCard
              image="/images/products/era-85.jpg"
              name="双层定制太空舱"
              desc="未来时空旅居新地标，双层设计，全景阳台，全屋智能控制系统，打造网红民宿首选。"
              href="/products/era-85"
              delay={0}
            />
            <ProductCard
              image="/images/products/apple-cabin.jpg"
              name="苹果舱民宿"
              desc="独特苹果造型，温馨田园风格，适合农旅项目和美丽乡村场景。"
              href="/products"
              delay={100}
            />
            <ProductCard
              image="/images/products/wood-cabin.jpg"
              name="装配式木屋"
              desc="北欧风格木结构建筑，环保舒适，适合森林度假区和高山营地。"
              href="/products"
              delay={200}
            />
            <ProductCard
              image="/images/products/space-capsule-single.jpg"
              name="单层太空舱"
              desc="简约科技感设计，性价比高，适合沙漠观星和草原露营场景。"
              href="/products"
              delay={300}
            />
            <ProductCard
              image="/images/products/egg-house.jpg"
              name="蛋屋/星空房"
              desc="萌趣蛋形设计，全景玻璃穹顶，适合亲子农场和主题乐园。"
              href="/products"
              delay={400}
            />
            <ProductCard
              image="/images/products/glamping-tent.jpg"
              name="野奢帐篷"
              desc="高端野奢露营体验，快速搭建，适合高端营地和度假村。"
              href="/products"
              delay={500}
            />
          </div>
          <div className="text-center mt-12">
            <Link to="/products" className="btn-secondary">
              查看全部产品
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== SOLUTIONS SECTION ===== */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="一站式全场景解决方案"
            subtitle="从策划到运营，五位一体全过程系统化服务，助力项目快捷高效落地"
          />
          <div className="relative">
            {/* Timeline connector - desktop only */}
            <div
              className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-0.5"
              style={{ backgroundColor: "#C0CCDA" }}
            />
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 relative">
              <TimelineItem step="01" title="策划" desc="市场调研、项目定位、投资分析" icon={TrendingUp} delay={0} />
              <TimelineItem step="02" title="设计" desc="方案设计、效果图、施工图纸" icon={Layers} delay={100} />
              <TimelineItem step="03" title="生产" desc="工厂预制、质量控制、工期保障" icon={Building2} delay={200} />
              <TimelineItem step="04" title="建设" desc="现场安装、调试验收、快速交付" icon={HardHat} delay={300} />
              <TimelineItem step="05" title="运营" desc="运营指导、售后服务、持续优化" icon={Handshake} delay={400} />
            </div>
          </div>
          {/* ERA-85 Real Photo Showcase */}
          <div className="mt-10 rounded-2xl overflow-hidden shadow-xl">
            <img
              src="/images/era-85-real.png"
              alt="四川乐巢双层太空舱实景展示"
              className="w-full h-auto object-cover"
              loading="lazy"
            />
          </div>
          <div className="text-center mt-8">
            <Link to="/solutions" className="btn-primary">
              了解解决方案详情
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== CASES SECTION ===== */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="全国100+标杆项目见证"
            subtitle="西起新疆高原雪域，南抵海南碧海椰风，北承山西千年古城，深耕四川峻岭山川，项目版图覆盖全国多元地貌，并辐射海外多地。"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <CaseCard
              image="/images/cases/mountain-resort.jpg"
              title="新疆昭苏高山度假区"
              location="新疆伊犁昭苏县"
              delay={0}
            />
            <CaseCard
              image="/images/cases/waterfront-homestay.jpg"
              title="成都麓湖水上民宿集群"
              location="四川成都天府新区"
              delay={100}
            />
            <CaseCard
              image="/images/cases/pagoda-resort.jpg"
              title="山西鹳雀楼景区民宿"
              location="山西永济市"
              delay={200}
            />
          </div>
          <div className="text-center mt-12">
            <Link to="/cases" className="btn-secondary">
              查看更多案例
              <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== TECHNOLOGY SECTION ===== */}
      <section className="section-padding gradient-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="以&ldquo;四新&rdquo;理念驱动，重塑装配式建筑标准"
            subtitle="新材料、新工艺、新技术、新设备，引领行业技术革新"
            light
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "双层太空舱ERA-85技术白皮书",
                desc: "深入解析ERA-85的结构设计、材料选型、智能系统配置等核心技术参数。",
                icon: Ruler,
              },
              {
                title: "装配式建筑在高原地区的应用",
                desc: "针对高海拔、低温、强风等极端环境的装配式房屋解决方案。",
                icon: Mountain,
              },
              {
                title: "模块化建筑快速部署技术",
                desc: "工厂预制+现场组装的创新模式，缩短工期50%以上。",
                icon: Zap,
              },
            ].map((item, index) => (
              <AnimatedSection key={item.title} delay={index * 100}>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/15 transition-all">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center mb-4"
                    style={{ backgroundColor: "#6AA84F" }}
                  >
                    <item.icon size={24} className="text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{item.desc}</p>
                  <Link
                    to="/technology"
                    className="inline-flex items-center gap-1 text-sm font-medium"
                    style={{ color: "#6AA84F" }}
                  >
                    阅读更多 <ArrowRight size={14} />
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NEWS SECTION ===== */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#1A3C5E" }}>
                最新动态
              </h2>
              <div className="w-16 h-1 rounded-full" style={{ backgroundColor: "#6AA84F" }} />
            </div>
            <Link
              to="/news"
              className="inline-flex items-center gap-1 mt-4 md:mt-0 font-medium"
              style={{ color: "#6AA84F" }}
            >
              查看全部 <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <NewsItem
              title="四川乐巢中标山西鹳雀楼景区100套装配式民宿项目"
              date="2026-06-15"
              category="项目中标"
              delay={0}
            />
            <NewsItem
              title="双层太空舱ERA-85荣获2026年度装配式建筑创新产品奖"
              date="2026-05-28"
              category="企业荣誉"
              delay={100}
            />
            <NewsItem
              title="2026年文旅景区装配式房屋行业发展趋势分析报告"
              date="2026-05-10"
              category="行业资讯"
              delay={200}
            />
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section style={{ backgroundColor: "#6AA84F" }} className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              开启您的装配式项目之旅
            </h2>
            <p className="text-white/90 text-lg mb-8">
              无论您是文旅景区开发商、农旅项目投资者，还是乡村振兴建设者，我们都能为您提供专业的解决方案。
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold transition-all duration-300 bg-white hover:-translate-y-0.5 hover:shadow-lg"
                style={{ color: "#1A3C5E" }}
              >
                立即咨询
                <ArrowRight size={18} className="ml-2" />
              </Link>
              <Link
                to="/guide"
                className="inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold transition-all duration-300 border-2 border-white text-white hover:bg-white hover:text-[#1A3C5E]"
              >
                选购指南
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
}
