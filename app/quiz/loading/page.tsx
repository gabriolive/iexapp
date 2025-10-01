"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter } from "next/navigation"

const loadingMessages = [
  "Coletando dados de crescimento…",
  "Analisando genética e rotina…",
  "Processando variáveis ocultas…",
  "Projetando potencial futuro…",
  "Preparando diagnóstico exclusivo…",
]

export default function QuizLoadingPage() {
  const [currentMessage, setCurrentMessage] = useState(0)
  const [progress, setProgress] = useState(0)
  const [scannerPosition, setScannerPosition] = useState(0)
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; vx: number; vy: number }>>([])
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const router = useRouter()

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

  // Animate particles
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
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        // Draw particle with glow effect
        ctx.beginPath()
        ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2)

        const opacity = 0.3 + Math.sin(Date.now() * 0.003 + particle.id) * 0.3
        const hue = (Date.now() * 0.1 + particle.id * 10) % 360

        ctx.fillStyle = `hsla(${hue > 180 ? 280 : 200}, 70%, 60%, ${opacity})`
        ctx.shadowBlur = 10
        ctx.shadowColor = `hsla(${hue > 180 ? 280 : 200}, 70%, 60%, 0.8)`
        ctx.fill()
        ctx.shadowBlur = 0
      })

      requestAnimationFrame(animate)
    }

    animate()
  }, [particles])

  // Progress and message animation
  useEffect(() => {
    const duration = 6000 // 6 seconds total
    const messageInterval = duration / loadingMessages.length

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 100 / (duration / 50)
        if (newProgress >= 100) {
          clearInterval(progressTimer)
          setTimeout(() => router.push("/quiz/results"), 500)
          return 100
        }
        return newProgress
      })
    }, 50)

    const messageTimer = setInterval(() => {
      setCurrentMessage((prev) => {
        const next = prev + 1
        if (next >= loadingMessages.length) {
          clearInterval(messageTimer)
          return prev
        }
        return next
      })
    }, messageInterval)

    return () => {
      clearInterval(progressTimer)
      clearInterval(messageTimer)
    }
  }, [router])

  // Scanner animation
  useEffect(() => {
    const scannerTimer = setInterval(() => {
      setScannerPosition((prev) => (prev + 2) % 100)
    }, 50)

    return () => clearInterval(scannerTimer)
  }, [])

  return (
    <div className="relative min-h-screen bg-black overflow-hidden" style={{ backgroundColor: "#0A0A0A" }}>
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-black to-cyan-900/40 animate-pulse" />

      {/* Scanner effect */}
      <div
        className="absolute top-0 w-1 h-full bg-gradient-to-b from-transparent via-cyan-400 to-transparent opacity-80 blur-sm"
        style={{
          left: `${scannerPosition}%`,
          boxShadow: "0 0 20px #06b6d4, 0 0 40px #06b6d4",
        }}
      />

      {/* Central energy circle */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          {/* Pulsating energy circle */}
          <div className="w-48 h-48 rounded-full border-4 border-purple-500/50 animate-pulse">
            <div className="absolute inset-4 rounded-full border-2 border-cyan-400/50 animate-ping" />
            <div className="absolute inset-8 rounded-full bg-gradient-to-r from-purple-600/30 to-cyan-600/30 animate-spin" />

            {/* Central core */}
            <div
              className="absolute inset-16 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 animate-pulse"
              style={{ boxShadow: "0 0 30px rgba(168, 85, 247, 0.5), 0 0 60px rgba(6, 182, 212, 0.3)" }}
            />
          </div>

          {/* Circuit lines */}
          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="absolute w-16 h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent animate-pulse"
              style={{
                top: "50%",
                left: "50%",
                transformOrigin: "0 50%",
                transform: `translate(-50%, -50%) rotate(${i * 45}deg) translateX(120px)`,
                animationDelay: `${i * 0.2}s`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Progress circle */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <svg className="w-64 h-64 transform -rotate-90" viewBox="0 0 100 100">
          {/* Background circle */}
          <circle cx="50" cy="50" r="45" stroke="rgba(75, 85, 99, 0.3)" strokeWidth="2" fill="none" />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r="45"
            stroke="url(#progressGradient)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
            className="transition-all duration-300 ease-out"
            style={{ filter: "drop-shadow(0 0 8px rgba(168, 85, 247, 0.6))" }}
          />
          <defs>
            <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
        </svg>

        {/* Progress percentage */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-white">{Math.round(progress)}%</span>
        </div>
      </div>

      {/* Loading message */}
      <div className="absolute bottom-32 left-0 right-0 text-center">
        <div className="animate-pulse">
          <p className="text-xl md:text-2xl font-semibold text-white mb-4">{loadingMessages[currentMessage]}</p>
          <div className="flex justify-center space-x-2">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 bg-gradient-to-r from-purple-500 to-cyan-500 rounded-full animate-bounce"
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating data particles */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400/60 rounded-full animate-bounce"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100vw); }
        }
      `}</style>
    </div>
  )
}
