"use client"

import { useState, useEffect } from "react"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Dot } from "recharts"

interface DataPoint {
  age: number
  natural: number
  withMethod: number
}

export default function InteractiveGrowthChart() {
  const [currentAge, setCurrentAge] = useState(18)
  const [currentHeight, setCurrentHeight] = useState(170)
  const [methodYears, setMethodYears] = useState(2)
  const [data, setData] = useState<DataPoint[]>([])
  const [animationKey, setAnimationKey] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)

  // Calculate growth data based on sliders and current height
  useEffect(() => {
    const generateData = () => {
      // Brazilian average heights by age (in cm) - realistic data
      const brazilianHeights: { [key: number]: number } = {
        10: 140,
        11: 145,
        12: 150,
        13: 156,
        14: 162,
        15: 167,
        16: 170,
        17: 172,
        18: 173,
        19: 174,
        20: 174.5,
        21: 175,
        22: 175,
        23: 175,
        24: 175,
        25: 175,
      }

      const newData: DataPoint[] = []

      for (let age = 10; age <= 25; age++) {
        let naturalHeight: number
        let withMethodHeight: number

        if (age === currentAge) {
          // Use the user's actual current height
          naturalHeight = currentHeight
          withMethodHeight = currentHeight
        } else if (age < currentAge) {
          // Past ages - calculate backwards from current height
          const yearsDiff = currentAge - age
          const avgGrowthPerYear = 2 // Average growth per year
          naturalHeight = currentHeight - yearsDiff * avgGrowthPerYear
          withMethodHeight = naturalHeight
        } else {
          // Future ages - project forward from current height
          const yearsDiff = age - currentAge
          const avgGrowthPerYear = age <= 18 ? 2 : 0.5 // Slower growth after 18
          naturalHeight = currentHeight + yearsDiff * avgGrowthPerYear

          // Growth with IeX method - ensures minimum 7cm advantage
          withMethodHeight = naturalHeight
          if (age >= currentAge && age <= currentAge + methodYears) {
            // During method period: progressive growth boost
            const yearsIntoMethod = age - currentAge + 1
            const baseBoost = 7 // Base boost
            const progressiveBoost = yearsIntoMethod * 2 // Progressive boost
            withMethodHeight += baseBoost + progressiveBoost
          } else if (age > currentAge + methodYears) {
            // After method period: maintain the gained height
            const totalBoost = 7 + methodYears * 2
            withMethodHeight += totalBoost
          }
        }

        newData.push({
          age,
          natural: Math.round(naturalHeight * 10) / 10,
          withMethod: Math.round(withMethodHeight * 10) / 10,
        })
      }

      setData(newData)
      setAnimationKey((prev) => prev + 1)
      setIsAnimating(true)

      setTimeout(() => {
        setIsAnimating(false)
      }, 3000) // Total animation time including delays
    }

    generateData()
  }, [currentAge, currentHeight, methodYears])

  const calculateHeightDifference = () => {
    const targetAge = Math.min(25, currentAge + methodYears)
    const naturalHeight = data.find((d) => d.age === targetAge)?.natural || 0
    const methodHeight = data.find((d) => d.age === targetAge)?.withMethod || 0

    return Math.round((methodHeight - naturalHeight) * 10) / 10
  }

  const CustomDot = (props: any) => {
    const { cx, cy, fill } = props
    return (
      <Dot
        cx={cx}
        cy={cy}
        r={4}
        fill={fill}
        stroke={fill}
        strokeWidth={2}
        style={{
          filter: `drop-shadow(0 0 8px ${fill})`,
        }}
      />
    )
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-8 bg-black rounded-2xl border border-purple-500/20">
      <div className="space-y-8">
        {/* Chart */}
        <div className="h-96 w-full bg-black rounded-xl p-4 chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart key={animationKey} data={data} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="rgba(255, 255, 255, 0.1)"
                horizontal={true}
                vertical={false}
              />
              <XAxis
                dataKey="age"
                stroke="#ffffff"
                fontSize={12}
                fontWeight="bold"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#ffffff", fontSize: 12, fontWeight: "bold" }}
              />
              <YAxis
                stroke="#ffffff"
                fontSize={12}
                fontWeight="bold"
                axisLine={false}
                tickLine={false}
                domain={["dataMin - 5", "dataMax + 5"]}
                tick={{ fill: "#ffffff", fontSize: 12, fontWeight: "bold" }}
                tickFormatter={(value) => `${value}`}
              />
              <Line
                type="monotone"
                dataKey="natural"
                stroke="#ff2df0"
                strokeWidth={3}
                dot={<CustomDot fill="#ff2df0" />}
                activeDot={{ r: 6, stroke: "#ff2df0", strokeWidth: 2, fill: "#ff2df0" }}
                style={{
                  filter: "drop-shadow(0 0 8px #ff2df0)",
                }}
                isAnimationActive={isAnimating}
                animationDuration={2000}
                animationEasing="ease-in-out"
              />
              <Line
                type="monotone"
                dataKey="withMethod"
                stroke="#00e5ff"
                strokeWidth={3}
                dot={<CustomDot fill="#00e5ff" />}
                activeDot={{ r: 6, stroke: "#00e5ff", strokeWidth: 2, fill: "#00e5ff" }}
                style={{
                  filter: "drop-shadow(0 0 8px #00e5ff)",
                }}
                isAnimationActive={isAnimating}
                animationDuration={2000}
                animationEasing="ease-in-out"
                animationDelay={500}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex justify-center space-x-8 text-sm font-bold">
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-[#ff2df0] rounded-full" style={{ filter: "drop-shadow(0 0 4px #ff2df0)" }}></div>
            <span className="text-white">Crescimento natural</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-[#00e5ff] rounded-full" style={{ filter: "drop-shadow(0 0 4px #00e5ff)" }}></div>
            <span className="text-white">Crescimento com método IeX</span>
          </div>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          {/* Age Slider */}
          <div className="space-y-3">
            <label className="block text-white font-bold text-lg">
              Idade atual: <span className="text-[#ff2df0]">{currentAge} anos</span>
            </label>
            <div className="relative">
              <input
                type="range"
                min="10"
                max="25"
                value={currentAge}
                onChange={(e) => setCurrentAge(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer slider-neon"
                style={{
                  background: `linear-gradient(to right, #ff2df0 0%, #ff2df0 ${((currentAge - 10) / 15) * 100}%, #374151 ${((currentAge - 10) / 15) * 100}%, #374151 100%)`,
                }}
              />
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-white font-bold text-lg">
              Altura atual: <span className="text-[#ff2df0]">{currentHeight} cm</span>
            </label>
            <div className="relative">
              <input
                type="range"
                min="140"
                max="200"
                value={currentHeight}
                onChange={(e) => setCurrentHeight(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer slider-neon"
                style={{
                  background: `linear-gradient(to right, #ff2df0 0%, #ff2df0 ${((currentHeight - 140) / 60) * 100}%, #374151 ${((currentHeight - 140) / 60) * 100}%, #374151 100%)`,
                }}
              />
            </div>
          </div>

          {/* Method Years Slider */}
          <div className="space-y-3">
            <label className="block text-white font-bold text-lg">
              Tempo de uso do método IeX: <span className="text-[#00e5ff]">{methodYears} anos</span>
            </label>
            <div className="relative">
              <input
                type="range"
                min="0"
                max="5"
                value={methodYears}
                onChange={(e) => setMethodYears(Number(e.target.value))}
                className="w-full h-2 bg-gray-800 rounded-lg appearance-none cursor-pointer slider-neon-blue"
                style={{
                  background: `linear-gradient(to right, #00e5ff 0%, #00e5ff ${(methodYears / 5) * 100}%, #374151 ${(methodYears / 5) * 100}%, #374151 100%)`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Results Display */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 p-6 rounded-xl border border-purple-500/30">
            <h3 className="text-white font-bold text-lg mb-2">Altura projetada natural</h3>
            <p className="text-[#ff2df0] text-2xl font-black">
              {data.find((d) => d.age === Math.min(25, currentAge + methodYears))?.natural || 0} cm
            </p>
          </div>
          <div className="bg-gradient-to-r from-cyan-900/30 to-blue-900/30 p-6 rounded-xl border border-cyan-500/30">
            <h3 className="text-white font-bold text-lg mb-2">Altura com método IeX</h3>
            <p className="text-[#00e5ff] text-2xl font-black">
              {data.find((d) => d.age === Math.min(25, currentAge + methodYears))?.withMethod || 0} cm
            </p>
          </div>
          <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 p-6 rounded-xl border border-green-500/30">
            <h3 className="text-white font-bold text-lg mb-2">Crescimento adicional</h3>
            <p className="text-green-400 text-2xl font-black">+{calculateHeightDifference()} cm</p>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .chart-container svg text,
        .chart-container svg tspan,
        .chart-container .recharts-text,
        .chart-container .recharts-cartesian-axis-tick-value,
        .chart-container .recharts-cartesian-axis-tick text,
        .chart-container .recharts-cartesian-axis-tick tspan {
          fill: #ffffff !important;
          color: #ffffff !important;
        }
        
        .chart-container svg * {
          color: #ffffff !important;
        }
        
        .chart-container tspan {
          fill: #ffffff !important;
        }
        
        .chart-container text {
          fill: #ffffff !important;
        }
      `}</style>
    </div>
  )
}
