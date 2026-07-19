import { useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { ArrowRight, Filter } from "lucide-react";

const categories = ["全部", "文旅景区", "市政配套", "美丽乡村", "城市商业"];

const products = [
  {
    slug: "era-85",
    name: "双层太空舱",
    category: "文旅景区",
    image: "/images/products/era-85.jpg",
    desc: "双层设计，全景阳台，全屋智能控制，建筑面积85㎡，适合高端文旅景区和网红民宿项目。",
    tags: ["太空舱", "双层", "智能"],
  },
  {
    slug: "apple-cabin",
    name: "苹果舱民宿",
    category: "美丽乡村",
    image: "/images/products/apple-cabin.jpg",
    desc: "独特苹果造型，温馨田园风格，快速安装，适合农旅项目和田园综合体。",
    tags: ["苹果舱", "田园", "特色"],
  },
  {
    slug: "wood-cabin",
    name: "装配式木屋",
    category: "文旅景区",
    image: "/images/products/wood-cabin.jpg",
    desc: "北欧风格木结构，环保舒适，保温隔热性能优越，适合森林度假区和山地营地。",
    tags: ["木屋", "环保", "舒适"],
  },
  {
    slug: "space-capsule-single",
    name: "单层太空舱",
    category: "文旅景区",
    image: "/images/products/space-capsule-single.jpg",
    desc: "简约科技感设计，性价比高， panoramic glass skylight，适合观星主题和沙漠营地。",
    tags: ["太空舱", "单层", "观星"],
  },
  {
    slug: "houseboat",
    name: "船屋/水上民宿",
    category: "文旅景区",
    image: "/images/products/houseboat.jpg",
    desc: "现代浮动建筑设计，适合湖泊、河流等水域景区，打造独特水上住宿体验。",
    tags: ["船屋", "水上", "特色"],
  },
  {
    slug: "container-building",
    name: "集装箱建筑",
    category: "城市商业",
    image: "/images/products/container-building.jpg",
    desc: "工业风格集装箱改造，创意灵活，适合文创园区、商业街区等城市场景。",
    tags: ["集装箱", "工业风", "商业"],
  },
  {
    slug: "egg-house",
    name: "蛋屋/星空房",
    category: "美丽乡村",
    image: "/images/products/egg-house.jpg",
    desc: "萌趣蛋形设计，全景玻璃穹顶，适合亲子农场、主题乐园和田园综合体。",
    tags: ["蛋屋", "亲子", "特色"],
  },
  {
    slug: "star-dome",
    name: "星空房",
    category: "文旅景区",
    image: "/images/products/star-dome.jpg",
    desc: "360°透明球形设计，躺在床上即可仰望星空，适合高山营地和观星基地。",
    tags: ["星空房", "球形", "观星"],
  },
  {
    slug: "glamping-tent",
    name: "野奢帐篷",
    category: "文旅景区",
    image: "/images/products/glamping-tent.jpg",
    desc: "高端Safari风格帐篷，木质平台，户外休闲区，适合高端营地和度假村。",
    tags: ["帐篷", "野奢", "高端"],
  },
  {
    slug: "smart-restroom",
    name: "智慧驿站",
    category: "市政配套",
    image: "/images/products/smart-restroom.jpg",
    desc: "智能环保公厕，模块化设计，无人值守，适合公园、景区、街道等市政场景。",
    tags: ["智慧驿站", "市政", "环保"],
  },
];

function ProductCard({
  product,
  delay,
}: {
  product: (typeof products)[0];
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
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
      <div className="img-zoom h-56">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-4 left-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-medium text-white"
            style={{ backgroundColor: "#6AA84F" }}
          >
            {product.category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2" style={{ color: "#1A3C5E" }}>
          {product.name}
        </h3>
        <p className="text-[#666666] text-sm mb-4 line-clamp-2">{product.desc}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded text-xs"
              style={{ backgroundColor: "#1A3C5E10", color: "#1A3C5E" }}
            >
              {tag}
            </span>
          ))}
        </div>
        <Link
          to={`/products/${product.slug}`}
          className="inline-flex items-center gap-1 text-sm font-medium transition-colors"
          style={{ color: "#6AA84F" }}
        >
          查看详情 <ArrowRight size={14} />
        </Link>
      </div>
    </div>
  );
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState("全部");

  const filteredProducts =
    activeCategory === "全部"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div>
      <PageHeader
        title="全系列装配式房屋产品，满足您的多元需求"
        subtitle="涵盖太空舱、苹果舱、木屋、集装箱等多元化产品体系"
        breadcrumbs={[{ label: "产品中心" }]}
      />

      {/* Filter Bar */}
      <section className="py-8 bg-white border-b" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 flex-wrap">
            <Filter size={18} style={{ color: "#1A3C5E" }} />
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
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

      {/* Products Grid */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard key={product.slug} product={product} delay={index * 100} />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <div className="text-center py-20 text-[#666666]">
              该分类下暂无产品
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
