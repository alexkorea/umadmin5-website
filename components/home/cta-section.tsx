import Link from "next/link"

export function CTASection() {
  return (
    <section id="contact" className="py-20 md:py-28 bg-sage">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-medium text-white mb-4 text-balance">
            편하게 상담받으세요
          </h2>
          <p className="text-sage-light/90 mb-10 max-w-xl mx-auto text-pretty">
            어떤 상황이든 괜찮습니다. 부담 없이 연락 주시면 
            친절하게 안내해 드리겠습니다.
          </p>

          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto mb-12">
            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <p className="text-white font-medium mb-1">전화 상담</p>
              <p className="text-white/80 text-lg font-medium">010-8741-8450</p>
            </div>

            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10h5v-2h-5c-4.34 0-8-3.66-8-8s3.66-8 8-8 8 3.66 8 8v1.43c0 .79-.71 1.57-1.5 1.57s-1.5-.78-1.5-1.57V12c0-2.76-2.24-5-5-5s-5 2.24-5 5 2.24 5 5 5c1.38 0 2.64-.56 3.54-1.47.65.89 1.77 1.47 2.96 1.47 1.97 0 3.5-1.6 3.5-3.57V12c0-5.52-4.48-10-10-10zm0 13c-1.66 0-3-1.34-3-3s1.34-3 3-3 3 1.34 3 3-1.34 3-3 3z" />
                </svg>
              </div>
              <p className="text-white font-medium mb-1">이메일</p>
              <p className="text-white/80 text-sm">ukd1211@naver.com</p>
            </div>

            <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-sm">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-white/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <p className="text-white font-medium mb-1">블로그</p>
              <p className="text-white/80 text-sm">blog.naver.com/dreampartners123</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="tel:010-8741-8450"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-medium text-sage transition-all hover:bg-white/90 hover:shadow-lg"
            >
              지금 전화하기
            </Link>
            <Link
              href="https://blog.naver.com/dreampartners123"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              블로그 바로가기
            </Link>
          </div>

          <p className="mt-8 text-xs text-white/60">
            평일 09:00 - 18:00 | 주말 및 공휴일 휴무
          </p>
        </div>
      </div>
    </section>
  )
}
