const steps = [
  {
    number: "01",
    title: "상담 예약",
    description: "전화, 이메일, 또는 웹사이트를 통해 편하신 시간에 상담을 예약해 주세요.",
  },
  {
    number: "02",
    title: "상황 파악",
    description: "현재 상황과 필요하신 업무에 대해 자세히 듣고, 필요한 서류와 절차를 안내해 드립니다.",
  },
  {
    number: "03",
    title: "서류 준비",
    description: "필요한 서류를 함께 준비하고, 꼼꼼히 검토하여 완벽한 신청서를 작성합니다.",
  },
  {
    number: "04",
    title: "신청 및 완료",
    description: "신청서를 제출하고, 결과가 나올 때까지 진행 상황을 투명하게 공유합니다.",
  },
]

export function ProcessSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center mb-16">
          <p className="text-sage font-medium text-sm tracking-wide mb-3">상담 진행 과정</p>
          <h2 className="text-2xl md:text-3xl font-medium text-ink-black text-balance">
            상담은 어떻게 진행되나요?
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto text-pretty">
            처음이라 막막하셔도 괜찮습니다. 
            저희가 한 걸음씩 함께 걸어가겠습니다.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {/* Connector line */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-2rem)] h-px bg-border" />
              )}
              
              <div className="relative text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sage/10 border-2 border-sage/20 mb-5">
                  <span className="text-lg font-medium text-sage">{step.number}</span>
                </div>
                <h3 className="text-lg font-medium text-ink-black mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
