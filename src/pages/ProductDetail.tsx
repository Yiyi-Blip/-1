import { useParams, Link, Navigate } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import SectionTitle from "../components/SectionTitle";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { getProductBySlug } from "../data/products";
import {
  ArrowRight,
  Check,
} from "lucide-react";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = getProductBySlug(slug || "");
  const { ref: heroRef, isVisible: heroVisible } = useScrollAnimation();

  // 如果产品不存在，重定向到产品列表页
  if (!product) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div>
      <PageHeader
        title={`${product.name} \u2014 ${product.subtitle}`}
        breadcrumbs={[
          { label: "产品中心", href: "/products" },
          { label: product.name },
        ]}
      />

      {/* Product Hero */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={heroRef}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            style={{
              opacity: heroVisible ? 1 : 0,
              transform: heroVisible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
            }}
          >
            <div className="rounded-xl overflow-hidden shadow-2xl">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#1A3C5E" }}>
                {product.name}
              </h1>
              <p className="text-xl mb-6" style={{ color: "#6AA84F" }}>
                {product.subtitle}
              </p>

              {/* Quick Specs */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="p-4 rounded-lg"
                    style={{ backgroundColor: "#F8F9FA" }}
                  >
                    <div className="text-xs text-[#666666] mb-1">{spec.label}</div>
                    <div className="font-semibold" style={{ color: "#1A3C5E" }}>
                      {spec.value}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="btn-primary">
                  获取报价
                  <ArrowRight size={18} className="ml-2" />
                </Link>
                <Link to="/guide" className="btn-outline">
                  选购指南
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="品质承诺，有据可查"
            subtitle="每一个配置都经过严格筛选，每一项参数都经得起考验"
          />
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {product.features.map((feature, index) => (
              <FeatureCard key={feature.title} feature={feature} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Configuration Table */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="产品配置与规格详解"
            subtitle="标准配置清单，透明公开，让您买得放心"
          />
          <div className="space-y-8">
            {product.config.map((cat) => (
              <div key={cat.category} className="rounded-xl overflow-hidden border" style={{ borderColor: "#E5E7EB" }}>
                <div className="px-6 py-4 font-semibold text-white" style={{ backgroundColor: "#1A3C5E" }}>
                  {cat.category}
                </div>
                <div className="divide-y" style={{ borderColor: "#E5E7EB" }}>
                  {cat.items.map((item, i) => (
                    <div
                      key={i}
                      className="px-6 py-3 flex items-center gap-3"
                      style={{ backgroundColor: i % 2 === 0 ? "white" : "#F8F9FA" }}
                    >
                      <Check size={16} style={{ color: "#6AA84F" }} className="shrink-0" />
                      <span className="text-[#333]">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="产品核心优势"
            subtitle={`选择${product.name}的五大理由`}
          />
          <div className="space-y-4">
            {product.advantages.map((adv, index) => (
              <AdvantageItem key={index} text={adv} index={index + 1} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            title="相关产品推荐"
            subtitle="您可能对这些产品也感兴趣"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {product.relatedProducts.map((rp, index) => (
              <RelatedProductCard key={rp.slug} product={rp} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({
  feature,
  delay,
}: {
  feature: { icon: React.ElementType; title: string; desc: string };
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="bg-white rounded-xl p-6 shadow-lg text-center"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4"
        style={{ backgroundColor: "#6AA84F15" }}
      >
        <feature.icon size={28} style={{ color: "#6AA84F" }} />
      </div>
      <h3 className="font-bold mb-2" style={{ color: "#1A3C5E" }}>
        {feature.title}
      </h3>
      <p className="text-sm text-[#666666]">{feature.desc}</p>
    </div>
  );
}

function AdvantageItem({ text, index, delay }: { text: string; index: number; delay: number }) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="flex items-start gap-4 p-5 bg-white rounded-xl shadow-md"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateX(0)" : "translateX(-30px)",
        transition: `all 0.5s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <div
        className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
        style={{ backgroundColor: "#6AA84F" }}
      >
        {index}
      </div>
      <p className="text-[#333] leading-relaxed pt-2">{text}</p>
    </div>
  );
}

function RelatedProductCard({
  product,
  delay,
}: {
  product: { name: string; slug: string; image: string };
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <Link
      to={`/products/${product.slug}`}
      ref={ref as unknown as React.RefObject<HTMLAnchorElement>}
      className="group block rounded-xl overflow-hidden shadow-lg card-hover"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transition: `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${delay}ms`,
      }}
    >
      <div className="img-zoom h-56">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" loading="lazy" />
      </div>
      <div className="p-5">
        <h3 className="font-bold text-lg" style={{ color: "#1A3C5E" }}>
          {product.name}
        </h3>
      </div>
    </Link>
  );
}
