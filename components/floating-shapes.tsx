"use client"

import { useEffect, useState } from "react"

export function FloatingShapes() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Floating abstract shapes */}
      <div
        className="absolute w-96 h-96 rounded-full opacity-[0.03] dark:opacity-[0.05] bg-accent blur-3xl"
        style={{
          top: "10%",
          left: "5%",
          transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          transition: "transform 0.3s ease-out",
          animation: "float 15s ease-in-out infinite",
        }}
      />
      <div
        className="absolute w-[500px] h-[500px] rounded-full opacity-[0.04] dark:opacity-[0.06] bg-secondary blur-3xl"
        style={{
          bottom: "10%",
          right: "5%",
          transform: `translate(${mousePosition.x * -0.03}px, ${mousePosition.y * -0.03}px)`,
          transition: "transform 0.3s ease-out",
          animation: "float 20s ease-in-out infinite reverse",
        }}
      />
      <div
        className="absolute w-64 h-64 rounded-full opacity-[0.03] dark:opacity-[0.05] bg-primary blur-3xl"
        style={{
          top: "50%",
          left: "50%",
          transform: `translate(${mousePosition.x * 0.015}px, ${mousePosition.y * 0.015}px)`,
          transition: "transform 0.3s ease-out",
          animation: "float 18s ease-in-out infinite",
        }}
      />
    </div>
  )
}
