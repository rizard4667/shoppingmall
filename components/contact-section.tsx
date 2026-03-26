"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin } from "lucide-react"

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log("Form submitted:", formData)
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-card">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Info */}
          <div>
            <span className="text-sm tracking-widest text-muted-foreground uppercase">
              Contact
            </span>
            <h2 className="mt-4 font-serif text-3xl md:text-4xl lg:text-5xl font-normal text-foreground leading-tight">
              문의하기
            </h2>
            <p className="mt-6 text-muted-foreground leading-relaxed max-w-md">
              궁금하신 점이 있으시면 언제든지 연락해 주세요. 
              최대한 빠르게 답변드리겠습니다.
            </p>

            <div className="mt-12 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-secondary">
                  <Mail className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">이메일</h4>
                  <p className="mt-1 text-muted-foreground">contact@maison.co.kr</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-secondary">
                  <Phone className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">전화</h4>
                  <p className="mt-1 text-muted-foreground">02-1234-5678</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-secondary">
                  <MapPin className="h-5 w-5 text-foreground" />
                </div>
                <div>
                  <h4 className="font-medium text-foreground">주소</h4>
                  <p className="mt-1 text-muted-foreground">
                    서울특별시 강남구 압구정로 123
                    <br />
                    MAISON 빌딩 5층
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-background p-8 lg:p-12 rounded-lg">
            <h3 className="font-serif text-2xl text-foreground">메시지 보내기</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              아래 양식을 작성해 주세요.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                  이름
                </label>
                <Input
                  id="name"
                  type="text"
                  placeholder="홍길동"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="bg-secondary border-border"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                  이메일
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="example@email.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="bg-secondary border-border"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  메시지
                </label>
                <Textarea
                  id="message"
                  placeholder="문의 내용을 입력해 주세요..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="bg-secondary border-border min-h-32"
                  required
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full py-6"
              >
                메시지 보내기
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
