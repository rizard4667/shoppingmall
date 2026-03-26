"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="font-serif text-xl lg:text-2xl font-bold tracking-wider text-foreground">
            MAISON
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            <Link href="#about" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              브랜드 소개
            </Link>
            <Link href="#collections" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              컬렉션
            </Link>
            <Link href="#values" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              가치
            </Link>
            <Link href="#contact" className="text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              연락처
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="ghost" size="icon" className="text-foreground">
              <ShoppingBag className="h-5 w-5" />
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6">
              쇼핑하기
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-foreground"
            aria-label="메뉴 열기"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-background border-b border-border">
          <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
            <Link 
              href="#about" 
              className="text-lg text-foreground hover:text-muted-foreground transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              브랜드 소개
            </Link>
            <Link 
              href="#collections" 
              className="text-lg text-foreground hover:text-muted-foreground transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              컬렉션
            </Link>
            <Link 
              href="#values" 
              className="text-lg text-foreground hover:text-muted-foreground transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              가치
            </Link>
            <Link 
              href="#contact" 
              className="text-lg text-foreground hover:text-muted-foreground transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              연락처
            </Link>
            <Button className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90 rounded-full">
              쇼핑하기
            </Button>
          </nav>
        </div>
      )}
    </header>
  )
}
