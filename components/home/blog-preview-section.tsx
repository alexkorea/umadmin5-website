import Link from "next/link"

const posts = [
  {
    title: "2024년 E-7 비자 변경 사항 정리",
    excerpt: "올해 변경된 E-7 비자 관련 주요 사항과 신청 시 주의할 점을 정리했습니다.",
    category: "비자 정보",
    date: "2024.03.15",
    slug: "#",
  },
  {
    title: "외국인 법인 설립 시 자주 묻는 질문",
    excerpt: "외국인이 한국에서 법인을 설립할 때 자주 문의하시는 내용을 정리했습니다.",
    category: "법인 설립",
    date: "2024.03.10",
    slug: "#",
  },
  {
    title: "체류자격 변경 시 필요한 서류 체크리스트",
    excerpt: "체류자격 변경 신청 전 반드시 확인해야 할 서류 목록을 안내합니다.",
    category: "체류 정보",
    date: "2024.03.05",
    slug: "#",
  },
]

export function BlogPreviewSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <p className="text-sage font-medium text-sm tracking-wide mb-2">블로그</p>
            <h2 className="text-2xl md:text-3xl font-medium text-ink-black">
              알아두면 좋은 정보
            </h2>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-medium text-sage hover:text-sage/80 transition-colors"
          >
            모든 글 보기
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <Link
              key={index}
              href={post.slug}
              className="group block p-6 rounded-2xl bg-card border border-border/50 hover:border-sage/30 hover:shadow-lg transition-all duration-300"
            >
              <div className="aspect-[16/10] rounded-xl bg-sand-beige/50 mb-5 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-sage/30" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                </div>
              </div>
              <span className="inline-block px-2.5 py-1 rounded-full bg-sage/10 text-sage text-xs font-medium mb-3">
                {post.category}
              </span>
              <h3 className="text-base font-medium text-ink-black mb-2 group-hover:text-sage transition-colors line-clamp-2">
                {post.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3">
                {post.excerpt}
              </p>
              <p className="text-xs text-muted-foreground">{post.date}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
