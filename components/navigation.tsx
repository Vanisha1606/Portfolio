"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? "glass-card-high-contrast" : "bg-transparent"}`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold">
            <span className="gradient-text">Vanisha Garg</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button onClick={() => scrollToSection("about")} className="nav-link hover:text-white transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection("about-me")} className="nav-link hover:text-white transition-colors">
              About Me
            </button>
            <button onClick={() => scrollToSection("projects")} className="nav-link hover:text-white transition-colors">
              Projects
            </button>
            <button
              onClick={() => scrollToSection("achievements")}
              className="nav-link hover:text-white transition-colors"
            >
              Achievements
            </button>
            <Button
              onClick={() => window.open("https://www.linkedin.com/in/vanishagarg16/", "_blank")}
              className="gradient-bg hover:opacity-90 transition-opacity text-white font-medium shadow-lg"
            >
              Get in Touch
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}
