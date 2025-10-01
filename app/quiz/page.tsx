"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function QuizIntroPage() {
  const [titleText, setTitleText] = useState("")
  const [showSubtitle1, setShowSubtitle1] = useState(false)
  const [showSubtitle2, setShowSubtitle2] = useState(false)
  const [showButton, setShowButton] = useState(false)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; vx: number; vy: number }>>([])
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [isExiting, setIsExiting] = useState(false)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const router = useRouter()

  const fullTitle = "Ative o Scanner de Crescimento da iEx"

  // Typing animation for title
  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index < fullTitle.length) {
        setTitleText(fullTitle.slice(0, index + 1))
        index++
      } else {
        clearInterval(timer)
        setTimeout(() => setShowSubtitle1(true), 500)
        setTimeout(() => setShowSubtitle2(true), 1000)
        setTimeout(() => setShowButton(true), 1500)
      }
    }, 80)

    return () => clearInterval(timer)
  }, [])

  // Initialize particles
  useEffect(() => {
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
    }))
    setParticles(newParticles)
  }, [])

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  // Particle animation
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        // Mouse interaction
        const dx = mousePos.x - particle.x
        const dy = mousePos.y - particle.y
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (distance < 100) {
          particle.vx += dx * 0.00005
          particle.vy += dy * 0.00005
        }

        // Update position
        particle.x += particle.vx
        particle.y += particle.vy

        // Boundary check
        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        // Draw particle
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, 1.5, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(147, 51, 234, ${0.6 + Math.sin(Date.now() * 0.001 + particle.id) * 0.4})`
        ctx.fill()

        // Glow effect
        ctx.shadowBlur = 10
        ctx.shadowColor = "#9333ea"
        ctx.fill()
        ctx.shadowBlur = 0
      })

      requestAnimationFrame(animate)
    }

    animate()
  }, [particles, mousePos])

  const handleStartQuiz = () => {
    setIsExiting(true)

    // Create explosion effect
    const canvas = canvasRef.current
    if (canvas) {
      const ctx = canvas.getContext("2d")
      if (ctx) {
        // Add explosion particles
        for (let i = 0; i < 30; i++) {
          setTimeout(() => {
            ctx.beginPath()
            ctx.arc(
              window.innerWidth / 2 + (Math.random() - 0.5) * 200,
              window.innerHeight / 2 + (Math.random() - 0.5) * 200,
              Math.random() * 5 + 2,
              0,
              Math.PI * 2,
            )
            ctx.fillStyle = `rgba(236, 72, 153, ${Math.random()})`
            ctx.shadowBlur = 20
            ctx.shadowColor = "#ec4899"
            ctx.fill()
          }, i * 20)
        }
      }
    }

    setTimeout(() => {
      router.push("/quiz/questions")
    }, 1000)
  }

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-black to-cyan-900/30 animate-pulse" />

      {/* Animated background canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M10,20 Q30,10 50,20 T90,20 M10,80 Q30,90 50,80 T90,80"
            stroke="url(#dnaGradient)"
            strokeWidth="0.5"
            fill="none"
            className="animate-pulse"
          />
          <defs>
            <linearGradient id="dnaGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="absolute top-6 left-6 z-20">
        <Link href="/" className="text-gray-400 text-sm hover:text-white transition-colors duration-300">
          ← Voltar
        </Link>
      </div>

      {/* Main content */}
      <div
        className={`relative z-10 flex flex-col items-center justify-center min-h-screen px-6 transition-all duration-1000 ${
          isExiting ? "opacity-0 scale-95" : "opacity-100 scale-100"
        }`}
      >
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 relative">
            <span className="text-white">{titleText}</span>
            <span className="animate-blink text-purple-400">|</span>
          </h1>

          {/* Subtitle lines with fade-up animation */}
          <div className="space-y-4">
            <p
              className={`text-xl md:text-2xl text-gray-300 transition-all duration-1000 ${
                showSubtitle1 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Responda 7 perguntas estratégicas e descubra
            </p>

            <p
              className={`text-xl md:text-2xl text-gray-300 transition-all duration-1000 ${
                showSubtitle2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              <span className="font-bold" style={{ color: "#00E5FF" }}>
                quantos centímetros você pode ganhar
              </span>{" "}
              com o Método IeX
            </p>

            <p
              className={`text-lg text-gray-400 transition-all duration-1000 ${
                showSubtitle2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
            >
              Scanner desenvolvido com Inteligência Artificial
            </p>
          </div>

          {/* Time indicator */}
          <div
            className={`flex items-center justify-center space-x-2 text-purple-300 transition-all duration-1000 ${
              showSubtitle2 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
            <span className="text-sm">Tempo estimado: 2 minutos</span>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
          </div>

          <div
            className={`pt-8 transition-all duration-1000 ${
              showButton ? "opacity-100 scale-100" : "opacity-0 scale-75"
            }`}
          >
            <Button
              onClick={handleStartQuiz}
              size="lg"
              className="relative group bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-12 py-6 text-xl font-bold rounded-full shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-110 animate-pulse"
            >
              <span className="relative z-10">INICIAR SCANNER</span>

              {/* Ripple effect on hover */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400 opacity-0 group-hover:opacity-30 group-hover:animate-ping transition-opacity duration-300" />
            </Button>
          </div>

          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-30 animate-scan-line" />
            <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-30 animate-scan-line-reverse" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        
        @keyframes scan-line {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes scan-line-reverse {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        
        .animate-blink {
          animation: blink 1s infinite;
        }
        
        .animate-scan-line {
          animation: scan-line 3s linear infinite;
        }
        
        .animate-scan-line-reverse {
          animation: scan-line-reverse 4s linear infinite;
        }
      `}</style>
    </div>
  )
}
