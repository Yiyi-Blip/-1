import PageHeader from "../components/PageHeader";
import { useScrollAnimation } from "../hooks/useScrollAnimation";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
  {
    icon: MapPin,
    title: "公司地址",
    content: "四川省成都市大邑县",
    detail: "距成都市区45公里，距双流国际机场50公里，成温邛高速旁",
  },
  {
    icon: Phone,
    title: "联系电话",
    content: "18011413270",
    detail: "周一至周六 9:00-18:00",
  },
  {
    icon: Mail,
    title: "电子邮箱",
    content: "contact@lechaojianzhu.com",
    detail: "我们将在24小时内回复您的邮件",
  },
  {
    icon: Clock,
    title: "工作时间",
    content: "周一至周六 9:00-18:00",
    detail: "节假日请提前联系预约",
  },
];

export default function Contact() {
  return (
    <div>
      <PageHeader
        title="联系我们"
        subtitle="期待与您的合作，让我们共同创造精彩的装配式项目"
        breadcrumbs={[{ label: "联系我们" }]}
      />

      {/* Contact Info Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <InfoCard key={info.title} info={info} delay={index * 100} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section-padding" style={{ backgroundColor: "#F8F9FA" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Form - Jinshuju Embed */}
            <AnimatedSection>
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold mb-2" style={{ color: "#1A3C5E" }}>
                  在线咨询
                </h2>
                <p className="text-[#666666] mb-6">
                  填写以下信息，我们的专业顾问将在24小时内与您联系
                </p>
                <div className="rounded-xl overflow-hidden" style={{ border: "1px solid #E5E7EB" }}>
                  <iframe
                    id="goldendata_form_M1YIE0"
                    src="https://b7q2jit1.jsjform.com/f/M1YIE0?background=white&banner=show&inner_redirect=false&embedded=true"
                    width="100%"
                    height="1051"
                    frameBorder={0}
                    allowTransparency
                    scrolling="auto"
                    title="在线咨询表单"
                    className="w-full"
                  />
                </div>
              </div>
            </AnimatedSection>

            {/* Map & Transport */}
            <AnimatedSection delay={100}>
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h3 className="text-xl font-bold mb-4" style={{ color: "#1A3C5E" }}>
                    交通指引
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3">
                      <div
                        className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                        style={{ backgroundColor: "#6AA84F" }}
                      >
                        1
                      </div>
                      <div>
                        <div className="font-medium">成都市区出发</div>
                        <div className="text-sm text-[#666666]">
                          经成温邛高速，约45分钟车程
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div
                        className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                        style={{ backgroundColor: "#6AA84F" }}
                      >
                        2
                      </div>
                      <div>
                        <div className="font-medium">双流国际机场</div>
                        <div className="text-sm text-[#666666]">
                          经机场高速转成温邛高速，约50分钟车程
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div
                        className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold"
                        style={{ backgroundColor: "#6AA84F" }}
                      >
                        3
                      </div>
                      <div>
                        <div className="font-medium">高铁出行</div>
                        <div className="text-sm text-[#666666]">
                          成都西站乘高铁至大邑站，约20分钟
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="rounded-2xl overflow-hidden shadow-xl h-64 flex items-center justify-center"
                  style={{ backgroundColor: "#1A3C5E10" }}
                >
                  <div className="text-center">
                    <MapPin size={48} className="mx-auto mb-3" style={{ color: "#1A3C5E" }} />
                    <p className="font-medium" style={{ color: "#1A3C5E" }}>
                      四川省成都市大邑县
                    </p>
                    <p className="text-sm text-[#666666] mt-1">
                      成温邛高速旁
                    </p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
}

function InfoCard({
  info,
  delay,
}: {
  info: (typeof contactInfo)[0];
  delay: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className="p-6 rounded-xl border text-center hover:shadow-lg transition-all"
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
        <info.icon size={24} style={{ color: "#6AA84F" }} />
      </div>
      <h3 className="font-bold mb-1" style={{ color: "#1A3C5E" }}>
        {info.title}
      </h3>
      <p className="font-medium mb-1">{info.content}</p>
      <p className="text-xs text-[#666666]">{info.detail}</p>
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
