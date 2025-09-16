"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Trophy, Award, Users, BookOpen } from "lucide-react"

const achievements = [
  {
    title: "TVS Credit EPIC 7.0 Finalist",
    description: "Finalists of the IT Track at TVS Credit EPIC 7.0",
    icon: Trophy,
    color: "text-yellow-400",
  },
  {
    title: "Outreachy Open Source Contributor",
    description: "Contributing to open source projects through Outreachy program",
    icon: Users,
    color: "text-green-400",
  },
  {
    title: "AlgoUniversity Technology Fellowship",
    description: "Selected for prestigious technology fellowship program",
    icon: BookOpen,
    color: "text-blue-400",
  },
  {
    title: "Google Girl Hackathon Semi-Finalist",
    description: "Semi Finalist at Google Girl Hackathon",
    icon: Award,
    color: "text-purple-400",
  },
  {
    title: "Google WTEF Scholar 2024",
    description: "Google Women Techmakers Engineering Fellow Scholar 2024",
    icon: Award,
    color: "text-red-400",
  },
  {
    title: "Codess.Cafe Mentee",
    description: "Mentee at Codess.Cafe community for women in tech",
    icon: Users,
    color: "text-pink-400",
  },
]

export function AchievementsSection() {
  return (
    <section id="achievements" className="py-20 relative">
      <div className="absolute inset-0 gradient-bg opacity-5"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-high-contrast">
            My <span className="gradient-text">Achievements</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto text-high-contrast">
            Recognition and milestones that showcase my journey in technology and development.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((achievement, index) => (
            <Card
              key={index}
              className="glass-card-high-contrast border-border hover:glow-effect transition-all duration-300 transform hover:scale-105 group"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-card ${achievement.color} bg-opacity-20`}>
                    <achievement.icon className={`w-6 h-6 ${achievement.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-2 group-hover:gradient-text transition-all duration-300 text-high-contrast">
                      {achievement.title}
                    </h3>
                    <p className="text-high-contrast opacity-90 text-sm">{achievement.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
