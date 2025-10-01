"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight, Star } from "lucide-react"

export default function SocialProofSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Maria Silva",
      age: 19,
      beforeHeight: "1.60m",
      afterHeight: "1.64m",
      gain: "+4cm",
      quote:
        "Com 19 anos tinha 1,60m e me sentia travada. Depois de 1 mês aplicando o Método IeX, ganhei 4cm e hoje estou com 1,64m. Minha postura melhorou e minha confiança também.",
      beforeImage: "/images/female-1-before.jpg",
      afterImage: "/images/female-1-after.jpg",
    },
    {
      name: "João Santos",
      age: 22,
      beforeHeight: "1.68m",
      afterHeight: "1.73m",
      gain: "+5cm",
      quote:
        "Sempre me senti baixo comparado aos meus amigos. O Método IeX mudou isso completamente. Em 2 meses ganhei 5cm e minha autoestima disparou.",
      beforeImage: "/images/male-1-after.jpg",
      afterImage: "/images/male-1-before.jpg",
    },
    {
      name: "Carlos Oliveira",
      age: 28,
      beforeHeight: "1.72m",
      afterHeight: "1.78m",
      gain: "+6cm",
      quote:
        "Aos 28 anos achei que não tinha mais jeito. O Método IeX me provou o contrário. Ganhei 6cm em 3 meses e agora me sinto mais confiante no trabalho e na vida pessoal.",
      beforeImage: "/images/male-2-after.jpg",
      afterImage: "/images/male-2-before.jpg",
    },
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  const current = testimonials[currentTestimonial]

  return (
    <section className="relative z-10 py-32 px-6 bg-black">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20" />

      <div className="max-w-7xl mx-auto relative">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 text-balance">
            Resultados Reais de Pessoas que <span className="text-cyan-400 font-bold">Desbloquearam Sua Altura</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Histórias autênticas de quem aplicou o Método IeX e liberou centímetros escondidos do corpo.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            {/* Before/After Photos */}
            <div className="space-y-8">
              <h3 className="text-3xl font-bold text-white text-center">Antes & Depois</h3>
              <div className="flex justify-center items-end gap-8">
                <div className="text-center space-y-4">
                  <div className="relative">
                    <img
                      src={current.beforeImage || "/placeholder.svg"}
                      alt="Foto antes"
                      className="w-32 h-48 md:w-40 md:h-60 object-cover rounded-2xl border-2 border-gray-600"
                    />
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gray-800 px-3 py-1 rounded-full">
                      <span className="text-gray-300 text-sm font-medium">{current.beforeHeight}</span>
                    </div>
                  </div>
                  <p className="text-gray-400">Antes</p>
                </div>

                <div className="text-center space-y-4">
                  <div className="relative">
                    <img
                      src={current.afterImage || "/placeholder.svg"}
                      alt="Foto depois"
                      className="w-32 h-48 md:w-40 md:h-60 object-cover rounded-2xl border-2 border-cyan-400 shadow-lg shadow-cyan-400/25"
                    />
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-cyan-600 to-blue-600 px-3 py-1 rounded-full">
                      <span className="text-white text-sm font-bold">{current.afterHeight}</span>
                    </div>
                  </div>
                  <p className="text-cyan-400 font-medium">Depois</p>
                </div>
              </div>

              <div className="text-center">
                <div className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-400/30 rounded-full px-6 py-3">
                  <span className="text-2xl md:text-3xl font-bold text-cyan-400">{current.gain}</span>
                  <span className="text-gray-300">de ganho</span>
                </div>
              </div>
            </div>

            {/* Testimonial Card */}
            <div className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-3xl p-8">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {current.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-white">{current.name}</h4>
                  <p className="text-gray-400">{current.age} anos</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <blockquote className="text-gray-300 text-lg leading-relaxed italic">"{current.quote}"</blockquote>
            </div>
          </div>

          {/* Carousel Controls */}
          <div className="flex justify-center items-center gap-4 mb-16">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full flex items-center justify-center text-white hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentTestimonial
                      ? "bg-gradient-to-r from-purple-400 to-cyan-400"
                      : "bg-gray-600 hover:bg-gray-500"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-full flex items-center justify-center text-white hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Metrics Footer */}
          <div className="bg-gradient-to-r from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-purple-500/20 rounded-2xl p-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">97%</div>
                <p className="text-gray-300">relatam aumento de confiança após o programa</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">11.8cm</div>
                <p className="text-gray-300">média de ganho de altura em 6 meses</p>
              </div>
              <div>
                <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">3.500+</div>
                <p className="text-gray-300">pessoas transformadas</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
