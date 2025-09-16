"use client"

import { Card } from "@/components/ui/card"
import { Code, Heart, Lightbulb, Users } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about-me" className="py-20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-24 h-1 gradient-bg mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left side - Personal info */}
          <div className="space-y-6">
            <div className="glass-card-high-contrast p-6 rounded-xl">
              <h3 className="text-2xl font-semibold mb-4 gradient-text">Who I Am</h3>
              <p className="text-gray-200 leading-relaxed mb-4">
                I'm a passionate Full-Stack Developer with a love for creating innovative digital solutions. My journey
                in tech has been driven by curiosity and a desire to build meaningful applications that solve real-world
                problems.
              </p>
              <p className="text-gray-200 leading-relaxed">
                Currently pursuing my studies while actively contributing to open-source projects and participating in
                hackathons. I believe in continuous learning and staying updated with the latest technologies and
                industry trends.
              </p>
            </div>

            <div className="glass-card-high-contrast p-6 rounded-xl">
              <h3 className="text-2xl font-semibold mb-4 gradient-text">My Approach</h3>
              <p className="text-gray-200 leading-relaxed">
                I focus on writing clean, maintainable code and creating user-centric designs. My goal is to bridge the
                gap between technical functionality and exceptional user experience, ensuring every project I work on
                delivers both performance and aesthetic appeal.
              </p>
            </div>
          </div>

          {/* Right side - Skills and values */}
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <Card className="glass-card-high-contrast p-6 text-center hover:glow-effect transition-all duration-300">
                <Code className="w-8 h-8 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2 text-white">Clean Code</h4>
                <p className="text-sm text-gray-300">Writing maintainable and scalable solutions</p>
              </Card>

              <Card className="glass-card-high-contrast p-6 text-center hover:glow-effect transition-all duration-300">
                <Lightbulb className="w-8 h-8 text-secondary mx-auto mb-3" />
                <h4 className="font-semibold mb-2 text-white">Innovation</h4>
                <p className="text-sm text-gray-300">Always exploring new technologies and approaches</p>
              </Card>

              <Card className="glass-card-high-contrast p-6 text-center hover:glow-effect transition-all duration-300">
                <Users className="w-8 h-8 text-primary mx-auto mb-3" />
                <h4 className="font-semibold mb-2 text-white">Collaboration</h4>
                <p className="text-sm text-gray-300">Working effectively in teams and communities</p>
              </Card>

              <Card className="glass-card-high-contrast p-6 text-center hover:glow-effect transition-all duration-300">
                <Heart className="w-8 h-8 text-secondary mx-auto mb-3" />
                <h4 className="font-semibold mb-2 text-white">Passion</h4>
                <p className="text-sm text-gray-300">Driven by love for creating impactful solutions</p>
              </Card>
            </div>

            <div className="glass-card-high-contrast p-6 rounded-xl">
              <h3 className="text-xl font-semibold mb-4 gradient-text">Tech Stack</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "React",
                  "Next.js",
                  "TypeScript",
                  "Node.js",
                  "Python",
                  "MongoDB",
                  "PostgreSQL",
                  "Tailwind CSS",
                  "Git",
                  "Docker",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="tech-tag px-3 py-1 rounded-full text-sm font-medium hover:tech-tag transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
