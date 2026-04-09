import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

export const metadata = {
  title: "블로그 | 드림파트너스 행정사 사무소",
  description: "외국인 체류, 비자, 법인설립에 관한 유용한 정보와 최신 소식을 전해드립니다.",
}

const categories = [
  { name: "전체", slug: "all", count: 12 },
  { name: "비자 정보", slug: "visa", count: 5 },
  { name: "법인 설립", slug: "corporate", count: 3 },
  { name: "체류 정보", slug: "residence", count: 2 },
  { name: "공지사항", slug: "notice", count: 2 },
]

const featuredPost = {
  title: "2024년 외국인 비자 정책 주요 변경사항 총정리",
  excerpt: "올해 변경된 외국인 비자 관련 주요 정책과 신청 시 주의해야 할 사항들을 종합적으로 정리했습니다. E-7, F-2, F-5 비자를 중심으로 변경된 내용을 확인해 보세요.",
  category: "비자 정보",
  date: "2024.03.20",
  slug: "#",
  readTime: "8분",
}

const posts = [
  {
    title: "E-7 비자 신청 시 자주 하는 실수 5가지",
    excerpt: "E-7 비자 신청에서 흔히 발생하는 실수와 이를 피하는 방법을 안내합니다.",
    category: "비자 정보",
    date: "2024.03.15",
    slug: "#",
    readTime: "5분",
  },
  {
    title: "외국인 법인 설립 완벽 가이드",
    excerpt: "외국인이 한국에서 법인을 설립할 때 알아야 할 모든 것을 정리했습니다.",
    category: "법인 설립",
    date: "2024.03.10",
    slug: "#",
    readTime: "10분",
  },
  {
    title: "체류자격 변경 시 필요한 서류 체크리스트",
    excerpt: "체류자격 변경 신청 전 반드시 확인해야 할 서류 목록을 안내합니다.",
    category: "체류 정보",
    date: "2024.03.05",
    slug: "#",
    readTime: "4분",
  },
  {
    title: "F-2 비자에서 F-5 비자로 변경하는 방법",
    excerpt: "거주(F-2) 비자에서 영주(F-5) 비자로 변경하기 위한 조건과 절차를 설명합니다.",
    category: "비자 정보",
    date: "2024.02.28",
    slug: "#",
    readTime: "6분",
  },
  {
    title: "2024년 사무소 운영 시간 변경 안내",
    excerpt: "고객 편의를 위해 상담 시간이 변경되었습니다. 새로운 운영 시간을 확인해 주세요.",
    category: "공지사항",
    date: "2024.02.20",
    slug: "#",
    readTime: "2분",
  },
  {
    title: "외국인 사업자등록 시 필요한 서류",
    excerpt: "외국인이 한국에서 사업자등록을 할 때 준비해야 할 서류를 안내합니다.",
    category: "법인 설립",
    date: "2024.02.15",
    slug: "#",
    readTime: "5분",
  },
  {
    title: "결혼비자(F-6) 신청 절차 안내",
    excerpt: "한국인과 결혼한 외국인의 결혼비자 신청 절차와 필요 서류를 설명합니다.",
    category: "비자 정보",
    date: "2024.02.10",
    slug: "#",
    readTime: "7분",
  },
  {
    title: "재입국 허가 신청 방법과 주의사항",
    excerpt: "장기 출국 시 필요한 재입국 허가 신청 방법과 주의해야 할 점을 안내합니다.",
    category: "체류 정보",
    date: "2024.02.05",
    slug: "#",
    readTime: "4분",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 md:py-20 bg-gradient-to-b from-sand-beige/50 to-background">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl">
              <p className="text-sage font-medium text-sm tracking-wide mb-4">블로그</p>
              <h1 className="text-3xl md:text-4xl font-medium text-ink-black leading-tight mb-4 text-balance">
                알아두면 좋은 정보
              </h1>
              <p className="text-muted-foreground text-pretty">
                비자, 체류, 법인설립에 관한 유용한 정보와 최신 소식을 전해드립니다.
                어려운 내용도 쉽게 풀어서 설명합니다.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section className="border-b border-border/50 bg-background sticky top-16 z-40">
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex gap-2 py-4 overflow-x-auto scrollbar-hide">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    index === 0
                      ? "bg-sage text-white"
                      : "bg-secondary text-muted-foreground hover:bg-sage/10 hover:text-sage"
                  }`}
                >
                  {category.name}
                  <span className="ml-1.5 text-xs opacity-70">({category.count})</span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Post */}
        <section className="py-12 bg-background">
          <div className="mx-auto max-w-6xl px-6">
            <Link href={featuredPost.slug} className="group block">
              <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8 rounded-2xl bg-sage/5 border border-sage/10 hover:border-sage/30 transition-all">
                <div className="aspect-[16/10] rounded-xl bg-sand-beige/50 overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center p-4">
                      <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-sage/10 flex items-center justify-center">
                        <svg className="w-8 h-8 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <p className="text-xs text-muted-foreground">Featured Article</p>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-2.5 py-1 rounded-full bg-sage/10 text-sage text-xs font-medium">
                      {featuredPost.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{featuredPost.date}</span>
                    <span className="text-xs text-muted-foreground">· {featuredPost.readTime} 읽기</span>
                  </div>
                  <h2 className="text-xl md:text-2xl font-medium text-ink-black mb-3 group-hover:text-sage transition-colors text-balance">
                    {featuredPost.title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-4 text-pretty">
                    {featuredPost.excerpt}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-medium text-sage group-hover:gap-3 transition-all">
                    자세히 읽기
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-12 pb-20 md:pb-28 bg-background">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post, index) => (
                <Link
                  key={index}
                  href={post.slug}
                  className="group block p-5 rounded-2xl bg-card border border-border/50 hover:border-sage/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="aspect-[16/10] rounded-xl bg-sand-beige/30 mb-4 overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center">
                      <svg className="w-10 h-10 text-sage/20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-2 py-0.5 rounded-full bg-sage/10 text-sage text-xs font-medium">
                      {post.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{post.readTime} 읽기</span>
                  </div>
                  <h3 className="font-medium text-ink-black mb-2 group-hover:text-sage transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3">
                    {post.excerpt}
                  </p>
                  <p className="text-xs text-muted-foreground">{post.date}</p>
                </Link>
              ))}
            </div>

            {/* Load More */}
            <div className="text-center mt-12">
              <button className="inline-flex items-center justify-center rounded-full border border-border px-8 py-3 text-sm font-medium text-ink-black transition-colors hover:bg-secondary hover:border-sage/30">
                더 보기
              </button>
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 md:py-20 bg-sand-beige/30 border-t border-border/50">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-xl md:text-2xl font-medium text-ink-black mb-3">
                유용한 정보를 이메일로 받아보세요
              </h2>
              <p className="text-muted-foreground mb-6">
                비자, 체류, 법인설립 관련 최신 정보를 정기적으로 보내드립니다.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="이메일 주소"
                  className="flex-1 px-4 py-3 rounded-full border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-sage/30 focus:border-sage"
                />
                <button className="px-6 py-3 rounded-full bg-sage text-white text-sm font-medium hover:bg-sage/90 transition-colors">
                  구독하기
                </button>
              </div>
              <p className="mt-4 text-xs text-muted-foreground">
                언제든 구독을 취소하실 수 있습니다.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
