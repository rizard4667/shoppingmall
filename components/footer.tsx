import Link from "next/link"
import { Instagram, Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-16 lg:py-20">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-serif text-2xl font-bold tracking-wider">
              MAISON
            </Link>
            <p className="mt-4 text-sm opacity-70 leading-relaxed max-w-xs">
              시대를 초월한 우아함과 현대적 감각이 만나는 곳. 
              당신만의 스타일을 발견하세요.
            </p>
            <div className="mt-6 flex gap-4">
              <Link 
                href="#" 
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </Link>
              <Link 
                href="#" 
                className="w-10 h-10 rounded-full border border-primary-foreground/20 flex items-center justify-center hover:bg-primary-foreground hover:text-primary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </Link>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-medium tracking-wide">쇼핑</h4>
            <ul className="mt-6 space-y-3">
              <li>
                <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  신상품
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  베스트셀러
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  여성 컬렉션
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  남성 컬렉션
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  액세서리
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-medium tracking-wide">회사</h4>
            <ul className="mt-6 space-y-3">
              <li>
                <Link href="#about" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  브랜드 소개
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  채용 정보
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  매장 안내
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  뉴스룸
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-medium tracking-wide">고객 지원</h4>
            <ul className="mt-6 space-y-3">
              <li>
                <Link href="#contact" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  문의하기
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  배송 정보
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  교환 및 반품
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm opacity-70">
              © 2024 MAISON. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                이용약관
              </Link>
              <Link href="#" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                개인정보처리방침
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
