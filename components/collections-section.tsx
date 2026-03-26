import { ArrowRight } from "lucide-react"
import Link from "next/link"

const collections = [
  {
    id: 1,
    title: "봄/여름 컬렉션",
    description: "산뜻하고 가벼운 소재로 완성한 시즌 컬렉션",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
    href: "#",
  },
  {
    id: 2,
    title: "에센셜 라인",
    description: "일상의 품격을 높이는 기본 아이템",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
    href: "#",
  },
  {
    id: 3,
    title: "프리미엄 컬렉션",
    description: "최고급 소재와 디테일의 특별한 라인",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80",
    href: "#",
  },
]

export function CollectionsSection() {
  return (
    <section id="collections" className="py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <span className="text-sm tracking-widest text-muted-foreground uppercase">
            Collections
          </span>
          <h2 className="mt-4 font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-foreground leading-tight">
            시즌 컬렉션
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            각 시즌마다 새로운 영감으로 탄생하는 MAISON의 컬렉션을 만나보세요.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={collection.href}
              className="group block"
            >
              <div className="aspect-[3/4] overflow-hidden rounded-lg bg-muted">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="mt-6">
                <h3 className="font-serif text-xl text-foreground group-hover:text-muted-foreground transition-colors">
                  {collection.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {collection.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm text-accent group-hover:gap-3 transition-all">
                  자세히 보기
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
