export function IntroSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-medium text-ink-black mb-6 text-balance">
            행정은 어렵지 않아야 합니다
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
            비자 연장, 체류자격 변경, 법인 설립... 
            처음 겪는 일들은 누구에게나 어렵습니다. 
            저희는 그 어려움을 잘 알기에, 한 분 한 분의 상황을 
            꼼꼼히 살피고 가장 쉬운 말로 설명해 드립니다.
          </p>
          <p className="text-lg text-muted-foreground leading-relaxed mt-4 text-pretty">
            단순히 서류를 대신 작성하는 것이 아니라, 
            의뢰인이 자신의 상황을 온전히 이해하고 
            안심할 수 있도록 돕는 것이 저희의 역할입니다.
          </p>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8 mt-16">
          <div className="text-center p-8 rounded-2xl bg-sand-beige/30 border border-border/50">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-sage/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-ink-black mb-2">신뢰</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              정확한 법률 지식과 풍부한 경험을 바탕으로 
              믿을 수 있는 서비스를 제공합니다
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-sand-beige/30 border border-border/50">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-sage/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-ink-black mb-2">따뜻함</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              기계적인 업무 처리가 아닌, 
              사람 중심의 따뜻한 상담을 약속합니다
            </p>
          </div>

          <div className="text-center p-8 rounded-2xl bg-sand-beige/30 border border-border/50">
            <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-sage/10 flex items-center justify-center">
              <svg className="w-7 h-7 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-ink-black mb-2">신속</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              체계적인 업무 프로세스로 
              빠르고 정확한 결과를 제공합니다
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
