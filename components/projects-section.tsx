"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Complaint Portal DBMS",
    description: "Hostel management and complaint system with comprehensive database management",
    url: "https://github.com/Vanisha1606/Complaint-Portal-DBMS",
    tech: ["Database", "Management System", "Web Development"],
  },
  {
    title: "PharmaHub",
    description: "Healthcare platform connecting patients with pharmaceutical services",
    url: "https://github.com/Vanisha1606/Hackbyte3",
    tech: ["Healthcare", "Full-Stack", "React"],
  },
  {
    title: "React To-Do List",
    description: "Interactive task management application built with React",
    url: "https://github.com/Vanisha1606/To-Do-List-React",
    tech: ["React", "JavaScript", "UI/UX"],
  },
  {
    title: "Static Food Website",
    description: "Responsive food website with modern design and user experience",
    url: "https://github.com/Vanisha1606/Static-Food-Website",
    tech: ["HTML", "CSS", "Responsive Design"],
  },
  {
    title: "TVS Credit Analytics",
    description: "Sentiment funnel analysis for financial services optimization",
    url: "https://github.com/Vanisha1606/TVS-Credit",
    tech: ["Data Analysis", "Machine Learning", "Python"],
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-high-contrast">
            My <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-lg max-w-2xl mx-auto text-high-contrast">
            A collection of projects showcasing my skills in full-stack development, database management, and user
            experience design.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="glass-card-high-contrast border-border hover:glow-effect transition-all duration-300 transform hover:scale-105 group"
            >
              <CardHeader>
                <CardTitle className="text-xl font-semibold group-hover:gradient-text transition-all duration-300 text-high-contrast">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-high-contrast opacity-90">{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag px-3 py-1 text-xs rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
                <Button
                  onClick={() => window.open(project.url, "_blank")}
                  variant="outline"
                  size="sm"
                  className="w-full border-border hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 text-high-contrast"
                >
                  <Github className="w-4 h-4 mr-2" />
                  View on GitHub
                  <ExternalLink className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
