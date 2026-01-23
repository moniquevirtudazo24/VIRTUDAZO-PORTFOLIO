'use client'

import { ArrowRight, ExternalLink, Github, Facebook, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-sm">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <a href="#" className="text-lg font-semibold text-primary hover:opacity-80 transition-opacity">Monique</a>
            <div className="flex gap-2">
              <a
                href="#projects"
                className="text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                Projects
              </a>
              <a
                href="#learning"
                className="text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                Learning
              </a>
              <a
                href="#contact"
                className="text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left - Profile Image */}
          <div className="flex justify-center order-1 lg:order-1">
            <div className="relative w-full max-w-sm">
              <img
                src="/images/image.png"
                alt="Monique Virtudazo - Software Developer"
                className="w-80 h-80 rounded-full shadow-2xl object-cover border-8 border-white"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-6 order-2 lg:order-2">
            <div className="space-y-2">
              <h1 className="text-5xl sm:text-6xl font-bold leading-tight">
                <span className="text-[#c9b3e8]">Monique</span>
                <br />
                <span className="text-[#7fd8be]">Virtudazo</span>
              </h1>
              <p className="text-lg text-[#f5b5d0] font-medium">Software Developer</p>
            </div>
            <p className="text-base text-foreground/80 leading-relaxed">
              I craft thoughtful interfaces where design meets engineering. Currently focused on creating accessible, performant web applications that users love.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a href="#projects">
                <Button className="gap-2 bg-primary hover:bg-primary/90">
                  View my work
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <a href="#contact">
                <Button variant="ghost" className="underline hover:bg-transparent text-foreground">
                  Get in touch
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="text-sm font-medium text-primary uppercase tracking-wide">Portfolio</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Featured Projects</h2>
            <p className="text-foreground/70 max-w-2xl">
              Three projects showcasing my growth: what I know, what I learned, and what I aspire to build.
            </p>
          </div>

          <div className="grid gap-6 lg:gap-8">
            {/* Project 1 - What You Know */}
            <Card className="border border-border/50 bg-card hover:bg-card/80 transition-colors p-8">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                      What I Know
                    </p>
                    <h3 className="text-2xl font-bold text-foreground">E-Commerce Product Filter UI</h3>
                  </div>
                  <ExternalLink className="h-5 w-5 text-primary/60 flex-shrink-0" />
                </div>
                <p className="text-foreground/80">
                  A responsive, well-optimized product filtering component built with React. Features real-time search, multi-select filters, and sorting capabilities with performance optimization for large datasets.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['React', 'TypeScript', 'Tailwind CSS', 'Performance'].map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Card>

            {/* Project 2 - What You Learned */}
            <Card className="border border-border/50 bg-card hover:bg-card/80 transition-colors p-8">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                      What I Learned
                    </p>
                    <h3 className="text-2xl font-bold text-foreground">Accessibility-First Dashboard</h3>
                  </div>
                  <ExternalLink className="h-5 w-5 text-primary/60 flex-shrink-0" />
                </div>
                <p className="text-foreground/80">
                  A comprehensive analytics dashboard built with accessibility at its core. Implemented WCAG 2.1 AA compliance, keyboard navigation, screen reader support, and semantic HTML—demonstrating my commitment to inclusive design.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['React', 'Accessibility', 'WCAG', 'Semantic HTML'].map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Card>

            {/* Project 3 - What You Aspire To */}
            <Card className="border border-border/50 bg-card hover:bg-card/80 transition-colors p-8">
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-2">
                      What I Aspire To
                    </p>
                    <h3 className="text-2xl font-bold text-foreground">Design System & Component Library</h3>
                  </div>
                  <ExternalLink className="h-5 w-5 text-primary/60 flex-shrink-0" />
                </div>
                <p className="text-foreground/80">
                  Building a comprehensive, production-ready component library with thorough documentation. This project showcases my vision for scalability, team collaboration, and creating reusable solutions that empower other developers.
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {['Design Systems', 'Vue.js', 'Storybook', 'Documentation'].map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm text-primary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Learning Section */}
      <section id="learning" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 bg-primary/5 rounded-2xl">
        <div className="space-y-8">
          <div className="space-y-2">
            <p className="text-sm font-medium text-primary uppercase tracking-wide">Growth Mindset</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Currently Learning</h2>
            <p className="text-foreground/70 max-w-2xl">
              Continuously improving my skills and staying current with industry trends.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                title: 'Advanced React Patterns',
                description: 'Server Components, Concurrent UI, and Suspense boundaries for better performance'
              },
              {
                title: 'Animation & Motion Design',
                description: 'Using Framer Motion to create smooth, intentional interactions'
              },
              {
                title: 'Design Systems',
                description: 'Building scalable component libraries and design tokens'
              },
              {
                title: 'Performance Optimization',
                description: 'Core Web Vitals, code splitting, and bundle optimization techniques'
              }
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                <p className="text-sm text-foreground/70">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="space-y-8 text-center">
          <div className="space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Let's Connect</h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
            </p>
          </div>

          <div className="flex flex-wrap gap-4 justify-center pt-4">
            <a href="https://mail.google.com/mail/u/0/?tab=rm&ogbl#inbox?compose=new" target="_blank" rel="noopener noreferrer">
              <Button className="gap-2 bg-primary hover:bg-primary/90" size="lg">
                <Mail className="h-5 w-5" />
                Send Email
              </Button>
            </a>
            <a href="https://github.com/moniquevirtudazo24?tab=repositories" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="gap-2 bg-transparent">
                <Github className="h-5 w-5" />
                GitHub
              </Button>
            </a>
            <a href="https://www.facebook.com/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmbotbotbot" target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="gap-2 bg-transparent">
                <Facebook className="h-5 w-5" />
                Facebook
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 bg-muted/40 py-8">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-foreground/60">
            <p>© 2025 Monique Virtudazo. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
