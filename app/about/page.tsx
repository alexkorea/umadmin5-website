import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

export const metadata = {
  title: "사무소소개 | 드림파트너스 행정사 사무소",
  description: "비영리법인설립, 농업법인설립, 투자·취업비자, 영주권, 행정심판, 부동산, 인허가 전문. 엄기대 행정사가 직접 상담합니다.",
}

const services = [
  {
    category: "법인 설립",
    items: ["비영리법인설립", "농업법인설립", "주식회사 설립", "유한회사 설립", "법인 변경 등기"],
  },
  {
    category: "비자·체류 업무",
    items: ["투자(D-8)", "취업(E-7)", "영주권(F-5)", "재외동포(F-4)", "비자 거절 구제"],
  },
  {
    category: "행정심판·부동산",
    items: ["행정심판 청구", "행정심판 대리", "부동산 관련 인허가", "부동산 행정업무", "각종 이의신청"],
  },
  {
    category: "인·허가 업무",
    items: ["각종 인·허가 신청", "사업자등록", "신고 업무 대행", "변경 신고", "폐업 신고"],
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-20 md:py-28 bg-gradient-to-b from-sand-beige/50 to-background">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-3xl">
              <p className="text-sage font-medium text-sm tracking-wide mb-4">사무소소개</p>
              <h1 className="text-3xl md:text-4xl font-medium text-ink-black leading-tight mb-6 text-balance">
                복잡한 행정 절차,
                <br />
                따뜻하게 함께합니다
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                드림파트너스 행정사 사무소는 비영리법인설립, 농업법인설립, 투자·취업비자, 영주권, 행정심판, 부동산, 인허가 전문 행정사사무소입니다.
                어렵고 복잡하게 느껴지는 행정 절차를 쉽고 따뜻하게 안내해 드립니다.
              </p>
            </div>
          </div>
        </section>

        {/* Representative Greeting */}
        <section className="py-20 md:py-28 bg-background">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div className="order-2 lg:order-1">
                <p className="text-sage font-medium text-sm tracking-wide mb-4">대표 인사말</p>
                <h2 className="text-2xl md:text-3xl font-medium text-ink-black mb-6 text-balance">
                  안녕하세요,
                  <br />
                  드림파트너스 행정사 사무소입니다
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed">
                  <p className="text-pretty">
                    행정 업무를 처음 접하시는 분들의 막막함을 잘 알고 있습니다.
                    낯선 용어, 복잡한 서류, 어디서부터 시작해야 할지 모르는 답답함.
                    저도 처음에는 같은 마음이었습니다.
                  </p>
                  <p className="text-pretty">
                    그래서 저희는 다르게 일합니다.
                    어려운 말 대신 쉬운 설명을, 기계적인 업무 처리 대신 
                    사람 중심의 따뜻한 상담을 약속드립니다.
                  </p>
                  <p className="text-pretty">
                    의뢰인 한 분 한 분의 상황을 꼼꼼히 살피고,
                    가장 적합한 해결책을 함께 찾아가겠습니다.
                    부담 없이 연락 주세요.
                  </p>
                </div>
                <div className="mt-8 pt-6 border-t border-border/50">
                  <p className="font-medium text-ink-black">엄기대</p>
                  <p className="text-sm text-muted-foreground">드림파트너스 행정사 사무소 대표 행정사</p>
                </div>
              </div>

              <div className="order-1 lg:order-2">
                <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-sage-light to-sand-beige overflow-hidden">
                  <img
                    src="/ceo-photo.jpg"
                    alt="엄기대 대표 행정사"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Philosophy */}
        <section className="py-20 md:py-28 bg-sand-beige/20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <p className="text-sage font-medium text-sm tracking-wide mb-4">사무소 철학</p>
              <h2 className="text-2xl md:text-3xl font-medium text-ink-black mb-6">
                저희가 일하는 방식
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-8 rounded-2xl bg-card border border-border/50">
                <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center text-sage mb-5">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-ink-black mb-3">경청합니다</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  의뢰인의 이야기를 충분히 듣고, 상황을 정확히 파악합니다.
                  빠른 처리보다 정확한 이해가 먼저입니다.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-card border border-border/50">
                <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center text-sage mb-5">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-ink-black mb-3">설명합니다</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  어려운 법률 용어 대신 쉬운 말로 설명합니다.
                  의뢰인이 자신의 상황을 온전히 이해할 수 있도록 돕습니다.
                </p>
              </div>

              <div className="p-8 rounded-2xl bg-card border border-border/50">
                <div className="w-12 h-12 rounded-xl bg-sage/10 flex items-center justify-center text-sage mb-5">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-ink-black mb-3">책임집니다</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  맡은 업무는 끝까지 책임지고 완료합니다.
                  진행 상황을 투명하게 공유하고, 결과까지 함께합니다.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Approach */}
        <section className="py-20 md:py-28 bg-background">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              <div>
                <p className="text-sage font-medium text-sm tracking-wide mb-4">실제 업무 접근 방식</p>
                <h2 className="text-2xl md:text-3xl font-medium text-ink-black mb-6 text-balance">
                  한 분 한 분의 상황에
                  <br />
                  맞춤형 솔루션을 제공합니다
                </h2>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-sage/10 flex items-center justify-center text-sage shrink-0 text-sm font-medium">
                      1
                    </div>
                    <div>
                      <h3 className="font-medium text-ink-black mb-1">철저한 사전 분석</h3>
                      <p className="text-sm text-muted-foreground">
                        의뢰인의 상황, 목표, 제약 조건을 종합적으로 분석하여 
                        최적의 방안을 수립합니다.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-sage/10 flex items-center justify-center text-sage shrink-0 text-sm font-medium">
                      2
                    </div>
                    <div>
                      <h3 className="font-medium text-ink-black mb-1">단계별 진행 안내</h3>
                      <p className="text-sm text-muted-foreground">
                        복잡한 절차를 이해하기 쉬운 단계로 나누어 설명하고,
                        각 단계마다 필요한 준비물을 미리 안내합니다.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-sage/10 flex items-center justify-center text-sage shrink-0 text-sm font-medium">
                      3
                    </div>
                    <div>
                      <h3 className="font-medium text-ink-black mb-1">꼼꼼한 서류 검토</h3>
                      <p className="text-sm text-muted-foreground">
                        작은 오류 하나가 큰 문제로 이어질 수 있기에,
                        모든 서류를 여러 번 검토하여 완벽을 기합니다.
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-sage/10 flex items-center justify-center text-sage shrink-0 text-sm font-medium">
                      4
                    </div>
                    <div>
                      <h3 className="font-medium text-ink-black mb-1">사후 관리</h3>
                      <p className="text-sm text-muted-foreground">
                        업무 완료 후에도 후속 절차나 궁금한 점에 대해
                        지속적으로 지원합니다.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-sage/10 to-sand-beige/50 overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center p-8">
                    <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
                      <div className="aspect-square rounded-xl bg-card border border-border/50 flex items-center justify-center p-4">
                        <div className="text-center">
                          <p className="text-2xl font-medium text-sage">98%</p>
                          <p className="text-xs text-muted-foreground mt-1">고객 만족</p>
                        </div>
                      </div>
                      <div className="aspect-square rounded-xl bg-card border border-border/50 flex items-center justify-center p-4">
                        <div className="text-center">
                          <p className="text-2xl font-medium text-sage">10+</p>
                          <p className="text-xs text-muted-foreground mt-1">년 경력</p>
                        </div>
                      </div>
                      <div className="aspect-square rounded-xl bg-card border border-border/50 flex items-center justify-center p-4">
                        <div className="text-center">
                          <p className="text-2xl font-medium text-sage">2000+</p>
                          <p className="text-xs text-muted-foreground mt-1">상담 건수</p>
                        </div>
                      </div>
                      <div className="aspect-square rounded-xl bg-card border border-border/50 flex items-center justify-center p-4">
                        <div className="text-center">
                          <p className="text-2xl font-medium text-sage">24h</p>
                          <p className="text-xs text-muted-foreground mt-1">빠른 응답</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-full bg-sage/10 -z-10" />
              </div>
            </div>
          </div>
        </section>

        {/* Services Summary */}
        <section className="py-20 md:py-28 bg-sand-beige/20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-center mb-16">
              <p className="text-sage font-medium text-sm tracking-wide mb-4">업무 분야</p>
              <h2 className="text-2xl md:text-3xl font-medium text-ink-black">
                전문 분야 요약
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {services.map((service, index) => (
                <div key={index} className="p-6 rounded-2xl bg-card border border-border/50">
                  <h3 className="font-medium text-ink-black mb-4 pb-3 border-b border-border/50">
                    {service.category}
                  </h3>
                  <ul className="space-y-2">
                    {service.items.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="text-sm text-muted-foreground flex items-center gap-2"
                      >
                        <span className="w-1 h-1 rounded-full bg-sage shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Office Atmosphere */}
        <section className="py-20 md:py-28 bg-background">
          <div className="mx-auto max-w-6xl px-6">
            <div className="text-center mb-16">
              <p className="text-sage font-medium text-sm tracking-wide mb-4">사무소 안내</p>
              <h2 className="text-2xl md:text-3xl font-medium text-ink-black">
                편안한 상담 공간
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="aspect-[4/3] rounded-2xl bg-sand-beige/50 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-4">
                    <svg className="w-12 h-12 mx-auto text-sage/30 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    <p className="text-xs text-muted-foreground">사무소 외관</p>
                  </div>
                </div>
              </div>
              <div className="aspect-[4/3] rounded-2xl bg-sand-beige/50 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-4">
                    <svg className="w-12 h-12 mx-auto text-sage/30 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <p className="text-xs text-muted-foreground">상담실</p>
                  </div>
                </div>
              </div>
              <div className="aspect-[4/3] rounded-2xl bg-sand-beige/50 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <div className="text-center p-4">
                    <svg className="w-12 h-12 mx-auto text-sage/30 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-xs text-muted-foreground">접근성 좋은 위치</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 rounded-2xl bg-card border border-border/50">
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-medium text-ink-black mb-4">찾아오시는 길</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    서울 중구 퇴계로324 3층(성우빌딩)
                  </p>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-sage" />
                      충무로역 인근 도보 5분
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-sage" />
                      건물 내 주차 가능 (2시간 무료)
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-medium text-ink-black mb-4">운영 시간</h3>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li className="flex justify-between">
                      <span>평일</span>
                      <span>09:00 - 18:00</span>
                    </li>
                    <li className="flex justify-between">
                      <span>점심시간</span>
                      <span>12:00 - 13:00</span>
                    </li>
                    <li className="flex justify-between">
                      <span>주말 및 공휴일</span>
                      <span>휴무</span>
                    </li>
                  </ul>
                  <p className="mt-4 text-xs text-muted-foreground">
                    * 사전 예약 시 시간 외 상담 가능
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 md:py-28 bg-sage">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-medium text-white mb-4 text-balance">
              지금 바로 상담받으세요
            </h2>
            <p className="text-sage-light/90 mb-8 max-w-lg mx-auto text-pretty">
              어떤 질문이든 괜찮습니다. 
              편하게 연락 주시면 친절하게 안내해 드리겠습니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="tel:010-8741-8450"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-medium text-sage transition-all hover:bg-white/90"
              >
                전화 상담: 010-8741-8450
              </Link>
              <Link
                href="mailto:ukd1211@naver.com"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
              >
                이메일: ukd1211@naver.com
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
