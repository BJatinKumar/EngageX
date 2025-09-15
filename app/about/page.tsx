"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Sparkles, Target, Users, Globe, Heart, ArrowLeft, CheckCircle } from "lucide-react"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Alex Chen",
      role: "CEO & Co-Founder",
      bio: "Former Google PM with 10+ years in event tech",
      image: "/professional-headshot-alex-chen-ceo.jpg",
    },
    {
      name: "Sarah Kim",
      role: "CTO & Co-Founder",
      bio: "Ex-Meta engineer, AI/ML specialist",
      image: "/professional-headshot-sarah-kim-cto.jpg",
    },
    {
      name: "Marcus Johnson",
      role: "Head of Design",
      bio: "Award-winning UX designer from Airbnb",
      image: "/professional-headshot-marcus-johnson-designer.jpg",
    },
  ]

  const milestones = [
    {
      year: "2023",
      event: "EngageX Founded",
      description: "Started with a vision to revolutionize event collaboration",
    },
    { year: "2023", event: "First 1,000 Users", description: "Reached our first milestone of active users" },
    {
      year: "2024",
      event: "AI Matching Launch",
      description: "Introduced our breakthrough AI-powered matching algorithm",
    },
    { year: "2024", event: "50,000+ Members", description: "Grew to serve innovators across 85+ countries" },
    { year: "2025", event: "Series A Funding", description: "Raised $15M to accelerate global expansion" },
  ]

  const values = [
    {
      icon: Target,
      title: "Innovation First",
      description: "We push the boundaries of what's possible in event technology",
    },
    {
      icon: Users,
      title: "Community Driven",
      description: "Every feature is built with our global community in mind",
    },
    {
      icon: Globe,
      title: "Global Impact",
      description: "Connecting innovators worldwide to solve humanity's biggest challenges",
    },
    {
      icon: Heart,
      title: "Human Centered",
      description: "Technology should enhance human connection, not replace it",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Navigation */}
      <nav className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center space-x-2 group">
              <ArrowLeft className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
              <span className="text-slate-400 group-hover:text-white transition-colors">Back to Home</span>
            </Link>

            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                EngageX
              </span>
            </Link>

            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
                Sign In
              </Button>
              <Button
                size="sm"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge
              variant="secondary"
              className="bg-blue-500/10 text-blue-400 border-blue-500/20 px-4 py-2 text-sm font-medium mb-8"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              About EngageX
            </Badge>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-balance mb-6">
              <span className="block">Revolutionizing</span>
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Event Collaboration
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 max-w-4xl mx-auto leading-relaxed text-pretty">
              EngageX is the world's first AI-powered event collaboration platform that transforms how innovators
              connect, collaborate, and create together. We're building the future of meaningful human interaction
              through technology.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 text-balance">Our Mission</h2>
              <p className="text-lg text-slate-400 leading-relaxed mb-8">
                We believe that the world's greatest innovations happen when brilliant minds come together. Our mission
                is to eliminate the barriers that prevent meaningful collaboration and create a platform where every
                interaction has the potential to spark the next breakthrough.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-400 mb-2">50,000+</div>
                  <div className="text-slate-400 text-sm">Active Innovators</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-purple-400 mb-2">2,500+</div>
                  <div className="text-slate-400 text-sm">Events Hosted</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-400 mb-2">85+</div>
                  <div className="text-slate-400 text-sm">Countries</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-400 mb-2">94%</div>
                  <div className="text-slate-400 text-sm">Success Rate</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img src="/diverse-team-collaborating-on-innovative-project.jpg" alt="Team collaboration" className="rounded-2xl shadow-2xl" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent rounded-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 text-balance">Our Values</h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto">
              These principles guide everything we do and shape how we build the future of collaboration
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="bg-slate-900/50 border-slate-800 hover:bg-slate-900/70 transition-colors">
                  <CardContent className="p-6 text-center">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-white mb-3">{value.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 text-balance">Meet Our Team</h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto">
              Passionate innovators from world-class companies, united by a vision to transform collaboration
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="bg-slate-900/50 border-slate-800 hover:bg-slate-900/70 transition-colors">
                <CardContent className="p-8 text-center">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
                  />
                  <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                  <p className="text-blue-400 font-medium mb-4">{member.role}</p>
                  <p className="text-slate-400 text-sm leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6 text-balance">Our Journey</h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto">
              From a simple idea to a global platform transforming how innovators collaborate
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-blue-500 to-purple-600" />

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"}`}>
                    <Card className="bg-slate-900/50 border-slate-800">
                      <CardContent className="p-6">
                        <div className="flex items-center mb-3">
                          <Badge variant="secondary" className="bg-blue-500/10 text-blue-400 border-blue-500/20">
                            {milestone.year}
                          </Badge>
                          <CheckCircle className="w-4 h-4 text-green-400 ml-2" />
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">{milestone.event}</h3>
                        <p className="text-slate-400 text-sm">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full border-4 border-slate-950" />
                  </div>

                  <div className="w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-2xl p-12 text-center">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 text-balance">
              Ready to Join the Innovation Revolution?
            </h3>
            <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto text-pretty">
              Be part of a global community that's shaping the future through meaningful collaboration.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold"
              >
                Join Our Community
                <Users className="w-5 h-5 ml-2" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white px-8 py-4 text-lg font-semibold bg-transparent"
              >
                Contact Us
                <Sparkles className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <Link href="/" className="flex items-center justify-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                EngageX
              </span>
            </Link>
            <p className="text-slate-400 text-sm">© 2025 EngageX. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
