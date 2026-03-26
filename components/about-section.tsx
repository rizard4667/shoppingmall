export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-lg bg-muted">
              <img
                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80"
                alt="MAISON 아틀리에"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-border rounded-lg hidden lg:block" />
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <span className="text-sm tracking-widest text-muted-foreground uppercase">
              Since 2010
            </span>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-foreground leading-tight">
              우리의 이야기
            </h2>
            <div className="mt-8 space-y-6 text-muted-foreground leading-relaxed">
              <p>
                MAISON은 2010년, 패션에 대한 순수한 열정으로 시작되었습니다. 
                우리는 단순히 옷을 판매하는 것이 아니라, 
                고객 한 분 한 분의 라이프스타일에 어울리는 스타일을 제안합니다.
              </p>
              <p>
                프리미엄 소재와 장인정신을 바탕으로, 
                시간이 지나도 변하지 않는 가치를 담은 의류를 선보입니다. 
                지속 가능한 패션을 추구하며, 환경과 사회에 책임감 있는 
                브랜드로 성장해 나가고 있습니다.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8">
              <div>
                <span className="font-serif text-3xl md:text-4xl text-foreground">15+</span>
                <p className="mt-2 text-sm text-muted-foreground">년의 역사</p>
              </div>
              <div>
                <span className="font-serif text-3xl md:text-4xl text-foreground">50K+</span>
                <p className="mt-2 text-sm text-muted-foreground">고객</p>
              </div>
              <div>
                <span className="font-serif text-3xl md:text-4xl text-foreground">100%</span>
                <p className="mt-2 text-sm text-muted-foreground">만족 보장</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
