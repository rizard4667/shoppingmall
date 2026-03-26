import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal leading-tight text-balance text-foreground">
            시대를 초월한 우아함이
            <br />
            <span className="italic">현대적 감각</span>을 만나다
          </h1>
          
          {/* Subtitle */}
          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed text-pretty">
            MAISON은 품격 있는 스타일과 지속 가능한 패션을 통해 
            당신만의 특별한 순간을 만들어갑니다.
          </p>

          {/* CTAs */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="#collections" className="group flex items-center gap-2 text-sm tracking-wide text-foreground hover:text-muted-foreground transition-colors">
              컬렉션 둘러보기
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-accent text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
            
            <Link href="#about" className="group flex items-center gap-2 text-sm tracking-wide text-foreground hover:text-muted-foreground transition-colors">
              브랜드 스토리
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-accent text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <ArrowRight className="h-4 w-4" />
              </span>
            </Link>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mt-16 lg:mt-24 relative">
          <div className="aspect-[16/9] lg:aspect-[21/9] overflow-hidden rounded-lg bg-muted">
            <img
              src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80"
              alt="MAISON 시즌 컬렉션"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
