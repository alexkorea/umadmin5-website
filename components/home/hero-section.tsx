import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-sand-beige/50 to-background">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L30 60M0 30L60 30' stroke='%23000' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
        backgroundSize: '60px 60px'
      }} />
      
      <div className="relative mx-auto max-w-6xl px-6 py-24 md:py-32 lg:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-sage font-medium text-sm tracking-wide">
                비영리법인 · 농업법인 · 비자 · 인허가 전문
              </p>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-medium text-ink-black leading-tight text-balance">
                복잡한 행정,
                <br />
                <span className="text-sage">따뜻하게</span> 해결합니다
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg text-pretty">
                처음 마주하는 행정 절차가 막막하셨나요? 
                저희가 처음부터 끝까지 함께 걸어가겠습니다.
                어려운 말 대신 쉬운 설명으로, 
                불안한 마음에는 안심을 드리겠습니다.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center rounded-full bg-sage px-8 py-3.5 text-sm font-medium text-white transition-all hover:bg-sage/90 hover:shadow-lg"
              >
                무료 상담 예약하기
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full border border-border px-8 py-3.5 text-sm font-medium text-ink-black transition-colors hover:bg-secondary"
              >
                사무소 소개 보기
              </Link>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <p className="text-2xl font-medium text-ink-black">10년+</p>
                <p className="text-xs text-muted-foreground">업력</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="text-center">
                <p className="text-2xl font-medium text-ink-black">2,000+</p>
                <p className="text-xs text-muted-foreground">상담 건수</p>
              </div>
              <div className="h-8 w-px bg-border" />
              <div className="text-center">
                <p className="text-2xl font-medium text-ink-black">98%</p>
                <p className="text-xs text-muted-foreground">고객 만족</p>
              </div>
            </div>
          </div>

          {/* Image placeholder */}
          <div className="relative hidden lg:block">
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-sage-light to-sand-beige overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-sage/10 flex items-center justify-center">
                    <svg className="w-12 h-12 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    따뜻한 상담 이미지
                  </p>
                </div>
              </div>
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 rounded-full bg-sage/10 -z-10" />
            <div className="absolute -top-4 -left-4 w-24 h-24 rounded-full bg-sand-beige -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
