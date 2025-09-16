"use client"

import { Button } from "@/components/ui/button"
import { ArrowDown, Sparkles } from "lucide-react"

export function HeroSection() {
  const scrollToProjects = () => {
    const element = document.getElementById("projects")
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section id="about" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-bg opacity-10"></div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-primary/20 floating-animation"></div>
      <div
        className="absolute top-40 right-20 w-16 h-16 rounded-full bg-secondary/20 floating-animation"
        style={{ animationDelay: "2s" }}
      ></div>
      <div
        className="absolute bottom-40 left-20 w-12 h-12 rounded-full bg-accent/20 floating-animation"
        style={{ animationDelay: "4s" }}
      ></div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="glass-card-high-contrast p-8 md:p-12 rounded-2xl max-w-4xl mx-auto glow-effect">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-primary" />
            <span className="text-primary font-medium">WELCOME TO MY WORLD</span>
            <Sparkles className="w-6 h-6 text-primary" />
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-balance text-white">
            Hi, I'm <span className="gradient-text">Vanisha Garg</span>
          </h1>

          <h2 className="text-2xl md:text-3xl font-semibold mb-6 text-secondary">Full-Stack Developer</h2>

          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-pretty text-gray-100">
            Passionate Full-Stack developer, I create intuitive and visually appealing digital experiences. I transform
            ideas into seamless designs that meet users' expectations.
          </p>

          <Button
            onClick={scrollToProjects}
            size="lg"
            className="gradient-bg hover:opacity-90 transition-all duration-300 transform hover:scale-105 text-lg px-8 py-3 text-white shadow-lg"
          >
            View My Work
            <ArrowDown className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
