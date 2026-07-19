export interface CaseDetailData {
  title: string;
  location: string;
  scale: string;
  products: string[];
  year: string;
  category: string;
  image: string;
  challenge: string;
  solution: string;
  result: string;
  images: string[];
  video?: string;
}

const allCases: Record<string, CaseDetailData> = {
  // === 特色民宿 ===
  "shanxi-que-building": {
    title: "阿坝州桃坪崖上星河",
    location: "阿坝317线上",
    scale: "36套",
    products: ["定制尺寸太空舱36套"],
    year: "2024",
    category: "特色民宿",
    image: "/images/cases/yashangxinghe.jpg",
    challenge: "本项目坐落于桃坪羌寨山崖之上，依托山地地势依山而建，场地紧邻羌寨古建筑群落，山地施工条件受限，传统土建施工周期漫长，且新建建筑极易与原生古寨风貌产生视觉割裂，项目落地难度较大。",
    solution: "四川乐巢采用定制尺寸太空舱，工厂预制生产后现场快速安装。太空舱的现代科技感与环境形成对比，既丰富了住宿选择，又通过精心布局避免了与古建筑的视觉冲突。",
    result: "悬崖依山搭建，270° 观雪山峡谷，躺卧看星空，入住率常年保持在85%以上，游客满意度达96%。独特的太空舱住宿体验在社交媒体上引发广泛传播，为民宿带来了大量年轻游客。",
    images: ["/images/cases/yashangxinghe.jpg", "/images/products/era-85.jpg", "/images/products/apple-cabin.jpg"],
  },

  "xinjiang-zhaosu": {
    title: "新疆昭苏、那拉提高山民宿",
    location: "新疆伊犁",
    scale: "100套",
    products: ["太空舱75套", "木屋25套"],
    year: "2025",
    category: "特色民宿",
    image: "/images/cases/zhaosu.jpg",
    challenge: "项目位于海拔2000米以上的高原地区，冬季气温低至-25°C，常年大风，施工条件极为恶劣。传统建筑方式难以适应极端气候，且施工周期长、成本高。客户需要在6个月内完成100套民宿建设并投入运营。",
    solution: "四川乐巢采用太空舱和装配式木屋组合方案。产品工厂预制时针对高原环境进行了特殊加固：保温层加厚至200mm，窗户采用三层中空Low-E玻璃，HVAC系统升级为超低温热泵。现场采用模块化吊装方式，减少高空作业时间，仅45天完成全部安装调试。",
    result: "项目成功应对了极端气候考验，冬季室内恒温22°C以上，保温效果远超传统建筑。建成运营首年入住率78%，夏季旺季一房难求。该项目成为新疆高原装配式建筑的标杆案例。",
    images: ["/images/cases/zhaosu.jpg", "/images/products/era-85.jpg", "/images/products/wood-cabin.jpg"],
    video: "/videos/shanyuxingkong.mp4",
  },

 "chengdu-luhu": {
  title: "成都麓湖水上民宿集群",
  location: "四川成都双流区",
  scale: "25套",
  products: ["船屋", "太空舱"],
  year: "2025",
  category: "特色民宿",
  image: "/images/cases/shuangliuluhu.jpg",
  challenge: "麓湖水城是成都高端水上生活社区，客户希望打造25套水上民宿，要求既能体现水岸生活的浪漫情调，又要确保安全性和舒适度。项目面临水域环境特殊、浮体结构技术要求高的难点。",
  solution: "四川乐巢创新采用船屋+太空舱组合方案。船屋采用专业浮筒底座和防腐钢结构，配备完整的供水供电系统和污水处理装置。太空舱布置于湖岸平台上，与船屋隔岸相望，形成动静结合的滨水旅居场景。",
  result: "麓湖水上民宿成为成都市旅游新地标，周末和节假日入住率超过90%。独特的水上住宿体验在社交媒体引发广泛传播。项目也验证了装配式建筑在水域场景落地的可行性。",
  images: ["/images/cases/shuangliuluhu.jpg", "/images/products/houseboat.jpg", "/images/products/era-85.jpg"],
  video:"/videos/WeChat_20241112190623.mp4"
},

  "gansu-yellow-river": {
    title: "甘肃白银黄河湾宿集",
    location: "甘肃白银水川镇",
    scale: "113套",
    products: ["太空舱", "苹果舱", "星空房"],
    year: "2025",
    category: "特色民宿",
    image: "/images/cases/baiyin.jpg",
    challenge: "项目位于黄河岸边，客户希望打造西北地区的星空主题民宿集群。当地气候干燥、温差大、风沙多，对建筑的密封性和耐久性提出了很高要求。同时要充分利用开阔视野和星空资源。",
    solution: "四川乐巢采用太空舱+星空房组合方案。太空舱配备全景天窗，住客躺在床上即可观星。星空房采用360°透明设计，提供沉浸式星空体验。产品外壳采用防风沙涂层，密封性能达到IP65级别，HVAC系统适应大温差环境。",
    result: "黄河湾宿集成为西北地区知名的观星胜地，星空房成为社交媒体爆款产品。项目年均入住率72%，观星季（9月-次年3月）入住率超过90%。该项目还带动了当地天文科普旅游发展。",
    images: ["/images/cases/baiyin.jpg", "/images/products/star-dome.jpg", "/images/products/era-85.jpg"],
  },

  "shenmuling-pasture": {
    title: "墨居无季牧场神木垒",
    location: "四川雅安神木垒",
    scale: "20亩",
    products: ["太空舱", "苹果舱"],
    year: "2025",
    category: "特色民宿",
    image: "/images/cases/mojuwuji.jpg",
    challenge: "项目位于海拔3000米的高山牧场，周围是原始森林和雪山，生态环境极其脆弱。客户希望建设高端野奢民宿，同时必须确保对自然环境零破坏，并应对高海拔地区的低氧、低温、强紫外线等极端条件。",
    solution: "四川乐巢采用太空舱+苹果舱组合方案，全部产品在工厂预制完成，现场采用吊装方式，地面不做硬化处理，使用可拆卸地锚固定。针对高海拔环境进行了特殊定制：增加供氧系统接口、紫外线防护涂层、加厚保温层。",
    result: "项目成为川西高原野奢民宿的标杆，入住率常年保持在80%以上。独特的「太空舱+雪山牧场」组合在社交媒体上成为热门话题，吸引了大量高端游客。项目获得「最佳生态民宿设计奖」。",
    images: ["/images/cases/mojuwuji.jpg", "/images/products/era-85.jpg", "/images/products/apple-cabin.jpg"],
  },

  // === 商用体系 ===
  "yibin-sales-center": {
    title: "温江蓉海西悦华府售楼部",
    location: "温江永文路",
    scale: "1000㎡",
    products: ["售楼部"],
    year: "2020",
    category: "商用体系",
    image: "/images/cases/wenjiangxiyuehuafu.png",
    challenge: "温江蓉海西悦华府内建设临时售楼部，要求建筑与公园环境协调、施工不能破坏湿地生态、且需要快速投入使用。传统建筑方式审批周期长、对环境破坏大。",
    solution: "四川乐巢采用定制方案。苹果舱作为接待展示区，集装箱作为办公区。全部产品采用架空设计，不破坏地面植被。外观设计融入湿地元素，与公园环境和谐统一。",
    result: "项目从签约到交付仅用15天，创下地产售楼部建设速度纪录。独特的苹果舱造型成为湿地公园的景观亮点，吸引了大量市民前来参观。项目结束后可整体搬迁至下一个楼盘重复使用。",
    images: ["/images/cases/wenjiangxiyuehuafu.png", "/images/products/apple-cabin.jpg", "/images/products/container-building.jpg"],
  },

  "chengdu-coffee": {
    title: "昭通洒渔河太空舱营地",
    location: "云南昭通",
    scale: "30套",
    products: ["双层太空舱", "单层太空舱"],
    year: "2024",
    category: "特色民宿",
    image: "/images/cases/yunnansayucun.jpg",
    challenge: "项目坐落于云南昭通昭阳区洒渔镇巡龙村，坐拥洒渔河烟柳画廊与万亩苹果园生态景观，土地规划面积有限，想要提升客房体量、拉高坪效收益，但传统砖混建房审批流程繁琐、土建施工周期漫长，果园临河地块施工条件受限；同时客户希望在有限场地内最大化住宿床位，打造差异化网红打卡民宿，单层舱体无法满足高密度客房布局需求，急需定制化装配式住宿产品破解用地与扩容难题。",
    solution: "针对客户增加客房数量、节约场地空间、缩短落地工期的核心诉求，我司专项定制生产10 台双层结构太空舱。全部舱体在工厂完成预制加工、硬装布线与内饰装配，成品运输至项目现场后仅需完成地基固定与管线接驳即可完成安装。",
    result: "双层设计上下分层设置独立客房，单台舱体可实现双客房配置，在不额外征用大片土地的前提下，直接翻倍客房供给；舱体现代简约外观适配河畔烟柳、田园果园的自然环境，全景观景面可将河景、果林风光引入室内，和周边漂流、烧烤、露营业态形成完整度假闭环，同时装配式建造大幅简化施工流程，规避传统土建报批难、扬尘施工破坏果园生态等问题。",
    images: ["/images/cases/yunnansayucun.jpg", "/images/products/11m5.jpg"],
  },

  "yueyang-5g": {
    title: "湖南岳阳5G智慧公交车站",
    location: "湖南岳阳",
    scale: "30套",
    products: ["智慧驿站", "5G设备舱"],
    year: "2025",
    category: "市政配套",
    image: "/images/cases/municipal-5g-station.jpg",
    challenge: "岳阳市希望建设一批集5G通信、智能候车、便民服务于一体的智慧公交车站。要求产品具有科技感外观、集成5G基站设备、配备智能候车设施，且能够快速批量部署。",
    solution: "四川乐巢采用智慧驿站+5G设备舱组合方案。智慧驿站配备LED信息屏、USB充电、免费WiFi、智能空调候车区。5G设备舱集成通信设备和供电系统。外观采用流线型设计，充满科技感。",
    result: "30套智慧公交站在1个月内全部部署完成。市民满意度调查显示，95%的受访市民认为智慧公交站提升了出行体验。项目获得「智慧城市创新应用奖」，成为湖南省5G智慧交通示范项目。",
    images: ["/images/cases/municipal-5g-station.jpg", "/images/products/smart-restroom.jpg"],
    video: "/videos/yueyanggongjiaozhan.mp4",
  },

  // === 市政配套 ===
  "panda-base": {
    title: "成都熊猫基地游客中心",
    location: "四川成都",
    scale: "300㎡",
    products: ["集装箱", "木屋"],
    year: "2025",
    category: "市政配套",
    image: "/images/cases/xiongmaojiedai.jpg",
    challenge: "成都熊猫基地游客中心需要扩容，但景区内有严格的生态保护要求，不允许大规模土建施工。要求新建设施与景区风格协调、施工过程不能破坏植被、且工期必须在旅游淡季内完成。",
    solution: "四川乐巢采用模块化装配式建筑方案，使用集装箱和木屋组合，全部工厂预制后现场吊装。建筑采用架空设计，不破坏地面植被。外观设计融入熊猫元素，与景区风格完美统一。",
    result: "项目在30天内完成交付，施工期间对景区运营零影响。游客中心成为景区新亮点，年接待游客超过50万人次。项目获得「绿色建筑施工示范项目」称号，被多个生态景区借鉴。",
    images: ["/images/cases/xiongmaojiedai.jpg", "/images/products/container-building.jpg", "/images/products/wood-cabin.jpg"],
  },

  "ganzi-emergency": {
    title: "色达牧星空野奢酒店",
    location: "色达佛学院对面",
    scale: "太空舱27套、苹果舱10套",
    products: ["太空舱", "苹果舱"],
    year: "2024",
    category: "特色民宿",
    image: "/images/cases/seda.jpg",
    challenge: "本项目坐落于色达五明佛学院正对面高地，海拔超3700米，常年大风低温、昼夜温差极大，传统砖混建筑施工难度高、保温防冻工艺复杂，土建施工周期漫长；项目地块为坡地草原地貌，大型土建机械进场作业不便，大规模开挖施工易破坏高原原生生态，环保管控要求严苛；景区民宿竞争密集，需要打造高颜值网红房型，兼顾观景视野、入住舒适度与打卡属性，快速形成线上传播热度，抢占川西文旅客流。",
    solution: "四川乐巢根据项目观景需求与高原工况，搭配**27 套太空舱 + 10 套苹果舱**组合装配式民宿产品，整套舱体全部在工厂完成一体化预制生产。舱体采用加厚保温结构、抗风防腐航空级框架，出厂预装制氧系统、地暖、加湿、隔音全套设施，适配色达高寒缺氧气候，运抵现场仅需地基固定、水电接驳即可完成安装，无需现场大规模装修施工；太空舱大面积全景落地玻璃窗，270° 无遮挡直面佛学院红城全景，躺卧即可观赏日落、星空与晨雾，主打科技感网红观景房型。",
    result: "打造色达佛学院片区头部网红旅居 IP，客房观景优势突出，线上引流能力强劲；装配式施工贴合生态与规划管控要求，顺利纳入当地文旅重点项目；带动本地就业与周边文旅业态发展，模块化产品可灵活搬迁复用，大幅降低项目长期运营与改造成本。",
    images: ["/images/cases/seda.jpg", "/images/cases/11m5.jpg", "/images/products/container-building.jpg"],
  },

  // === 乡村振兴 ===
  "ningnan-rural": {
    title: "金沙福市",
    location: "四川宁南县",
    scale: "2000m²",
    products: ["集装箱"],
    year: "2025",
    category: "乡村振兴",
    image: "/images/cases/rural-revitalization.jpg",
    challenge: "宁南县政府打造金沙福市夜间商业街，利用闲置地块建设综合性消费帮扶夜市，带动农特产品外销与乡村经济增收；传统永久建筑报批施工慢、不可迁移、布局固定，无法满足快速开业、临时用地、灵活招商的核心诉求。",
    solution: "整体采用模块化集装箱商铺搭建集市商业街，工厂预制生产、现场吊装拼接，可自由组合分区、随时搬迁调整；统一外立面亮化设计，打造网红商业街区，适配多业态分区经营。",
    result: "极速完工投入运营，规范市集经营环境；百余商户入驻，定向帮扶农户摊位，搭建产销一体化平台；打造县域夜间文旅消费地标，拉动城市内需，轻量化可拆解模式适配临时用地规划，长效助力地方乡村振兴与消费帮扶工作。",
    images: ["/images/cases/rural-revitalization.jpg", "/images/products/apple-cabin.jpg", "/images/products/wood-cabin.jpg"],
    video:"/videos/jinshafushi.mp4"
  },

  "tibet-relocation": {
    title: "西藏灾后重建异地搬迁项目",
    location: "西藏那曲市比如县",
    scale: "500套",
    products: ["装配式房屋", "集装箱"],
    year: "2024",
    category: "乡村振兴",
    image: "/images/cases/xizang.jpg",
    challenge: "那曲市发生地震后，需要在短时间内为500户受灾群众建设安置住房。项目位于海拔4500米的高原，冬季气温低至-30°C，施工条件极其恶劣，且建材运输困难。",
    solution: "四川乐巢紧急响应，采用装配式房屋方案，产品在成都工厂预制完成后通过冷链运输至灾区。针对极端高原环境，进行了特殊设计：加厚保温层、超低温供暖系统、抗风雪结构加固。现场采用模块化快速组装。",
    result: "项目在30天内完成500套安置房交付，创造了高原地区应急建房的速度纪录。安置房经受住了-30°C的严寒考验，室内温度保持在18°C以上。项目获得「抗震救灾先进集体」表彰。",
    images: ["/images/cases/xizang.jpg", "/images/products/wood-cabin.jpg", "/images/products/container-building.jpg"],
  },

  // === 海外项目 ===
  "maldives-resort": {
    title: "马尔代夫图杜岛度假村",
    location: "马尔代夫图杜岛",
    scale: "20套",
    products: ["太空舱", "船屋"],
    year: "2025",
    category: "海外项目",
    image: "/images/cases/maerdaifu.jpg",
    challenge: "马尔代夫客户希望在图杜岛建设高端度假村，要求建筑能够抵御海岛高盐高湿环境、抗台风12级、且不能破坏珊瑚礁和海滩生态。同时要体现科技感与热带风情的融合。",
    solution: "四川乐巢采用太空舱+船屋组合方案。太空舱布置在沙滩区域，船屋漂浮在水面上。全部产品采用海洋级防腐材料和防盐雾涂层，结构按照12级抗风标准设计。浮体系统经过专业计算，确保在风浪中稳定安全。",
    result: "度假村成为马尔代夫最具科技感的度假目的地之一，太空舱「未来水上屋」概念在国际旅游媒体获得广泛报道。项目验证了中国装配式建筑在海外高端旅游市场的竞争力，带动了更多海外订单。",
    images: ["/images/cases/maerdaifu.jpg", "/images/products/era-85.jpg", "/images/products/houseboat.jpg"],
  },

  "overseas-summary": {
    title: "海外项目集锦",
    location: "马尔代夫、安哥拉、乌兹别克斯坦、老挝、印度、日本等",
    scale: "多项",
    products: ["太空舱", "苹果舱", "智慧驿站", "集装箱"],
    year: "2019-2026",
    category: "海外项目",
    image: "/images/cases/maldives-resort.jpg",
    challenge: "公司业务已辐射至「一带一路」沿线多个国家，包括马尔代夫、安哥拉、乌兹别克斯坦、老挝、印度、日本等。每个国家都有不同的气候条件、建筑标准和审批流程，需要针对性的产品定制和本地化服务。",
    solution: "四川乐巢针对每个海外项目组建专项团队，进行深入的现场勘察和需求分析。产品根据当地气候和文化特点进行定制设计，如热带地区增加防腐蚀涂层、高寒地区增强保温系统。同时与本地合作伙伴建立联合服务体系。",
    result: "海外项目累计超过30个，涵盖文旅、农旅、市政配套、应急安置等多个领域。马尔代夫项目成为公司海外业务的标杆案例，带动了更多「一带一路」沿线国家的合作。公司已成为中国装配式建筑出海的重要力量。",
    images: ["/images/cases/maldives-resort.jpg", "/images/products/era-85.jpg", "/images/products/smart-restroom.jpg"],
  },
};

export function getCaseBySlug(slug: string): CaseDetailData | undefined {
  return allCases[slug];
}

export function getCasesByCategory(category: string): CaseDetailData[] {
  if (category === "全部") return Object.values(allCases);
  return Object.values(allCases).filter((c) => c.category === category);
}

export function getAllCategories(): string[] {
  return ["全部", "特色民宿", "商用体系", "市政配套", "乡村振兴", "海外项目"];
}

export default allCases;
