import { Leaf, Heart, Star, Shield } from "lucide-react"

const values = [
  {
    icon: Leaf,
    title: "지속 가능성",
    description: "환경을 생각하는 친환경 소재와 윤리적 생산 방식을 통해 지구와 공존하는 패션을 추구합니다.",
  },
  {
    icon: Heart,
    title: "장인정신",
    description: "숙련된 장인들의 손끝에서 탄생하는 섬세한 디테일과 완벽한 마감을 자랑합니다.",
  },
  {
    icon: Star,
    title: "프리미엄 품질",
    description: "엄선된 최고급 원단만을 사용하여 오래도록 아름다움을 유지하는 제품을 만듭니다.",
  },
  {
    icon: Shield,
    title: "고객 만족",
    description: "구매 전후 모든 과정에서 최상의 서비스를 제공하며, 100% 만족을 보장합니다.",
  },
]

export function ValuesSection() {
  return (
    <section id="values" className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm tracking-widest opacity-70 uppercase">
            Our Values
          </span>
          <h2 className="mt-4 font-serif text-3xl md:text-4xl lg:text-5xl font-normal leading-tight">
            우리가 추구하는 가치
          </h2>
          <p className="mt-6 opacity-70 leading-relaxed">
            MAISON은 단순한 패션 브랜드가 아닌, 
            가치를 담은 라이프스타일을 제안합니다.
          </p>
        </div>

        {/* Values Grid */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {values.map((value, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full border border-primary-foreground/20">
                <value.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-6 font-serif text-xl">{value.title}</h3>
              <p className="mt-3 text-sm opacity-70 leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
