"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function AnimatedFlaskHero() {
  const [liquidLevel, setLiquidLevel] = useState(0)
  const [showCounter, setShowCounter] = useState(false)
  const [counterValue, setCounterValue] = useState(170)
  const [showGain, setShowGain] = useState(false)
  const [isAnimating, setIsAnimating] = useState(false)
  const [isSlashing, setIsSlashing] = useState(false)

  useEffect(() => {
    setIsAnimating(true)

    const liquidTimer = setInterval(() => {
      setLiquidLevel((prev) => {
        if (prev >= 75) {
          clearInterval(liquidTimer)
          setTimeout(() => setIsSlashing(true), 200)
          setTimeout(() => setIsSlashing(false), 800)
          return 75
        }
        return prev + 1.5
      })
    }, 40)

    setTimeout(() => {
      setShowCounter(true)
      const counterTimer = setInterval(() => {
        setCounterValue((prev) => {
          if (prev >= 181.2) {
            clearInterval(counterTimer)
            setShowGain(true)
            return 181.2
          }
          return prev + 0.8
        })
      }, 30)
    }, 1200)

    return () => clearInterval(liquidTimer)
  }, [])

  return (
    <section className="relative z-10 py-20 px-6" style={{ backgroundColor: "#050507" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex items-center justify-center space-x-8">
            <div className="flex flex-col items-end space-y-6 text-white text-sm">
              <div className="flex items-center space-x-2">
                <span className="text-white/60">185cm</span>
                <div className="w-4 h-px bg-white/30"></div>
              </div>
              <div className="flex items-center space-x-3">
                <span
                  className={`transition-all duration-300 ${showCounter ? "text-white font-bold text-xl" : "text-white font-bold text-lg"}`}
                >
                  {showCounter ? `${counterValue.toFixed(1)}cm` : "181.2cm"}
                </span>
                <div className="w-6 h-px bg-white"></div>
                {showGain && <span className="text-red-500 font-bold text-lg animate-fade-in">+6.2cm</span>}
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-white/60">175cm</span>
                <div className="w-4 h-px bg-white/30"></div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-white/60">170cm</span>
                <div className="w-4 h-px bg-white/30"></div>
              </div>
            </div>

            <div className="relative">
              <svg width="140" height="220" viewBox="0 0 140 220" className="drop-shadow-lg">
                <rect
                  x="60"
                  y="20"
                  width="20"
                  height="40"
                  fill="rgba(255,255,255,0.08)"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="1.5"
                />

                <rect
                  x="55"
                  y="15"
                  width="30"
                  height="12"
                  rx="2"
                  fill="rgba(255,255,255,0.15)"
                  stroke="rgba(255,255,255,0.4)"
                  strokeWidth="1"
                />

                <path
                  d="M60 60 L25 140 Q25 180 70 180 Q115 180 115 140 L80 60 Z"
                  fill="rgba(255,255,255,0.06)"
                  stroke="rgba(255,255,255,0.3)"
                  strokeWidth="2"
                />

                <defs>
                  <linearGradient id="liquidGradient" x1="0%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#00E5FF" />
                    <stop offset="50%" stopColor="#0099FF" />
                    <stop offset="100%" stopColor="#8A2BE2" />
                  </linearGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="4" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                <clipPath id="flaskClip">
                  <path d="M60 60 L25 140 Q25 180 70 180 Q115 180 115 140 L80 60 Z" />
                </clipPath>

                <path
                  d={`M25 ${180 - liquidLevel * 1.2} 
                      ${
                        isSlashing
                          ? `Q45 ${180 - liquidLevel * 1.2 - 3} 70 ${180 - liquidLevel * 1.2 + 2} 
                         Q95 ${180 - liquidLevel * 1.2 - 1} 115 ${180 - liquidLevel * 1.2}`
                          : `Q70 ${180 - liquidLevel * 1.2} 115 ${180 - liquidLevel * 1.2}`
                      }
                      L115 180 Q115 180 70 180 Q25 180 25 180 Z`}
                  fill="url(#liquidGradient)"
                  filter="url(#glow)"
                  clipPath="url(#flaskClip)"
                  className={`transition-all duration-75 ease-out ${isSlashing ? "transition-all duration-300 ease-in-out" : ""}`}
                />

                {isAnimating && (
                  <path
                    d={`M25 ${180 - liquidLevel * 1.2} 
                        ${
                          isSlashing
                            ? `Q45 ${180 - liquidLevel * 1.2 - 3} 70 ${180 - liquidLevel * 1.2 + 2} 
                           Q95 ${180 - liquidLevel * 1.2 - 1} 115 ${180 - liquidLevel * 1.2}`
                            : `Q70 ${180 - liquidLevel * 1.2} 115 ${180 - liquidLevel * 1.2}`
                        }`}
                    fill="none"
                    stroke="rgba(255,255,255,0.5)"
                    strokeWidth="1.5"
                    className={isSlashing ? "transition-all duration-300 ease-in-out" : ""}
                  />
                )}

                {isAnimating &&
                  [...Array(6)].map((_, i) => (
                    <circle
                      key={i}
                      cx={35 + i * 12}
                      cy={170 - liquidLevel * 1.1 + (i % 2) * 8}
                      r="1.5"
                      fill="rgba(255,255,255,0.7)"
                      className="animate-bounce"
                      style={{
                        animationDelay: `${i * 0.3}s`,
                        animationDuration: "2.5s",
                      }}
                    />
                  ))}
                {isAnimating &&
                  [...Array(4)].map((_, i) => (
                    <circle
                      key={`bubble-${i}`}
                      cx={45 + i * 15}
                      cy={160 - liquidLevel * 0.8}
                      r="2.5"
                      fill="none"
                      stroke="rgba(255,255,255,0.4)"
                      strokeWidth="0.8"
                      className="animate-ping"
                      style={{
                        animationDelay: `${i * 0.4}s`,
                        animationDuration: "2s",
                      }}
                    />
                  ))}
                <path
                  d="M35 70 Q40 65 45 70 L50 120 Q45 125 40 120 Z"
                  fill="rgba(255,255,255,0.1)"
                  className="animate-pulse"
                />
              </svg>

              {showGain && (
                <div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent w-8 animate-sweep"
                  style={{
                    animation: "sweep 0.4s ease-out",
                  }}
                />
              )}
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">Sua altura real está esperando</h2>

            <p className="text-lg md:text-xl text-gray-300 leading-relaxed">
              O Método ieX desbloqueia esses centímetros ocultos através de um protocolo biomecânico avançado.
            </p>

            <Link href="/quiz">
              <Button
                size="lg"
                className="bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-700 hover:to-cyan-700 text-white px-8 py-4 text-lg font-bold rounded-full shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 transition-all duration-300 hover:scale-105"
              >
                REVELAR MEU POTENCIAL
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes sweep {
          from { left: -20px; }
          to { left: 100%; }
        }
        
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
        
        .animate-sweep {
          animation: sweep 0.4s ease-out;
        }
      `}</style>
    </section>
  )
}
