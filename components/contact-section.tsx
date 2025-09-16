"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Mail, Github, Linkedin, Heart } from "lucide-react"

export function ContactSection() {
  const contactLinks = [
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/vanishagarg16/",
      icon: Linkedin,
      color: "hover:text-blue-400",
    },
    {
      name: "GitHub",
      url: "https://github.com/vanisha1606",
      icon: Github,
      color: "hover:text-gray-400",
    },
    {
      name: "Email",
      url: "mailto:vanishag1606@gmail.com",
      icon: Mail,
      color: "hover:text-red-400",
    },
  ]

  return (
    <section id="contact" className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Let's <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ready to collaborate on exciting projects? Let's create something amazing together!
          </p>
        </div>

        <Card className="glass-card border-border max-w-2xl mx-auto glow-effect">
          <CardContent className="p-8 text-center">
            <div className="mb-8">
              <h3 className="text-2xl font-semibold mb-4">Get in Touch</h3>
              <p className="text-muted-foreground">
                I'm always open to discussing new opportunities, interesting projects, or just having a chat about
                technology and development.
              </p>
            </div>

            <div className="flex justify-center gap-4 mb-8">
              {contactLinks.map((link, index) => (
                <Button
                  key={index}
                  variant="outline"
                  size="lg"
                  onClick={() => window.open(link.url, "_blank")}
                  className={`border-border hover:bg-primary/10 hover:border-primary/50 transition-all duration-300 transform hover:scale-105 ${link.color}`}
                >
                  <link.icon className="w-5 h-5 mr-2" />
                  {link.name}
                </Button>
              ))}
            </div>

            <div className="text-center text-muted-foreground">
              <p className="flex items-center justify-center gap-2">
                Made with <Heart className="w-4 h-4 text-red-400" /> by Vanisha Garg
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
