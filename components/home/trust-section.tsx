const reasons = [
  {
    title: "쉬운 설명",
    description: "법률 용어, 행정 용어 대신 누구나 이해할 수 있는 쉬운 말로 설명합니다. 궁금한 점은 언제든 물어보세요.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    title: "투명한 비용",
    description: "숨겨진 비용 없이 처음부터 정확한 비용을 안내합니다. 예상치 못한 추가 비용은 없습니다.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "신속한 소통",
    description: "진행 상황을 실시간으로 공유하고, 궁금하신 점에 빠르게 답변드립니다. 기다리는 불안함이 없도록 합니다.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "풍부한 경험",
    description: "10년 이상의 경험과 2,000건 이상의 사례를 바탕으로 최적의 해결책을 제시합니다.",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
]

export function TrustSection() {
  return (
    <section className="py-20 md:py-28 bg-sage/5">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-sage font-medium text-sm tracking-wide mb-3">왜 드림파트너스인가요?</p>
            <h2 className="text-2xl md:text-3xl font-medium text-ink-black mb-6 text-balance">
              왜 금방 이해되고
              <br />
              안심이 되는가
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 text-pretty">
              행정 업무가 막막하게 느껴지는 이유는 대부분 
              낯선 용어와 복잡한 절차 때문입니다.
              저희는 그 벽을 허물고, 의뢰인 분들이 
              자신의 상황을 온전히 이해하실 수 있도록 돕습니다.
            </p>

            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-sage/10 flex items-center justify-center text-sage shrink-0">
                    {reason.icon}
                  </div>
                  <div>
                    <h3 className="font-medium text-ink-black mb-1">{reason.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial / Quote */}
          <div className="relative">
            <div className="p-8 md:p-10 rounded-2xl bg-card border border-border/50">
              <svg className="w-10 h-10 text-sage/30 mb-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
              <blockquote className="text-lg text-ink-black leading-relaxed mb-6">
                처음에는 뭐부터 해야 할지 막막했는데, 
                정말 쉽게 설명해 주시고 하나하나 챙겨주셔서 
                불안함 없이 진행할 수 있었습니다.
              </blockquote>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-sand-beige flex items-center justify-center">
                  <span className="text-sm font-medium text-muted-foreground">K</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-ink-black">K님</p>
                  <p className="text-xs text-muted-foreground">비자 연장 상담 고객</p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-sage/10 -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
