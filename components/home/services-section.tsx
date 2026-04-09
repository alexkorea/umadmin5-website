import Link from "next/link"

const services = [
  {
    title: "법인 설립",
    description: "비영리법인, 농업법인 등 법인 설립 절차를 처음부터 끝까지 함께합니다.",
    items: ["비영리법인설립", "농업법인설립", "주식회사 설립", "유한회사 설립"],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    title: "비자·체류 업무",
    description: "투자, 취업, 영주권, 재외동포 비자 등 외국인 체류와 관련된 모든 행정 업무를 지원합니다.",
    items: ["투자(D-8)", "취업(E-7)", "영주권(F-5)", "재외동포(F-4)"],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
      </svg>
    ),
  },
  {
    title: "행정심판·부동산",
    description: "행정심판 청구 및 대리, 부동산 관련 행정업무를 전문적으로 처리합니다.",
    items: ["행정심판 청구", "행정심판 대리", "부동산 인허가", "각종 이의신청"],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
      </svg>
    ),
  },
  {
    title: "인·허가 업무",
    description: "사업 운영에 필요한 각종 인·허가 신청을 대행합니다.",
    items: ["각종 인·허가 신청", "사업자등록", "신고 업무 대행", "변경 신고"],
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 md:py-28 bg-sand-beige/20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <p className="text-sage font-medium text-sm tracking-wide mb-3">주요 업무 분야</p>
          <h2 className="text-2xl md:text-3xl font-medium text-ink-black text-balance">
            어떤 도움이 필요하신가요?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border/50 hover:border-sage/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-xl bg-sage/10 flex items-center justify-center text-sage shrink-0 group-hover:bg-sage group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-medium text-ink-black mb-2">{service.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <ul className="grid grid-cols-2 gap-2">
                    {service.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="text-xs text-muted-foreground flex items-center gap-1.5"
                      >
                        <span className="w-1 h-1 rounded-full bg-sage" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-sm font-medium text-sage hover:text-sage/80 transition-colors"
          >
            모든 업무 분야 보기
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
