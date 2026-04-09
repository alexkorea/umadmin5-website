import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-sand-beige/30">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-8 w-8 rounded-full bg-sage flex items-center justify-center">
                <span className="text-white text-sm font-medium">드</span>
              </div>
              <span className="text-lg font-medium text-ink-black">드림파트너스 행정사 사무소</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              비영리법인설립, 농업법인설립, 투자·취업비자, 영주권, 행정심판, 부동산, 인허가 전문.
              엄기대 행정사가 직접 상담합니다.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-medium text-ink-black mb-4">바로가기</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-sage transition-colors">
                  홈
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-muted-foreground hover:text-sage transition-colors">
                  사무소소개
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-sm text-muted-foreground hover:text-sage transition-colors">
                  블로그
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-medium text-ink-black mb-4">연락처</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>서울 중구 퇴계로324 3층(성우빌딩)</li>
              <li>전화: 010-8741-8450</li>
              <li>이메일: ukd1211@naver.com</li>
              <li className="pt-2">
                <span className="text-xs">
                  평일 09:00 - 18:00
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
              © 2024 드림파트너스 행정사 사무소. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-xs text-muted-foreground hover:text-sage transition-colors">
                개인정보처리방침
              </Link>
              <Link href="#" className="text-xs text-muted-foreground hover:text-sage transition-colors">
                이용약관
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
