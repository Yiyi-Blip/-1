import {
  Ruler,
  Zap,
  Shield,
  Monitor,
  Droplets,
  Thermometer,
  Wind,
  Sun,
  TreePine,
  Waves,
  Star,
  Tent,
  Recycle,
  type LucideIcon,
} from "lucide-react";

export interface ProductDetailData {
  name: string;
  subtitle: string;
  image: string;
  specs: { label: string; value: string }[];
  features: { icon: LucideIcon; title: string; desc: string }[];
  config: { category: string; items: string[] }[];
  advantages: string[];
  relatedProducts: { name: string; slug: string; image: string }[];
}

const allProducts: Record<string, ProductDetailData> = {
  "era-85": {
    name: "双层定制太空舱",
    subtitle: "未来时空，旅居新地标",
    image: "/images/products/era-85.jpg",
    specs: [
      { label: "产品户型", value: "双层太空舱" },
      { label: "外形尺寸", value: "8.5m x 3.5m x 5.7m" },
      { label: "建筑面积", value: "47㎡" },
      { label: "入住人数", value: "2-4人" },
      { label: "额定功率", value: "8KW" },
      { label: "主体结构", value: "热镀锌钢框架" },
    ],
    features: [
      { icon: Shield, title: "抗震结构", desc: "热镀锌钢框架结构，抗震性能优越" },
      { icon: Thermometer, title: "保温隔热", desc: "定制铝单板+保温板，四季舒适" },
      { icon: Monitor, title: "全屋智控", desc: "语音智能控制系统，一键操控" },
      { icon: Droplets, title: "防水防潮", desc: "多重防水工艺，适应各种气候" },
      { icon: Zap, title: "快速部署", desc: "工厂预制，现场7天完成安装" },
      { icon: Ruler, title: "全景阳台", desc: "270°观景阳台，尽享自然风光" },
    ],
    config: [
      {
        category: "主体结构",
        items: [
          "抗震热镀锌钢框架结构",
          "定制铝单板外饰面",
          "高密度保温隔热层",
          "钢化Low-E中空玻璃",
          "防滑铝蜂窝地板",
        ],
      },
      {
        category: "电器系统",
        items: [
          "全屋语音智控系统",
          "智能灯光控制",
          "中央空调系统",
          "新风换气系统",
          "电动窗帘及天窗",
        ],
      },
      {
        category: "卫浴系统",
        items: [
          "整体淋浴房",
          "智能马桶",
          "洗漱台柜组合",
          "电热水器",
          "防水防潮处理",
        ],
      },
    ],
    advantages: [
      "双层空间设计，功能分区明确，居住体验媲美高端酒店",
      "全景阳台+270°观景窗，将自然景观引入室内",
      "全屋智能语音控制，科技感十足，适合打造网红民宿",
      "工厂预制模块化生产，质量可控，安装周期短",
      "采用热镀锌钢框架+铝单板外饰面，使用寿命30年以上",
    ],
    relatedProducts: [
      { name: "单层太空舱", slug: "space-capsule-single", image: "/images/products/space-capsule-single.jpg" },
      { name: "苹果舱民宿", slug: "apple-cabin", image: "/images/products/apple-cabin.jpg" },
      { name: "装配式木屋", slug: "wood-cabin", image: "/images/products/wood-cabin.jpg" },
    ],
  },

  "apple-cabin": {
    name: "苹果舱民宿",
    subtitle: "未来科技，温馨旅居",
    image: "/images/products/apple-cabin.jpg",
    specs: [
      { label: "产品户型", value: "苹果舱" },
      { label: "外形尺寸", value: "8.2m x 3.3m x 3.25m" },
      { label: "建筑面积", value: "27.06㎡" },
      { label: "入住人数", value: "1-2人" },
      { label: "额定功率", value: "6KW" },
      { label: "主体结构", value: "抗震镀锌钢框架结构+全铝定制铝单板" },
    ],
    features: [
      { icon: TreePine, title: "科幻风格", desc: "独特苹果机造型，未来科技氛围" },
      { icon: Thermometer, title: "保温隔热", desc: "多层聚氨酯保温层，四季如春" },
      { icon: Sun, title: "玻璃幕墙体系", desc: "超大可视窗设计，沉浸式观景" },
      { icon: Zap, title: "配套运安体系", desc: "脚撑/吊耳/运输固定件/安装连接件" },
      { icon: Shield, title: "智控体系", desc: "全屋照明、 窗帘、语音智能控制系统" },
      { icon: Monitor, title: "精装卫浴", desc: "品牌卫浴家居标配" },
    ],
    config: [
      {
        category: "主体结构",
        items: [
          "抗震镀锌钢框架结构",
          "全铝定制铝单板",
          "隔热保温(聚氨酯保温层)",
          "全景low-e钢化玻璃窗",
          "基层楼层板+室内环保木地板",
        ],
      },
      {
        category: "室内配置",
        items: [
          "舒适大床房",
          "智控体系",
          "中央空调",
          "LED氛围灯",
          "全景电动窗帘",
        ],
      },
      {
        category: "卫浴系统",
        items: [
          "整体淋浴房",
          "陶瓷马桶",
          "洗漱台组合",
          "即热式热水器",
          "通风换气系统",
        ],
      },
    ],
    advantages: [
      "苹果风格造型辨识度高，极易成为网红打卡点",
      "温馨田园风格，与农旅项目完美融合",
      "安装速度快，3-5天即可交付使用",
      "造价经济，投资回报周期短",
      "结构稳固耐用，后期维护成本低",
    ],
    relatedProducts: [
      { name: "蛋屋/星空房", slug: "egg-house", image: "/images/products/egg-house.jpg" },
      { name: "装配式木屋", slug: "wood-cabin", image: "/images/products/wood-cabin.jpg" },
      { name: "双层定制太空舱", slug: "era-85", image: "/images/products/era-85.jpg" },
    ],
  },

  "wood-cabin": {
    name: "装配式木屋",
    subtitle: "北欧风情，自然栖居",
    image: "/images/products/wood-cabin.jpg",
    specs: [
      { label: "产品户型", value: "北欧木屋" },
      { label: "外形尺寸", value: "10m x 5m x 3.5m" },
      { label: "建筑面积", value: "50㎡" },
      { label: "入住人数", value: "2-4人" },
      { label: "额定功率", value: "6KW" },
      { label: "主体结构", value: "进口防腐木框架" },
    ],
    features: [
      { icon: TreePine, title: "天然木材", desc: "进口防腐木，环保健康" },
      { icon: Thermometer, title: "四季舒适", desc: "木结构天然调温调湿" },
      { icon: Shield, title: "防腐防虫", desc: "专业防腐处理，耐用持久" },
      { icon: Sun, title: "大落地窗", desc: "超大玻璃幕墙，采光极佳" },
      { icon: Droplets, title: "防水防潮", desc: "多重防水设计，适应潮湿环境" },
      { icon: Zap, title: "快速搭建", desc: "预制构件，现场快速组装" },
    ],
    config: [
      {
        category: "主体结构",
        items: [
          "进口防腐木框架",
          "实木外墙挂板",
          "岩棉保温层",
          "双层中空玻璃窗",
          "防腐木地板",
        ],
      },
      {
        category: "室内配置",
        items: [
          "北欧风实木家具",
          "温馨客厅区",
          "独立卧室区",
          "地暖系统",
          "智能照明系统",
        ],
      },
      {
        category: "卫浴系统",
        items: [
          "干湿分离淋浴",
          "陶瓷卫浴",
          "实木洗漱台",
          "电热水器",
          "暖风换气系统",
        ],
      },
    ],
    advantages: [
      "北欧设计风格，高端大气，深受游客喜爱",
      "天然木材环保健康，符合绿色旅游理念",
      "木结构天然调温，冬暖夏凉，居住舒适",
      "预制构件标准化生产，质量稳定可控",
      "可与森林、山地等自然环境完美融合",
    ],
    relatedProducts: [
      { name: "苹果舱民宿", slug: "apple-cabin", image: "/images/products/apple-cabin.jpg" },
      { name: "野奢帐篷", slug: "glamping-tent", image: "/images/products/glamping-tent.jpg" },
      { name: "双层太空舱ERA-85", slug: "era-85", image: "/images/products/era-85.jpg" },
    ],
  },

  "space-capsule-single": {
    name: "单层太空舱",
    subtitle: "星空入梦，科技旅居",
    image: "/images/products/space-capsule-single.jpg",
    specs: [
      { label: "产品户型", value: "单层太空舱" },
      { label: "外形尺寸", value: "11.5m x 3.4m x 3.2m" },
      { label: "建筑面积", value: "38㎡" },
      { label: "入住人数", value: "2-4人" },
      { label: "额定功率", value: "8KW" },
      { label: "主体结构", value: "热镀锌钢框架" },
    ],
    features: [
      { icon: Star, title: "星空天窗", desc: "超大全景天窗，躺在床上看星星" },
      { icon: Monitor, title: "智能控制", desc: "触控面板，一键操控全屋设备" },
      { icon: Thermometer, title: "恒温保温", desc: "高效保温系统，四季如家" },
      { icon: Zap, title: "性价比高", desc: "功能齐全，价格更亲民" },
      { icon: Shield, title: "坚固耐用", desc: "钢结构主体，抗风抗震" },
      { icon: Zap, title: "快速交付", desc: "工厂预制，5天完成安装" },
    ],
    config: [
      {
        category: "主体结构",
        items: [
          "热镀锌钢框架",
          "氟碳铝单板外饰面",
          "聚氨酯保温层",
          "全景Low-E玻璃天窗",
          "铝合金地板",
        ],
      },
      {
        category: "电器系统",
        items: [
          "触控智能面板",
          "变频空调",
          "环绕音响",
          "USB充电接口",
          "氛围灯带",
        ],
      },
      {
        category: "卫浴系统",
        items: [
          "整体浴室",
          "节水马桶",
          "洗漱台",
          "即热热水器",
          "排风系统",
        ],
      },
    ],
    advantages: [
      "超高性价比，投资门槛低，回报快",
      "全景天窗设计，沉浸式观星体验",
      "单层结构安装更便捷，运输成本更低",
      "科技感外观，自带社交媒体传播属性",
      "适合沙漠、草原等开阔场景",
    ],
    relatedProducts: [
      { name: "双层太空舱ERA-85", slug: "era-85", image: "/images/products/era-85.jpg" },
      { name: "星空房", slug: "star-dome", image: "/images/products/star-dome.jpg" },
      { name: "苹果舱民宿", slug: "apple-cabin", image: "/images/products/apple-cabin.jpg" },
    ],
  },

  "houseboat": {
    name: "船屋/水上民宿",
    subtitle: "枕水而居，别样风情",
    image: "/images/products/houseboat.jpg",
    specs: [
      { label: "产品户型", value: "水上船屋" },
      { label: "外形尺寸", value: "12m x 4m x 3m" },
      { label: "建筑面积", value: "48㎡" },
      { label: "入住人数", value: "2-4人" },
      { label: "额定功率", value: "6KW" },
      { label: "主体结构", value: "防腐钢+浮筒结构" },
    ],
    features: [
      { icon: Waves, title: "水上漂浮", desc: "专业浮筒设计，安全可靠" },
      { icon: Droplets, title: "全面防水", desc: "船级防水标准，滴水不漏" },
      { icon: Sun, title: "湖景阳台", desc: "超大观景甲板，360°赏水景" },
      { icon: Shield, title: "抗风抗浪", desc: "专业锚固系统，稳如磐石" },
      { icon: Thermometer, title: "恒温舒适", desc: "高效保温隔热，四季宜人" },
      { icon: Monitor, title: "智能选配", desc: "可选全屋智能控制系统" },
    ],
    config: [
      {
        category: "主体结构",
        items: [
          "防腐钢框架主体",
          "高密度浮筒底座",
          "防腐木甲板",
          "船级防水外墙",
          "防滑地板",
        ],
      },
      {
        category: "甲板配置",
        items: [
          "360°观景甲板",
          "户外休闲座椅",
          "遮阳顶棚",
          "氛围灯带",
          "安全护栏",
        ],
      },
      {
        category: "室内系统",
        items: [
          "全景落地窗",
          "独立卫浴",
          "迷你厨房",
          "空调系统",
          "应急排水系统",
        ],
      },
    ],
    advantages: [
      "独特水上住宿体验，极具差异化竞争优势",
      "360°观景甲板，沉浸式感受湖光水色",
      "专业浮筒和锚固系统，安全可靠",
      "可与水上餐厅、水上娱乐等项目联动",
      "适合湖泊、水库、内河等水域场景",
    ],
    relatedProducts: [
      { name: "双层太空舱ERA-85", slug: "era-85", image: "/images/products/era-85.jpg" },
      { name: "装配式木屋", slug: "wood-cabin", image: "/images/products/wood-cabin.jpg" },
      { name: "苹果舱民宿", slug: "apple-cabin", image: "/images/products/apple-cabin.jpg" },
    ],
  },

  "container-building": {
    name: "集装箱建筑",
    subtitle: "工业风创意，灵活百变",
    image: "/images/products/container-building.jpg",
    specs: [
      { label: "产品户型", value: "集装箱模块化" },
      { label: "外形尺寸", value: "6m x 3m x 2.8m(单箱)" },
      { label: "建筑面积", value: "18㎡/箱，可组合" },
      { label: "入住人数", value: "按需组合" },
      { label: "额定功率", value: "3KW/箱" },
      { label: "主体结构", value: "改造集装箱+钢结构" },
    ],
    features: [
      { icon: Zap, title: "灵活组合", desc: "模块化设计，自由堆叠组合" },
      { icon: Shield, title: "坚固耐用", desc: "钢箱主体结构，结实可靠" },
      { icon: Sun, title: "创意造型", desc: "工业风设计，潮人打卡地" },
      { icon: Zap, title: "快速部署", desc: "现场吊装，即装即用" },
      { icon: Thermometer, title: "保温隔热", desc: "专业保温层，舒适宜居" },
      { icon: Monitor, title: "功能多样", desc: "可做商铺、民宿、办公等" },
    ],
    config: [
      {
        category: "主体结构",
        items: [
          "标准海运集装箱改造",
          "钢结构加固",
          "岩棉保温层",
          "铝合金门窗",
          "防火地板",
        ],
      },
      {
        category: "组合方式",
        items: [
          "单层独立式",
          "双层堆叠式",
          "L型围合式",
          "多箱联排式",
          "中庭围合式",
        ],
      },
      {
        category: "功能可选",
        items: [
          "特色民宿客房",
          "文创零售商铺",
          "咖啡馆/茶室",
          "办公工作室",
          "艺术展示空间",
        ],
      },
    ],
    advantages: [
      "模块化设计，可自由组合堆叠，创意无限",
      "工业风外观极具辨识度，自带网红属性",
      "单箱投资成本低，可根据需求逐步扩展",
      "用途广泛，可做民宿/商铺/办公/展示等",
      "吊装即可使用，部署速度极快",
    ],
    relatedProducts: [
      { name: "双层太空舱ERA-85", slug: "era-85", image: "/images/products/era-85.jpg" },
      { name: "苹果舱民宿", slug: "apple-cabin", image: "/images/products/apple-cabin.jpg" },
      { name: "装配式木屋", slug: "wood-cabin", image: "/images/products/wood-cabin.jpg" },
    ],
  },

  "egg-house": {
    name: "蛋屋/星空房",
    subtitle: "萌趣造型，亲子首选",
    image: "/images/products/egg-house.jpg",
    specs: [
      { label: "产品户型", value: "蛋形舱" },
      { label: "外形尺寸", value: "5m x 4m x 3.5m" },
      { label: "建筑面积", value: "20㎡" },
      { label: "入住人数", value: "2人" },
      { label: "额定功率", value: "3KW" },
      { label: "主体结构", value: "FRP玻璃钢+钢结构" },
    ],
    features: [
      { icon: Star, title: "萌趣造型", desc: "蛋形外观，深受亲子喜爱" },
      { icon: Sun, title: "星空顶", desc: "顶部透明穹顶，夜可观星" },
      { icon: Zap, title: "快速安装", desc: "整体吊装，1天即可交付" },
      { icon: Droplets, title: "全面防水", desc: "一体成型外壳，防水极佳" },
      { icon: Thermometer, title: "保温隔热", desc: "双层中空壳体，恒温舒适" },
      { icon: Shield, title: "坚固耐用", desc: "FRP材质，抗腐蚀抗老化" },
    ],
    config: [
      {
        category: "主体结构",
        items: [
          "FRP玻璃钢一体外壳",
          "钢结构底座框架",
          "中空保温层",
          "透明PC穹顶",
          "防滑入口平台",
        ],
      },
      {
        category: "室内配置",
        items: [
          "圆形大床",
          "氛围灯光系统",
          "空调系统",
          "音响系统",
          "USB充电口",
        ],
      },
      {
        category: "卫浴系统",
        items: [
          "整体淋浴间",
          "陶瓷马桶",
          "洗漱台",
          "电热水器",
          "排风扇",
        ],
      },
    ],
    advantages: [
      "萌趣蛋形造型，亲子游客的最爱",
      "透明穹顶设计，躺在床上即可观星",
      "一体成型外壳，防水性能极佳",
      "整体吊装安装，1天即可交付使用",
      "造价经济，适合批量布置在亲子农场",
    ],
    relatedProducts: [
      { name: "星空房", slug: "star-dome", image: "/images/products/star-dome.jpg" },
      { name: "苹果舱民宿", slug: "apple-cabin", image: "/images/products/apple-cabin.jpg" },
      { name: "单层太空舱", slug: "space-capsule-single", image: "/images/products/space-capsule-single.jpg" },
    ],
  },

  "star-dome": {
    name: "星空房",
    subtitle: "360°透明，仰望银河",
    image: "/images/products/star-dome.jpg",
    specs: [
      { label: "产品户型", value: "球形星空房" },
      { label: "外形尺寸", value: "直径4.5m x 3.5m" },
      { label: "建筑面积", value: "16㎡" },
      { label: "入住人数", value: "2人" },
      { label: "额定功率", value: "3KW" },
      { label: "主体结构", value: "铝合金框架+PC板" },
    ],
    features: [
      { icon: Star, title: "360°透明", desc: "全透明设计，沉浸式观星" },
      { icon: Sun, title: "防紫外线", desc: "防UV涂层，白天不怕晒" },
      { icon: Thermometer, title: "恒温保温", desc: "双层中空PC板，保温隔热" },
      { icon: Zap, title: "快速搭建", desc: "模块化拼装，2天完成" },
      { icon: Shield, title: "抗风抗雪", desc: "球形结构，抗风抗雪能力强" },
      { icon: Droplets, title: "自动排水", desc: "球形自洁，雨水自然滑落" },
    ],
    config: [
      {
        category: "主体结构",
        items: [
          "铝合金框架结构",
          "高透光PC中空板",
          "防UV涂层",
          "球形自洁设计",
          "防腐木平台底座",
        ],
      },
      {
        category: "遮光系统",
        items: [
          "电动遮光帘",
          "遮光率达95%",
          "遥控操作",
          "隐私保护",
          "自动定时功能",
        ],
      },
      {
        category: "室内配置",
        items: [
          "舒适圆床",
          "氛围灯光",
          "独立空调",
          "蓝牙音响",
          "迷你冰箱",
        ],
      },
    ],
    advantages: [
      "360°全透明设计，沉浸式星空体验",
      "球形结构抗风抗雪，安全性高",
      "自清洁表面，维护成本低",
      "防UV涂层兼顾白天防晒与夜晚观星",
      "适合高山营地、观星基地等特色场景",
    ],
    relatedProducts: [
      { name: "蛋屋/星空房", slug: "egg-house", image: "/images/products/egg-house.jpg" },
      { name: "单层太空舱", slug: "space-capsule-single", image: "/images/products/space-capsule-single.jpg" },
      { name: "双层太空舱ERA-85", slug: "era-85", image: "/images/products/era-85.jpg" },
    ],
  },

  "glamping-tent": {
    name: "野奢帐篷",
    subtitle: "回归自然，奢享野趣",
    image: "/images/products/glamping-tent.jpg",
    specs: [
      { label: "产品户型", value: "Safari帐篷" },
      { label: "外形尺寸", value: "8m x 6m x 4m" },
      { label: "建筑面积", value: "48㎡" },
      { label: "入住人数", value: "2-4人" },
      { label: "额定功率", value: "5KW" },
      { label: "主体结构", value: "钢架+防水帆布" },
    ],
    features: [
      { icon: Tent, title: "宽敞空间", desc: "挑高设计，空间开阔不压抑" },
      { icon: Wind, title: "抗风稳固", desc: "专业张拉结构，抗风8级" },
      { icon: Droplets, title: "全面防水", desc: "军工级防水帆布，滴水不漏" },
      { icon: Thermometer, title: "四季可用", desc: "保温隔热层，全年舒适" },
      { icon: Sun, title: "自然采光", desc: "顶部天窗，自然光线充足" },
      { icon: Zap, title: "快速搭建", desc: "专业团队，3天搭建完成" },
    ],
    config: [
      {
        category: "主体结构",
        items: [
          "高强度钢管框架",
          "军工级防水帆布",
          "保温隔热内衬",
          "防腐木平台",
          "钢丝绳张拉系统",
        ],
      },
      {
        category: "室内分区",
        items: [
          "主卧休息区",
          "独立卫浴间",
          "观景休闲区",
          "迷你吧台",
          "行李收纳区",
        ],
      },
      {
        category: "配套设施",
        items: [
          "户外休闲平台",
          "遮阳天幕",
          "氛围灯串",
          "户外座椅",
          "篝火区",
        ],
      },
    ],
    advantages: [
      "高端Safari风格，野奢体验感十足",
      "宽敞挑高空间，居住不压抑",
      "与自然完美融合，体验独特",
      "可 seasonal 运营，灵活部署",
      "适合高端营地、度假村等场景",
    ],
    relatedProducts: [
      { name: "装配式木屋", slug: "wood-cabin", image: "/images/products/wood-cabin.jpg" },
      { name: "苹果舱民宿", slug: "apple-cabin", image: "/images/products/apple-cabin.jpg" },
      { name: "双层太空舱ERA-85", slug: "era-85", image: "/images/products/era-85.jpg" },
    ],
  },

  "smart-restroom": {
    name: "智慧驿站",
    subtitle: "智能环保，城市之光",
    image: "/images/products/smart-restroom.jpg",
    specs: [
      { label: "产品类型", value: "智慧公厕" },
      { label: "外形尺寸", value: "6m x 3m x 3m" },
      { label: "服务人数", value: "日均500人次" },
      { label: "坑位数量", value: "4-6个" },
      { label: "额定功率", value: "4KW" },
      { label: "主体结构", value: "钢结构+环保板" },
    ],
    features: [
      { icon: Recycle, title: "环保节水", desc: "真空集污系统，节水90%" },
      { icon: Monitor, title: "无人值守", desc: "智能感应，自动清洁维护" },
      { icon: Shield, title: "抗菌卫生", desc: "纳米抗菌涂层，抑菌率99%" },
      { icon: Droplets, title: "空气净化", desc: "新风除臭系统，空气清新" },
      { icon: Zap, title: "节能省电", desc: "太阳能供电，低碳环保" },
      { icon: Sun, title: "无障碍设计", desc: "无障碍通道，关怀残障人士" },
    ],
    config: [
      {
        category: "主体结构",
        items: [
          "热镀锌钢结构",
          "环保复合墙板",
          "防滑防腐地板",
          "保温隔热层",
          "铝合金门窗",
        ],
      },
      {
        category: "智能系统",
        items: [
          "人体感应开关",
          "自动冲水系统",
          "空气质量监测",
          "使用人数统计",
          "远程监控平台",
        ],
      },
      {
        category: "环保配置",
        items: [
          "真空集污系统",
          "中水回用系统",
          "太阳能供电板",
          "LED节能照明",
          "垃圾分类收集",
        ],
      },
    ],
    advantages: [
      "真空集污技术，节水高达90%，环保高效",
      "智能感应无人值守，降低运营成本",
      "纳米抗菌涂层，抑菌率99%，卫生安全",
      "太阳能供电+中水回用，绿色环保",
      "适合景区、公园、市政等公共场所",
    ],
    relatedProducts: [
      { name: "集装箱建筑", slug: "container-building", image: "/images/products/container-building.jpg" },
      { name: "双层太空舱ERA-85", slug: "era-85", image: "/images/products/era-85.jpg" },
      { name: "苹果舱民宿", slug: "apple-cabin", image: "/images/products/apple-cabin.jpg" },
    ],
  },
};

export function getProductBySlug(slug: string): ProductDetailData | undefined {
  return allProducts[slug];
}

export default allProducts;
