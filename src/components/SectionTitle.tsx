interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
}

export default function SectionTitle({ title, subtitle, centered = true, light = false }: SectionTitleProps) {
  return (
    <div className={`mb-8 md:mb-12 ${centered ? "text-center" : ""}`}>
      <h2
        className={`text-xl sm:text-2xl md:text-4xl font-bold mb-3 md:mb-4 ${light ? "text-white" : ""}`}
        style={!light ? { color: "#1A3C5E" } : {}}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-sm sm:text-base md:text-lg max-w-3xl ${centered ? "mx-auto" : ""} ${light ? "text-gray-300" : "text-[#666666]"}`}
        >
          {subtitle}
        </p>
      )}
      <div className={`mt-3 md:mt-4 flex ${centered ? "justify-center" : ""}`}>
        <div className="w-12 md:w-16 h-1 rounded-full" style={{ backgroundColor: "#6AA84F" }} />
      </div>
    </div>
  );
}
