"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import {
  Calendar,
  Users,
  CheckCircle,
  Globe,
  Target,
  Sparkles,
  BarChart3,
  Zap,
  Building2,
  Rocket,
  Wrench,
  Cloud,
  Home,
  Info,
  Menu,
  X,
  MessageSquare,
} from "lucide-react"

// Navbar Component
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/events", icon: Calendar, label: "Events" },
    { href: "/collaborate", icon: MessageSquare, label: "Collaborate" },
    { href: "/immersive", icon: Zap, label: "Immersive" },
    { href: "/dashboard", icon: BarChart3, label: "Dashboard" }, // Added dashboard nav item
    { href: "/about", icon: Info, label: "About" },
  ]

  return (
    <nav className="bg-slate-900/95 backdrop-blur-sm border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              EngageX
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center space-x-1 text-slate-300 hover:text-white transition-colors group"
                >
                  <Icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link href="/auth/signin">
              <Button variant="ghost" size="sm" className="text-slate-300 hover:text-white">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/signup">
              <Button
                size="sm"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
              >
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="sm" onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-300">
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-slate-800">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center space-x-2 text-slate-300 hover:text-white py-2 px-4 rounded-md hover:bg-slate-800 transition-colors"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                )
              })}

              <div className="pt-3 border-t border-slate-700 space-y-2">
                <Link href="/auth/signin">
                  <Button variant="ghost" size="sm" className="w-full justify-start text-slate-300 hover:text-white">
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/signup">
                  <Button
                    size="sm"
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

// Footer Component
function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <Link href="/" className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                EngageX
              </span>
            </Link>
            <p className="text-slate-400 mb-4 max-w-md">
              Transform your events with AI-powered matching, immersive experiences, and data-driven insights. Join
              thousands of innovators building the future together.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h3 className="text-white font-semibold mb-4">Platform</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/events" className="text-slate-400 hover:text-white transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/immersive" className="text-slate-400 hover:text-white transition-colors">
                  Immersive
                </Link>
              </li>
              <li>
                <Link href="/teams" className="text-slate-400 hover:text-white transition-colors">
                  Team Formation
                </Link>
              </li>
              <li>
                <Link href="/workspace" className="text-slate-400 hover:text-white transition-colors">
                  Workspace
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/about" className="text-slate-400 hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-400 hover:text-white transition-colors">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-400 hover:text-white transition-colors">
                  Terms
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center">
            <p className="text-slate-400 text-sm">© 2025 EngageX. All rights reserved.</p>
            <div className="flex items-center space-x-2 mt-4 sm:mt-0">
              <span className="text-slate-500 text-sm">Made with</span>
              <span className="text-red-400">{"♥"}</span>
              <span className="text-slate-500 text-sm">for innovators worldwide</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function HomePage() {
  const [stats, setStats] = useState({
    events: 2500,
    participants: 50000,
    successRate: 94,
    countries: 85,
  })

  useEffect(() => {
    // Animate counters
    const animateCounter = (key: keyof typeof stats, target: number) => {
      let current = 0
      const increment = target / 100
      const timer = setInterval(() => {
        current += increment
        if (current >= target) {
          current = target
          clearInterval(timer)
        }
        setStats((prev) => ({ ...prev, [key]: Math.floor(current) }))
      }, 20)
    }

    animateCounter("events", 2500)
    animateCounter("participants", 50000)
    animateCounter("successRate", 94)
    animateCounter("countries", 85)
  }, [])

  const features = [
    {
      icon: Target,
      title: "AI-Powered Matching",
      description:
        "Our intelligent algorithm connects you with the perfect teammates based on skills, interests, and past collaboration success.",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Zap,
      title: "Immersive Experiences",
      description:
        "Step into virtual reality environments, interactive workshops, and gamified challenges that make learning unforgettable.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: BarChart3,
      title: "Smart Analytics",
      description:
        "Track engagement, measure impact, and get predictive insights to optimize your events for maximum success.",
      gradient: "from-green-500 to-teal-500",
    },
  ]

  const partners = [
    { name: "TechCorp", tier: "Platinum Partner", icon: Building2 },
    { name: "StartupX", tier: "Gold Partner", icon: Rocket },
    { name: "DevTools", tier: "Silver Partner", icon: Wrench },
    { name: "CloudLab", tier: "Bronze Partner", icon: Cloud },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/20 to-transparent" />
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center justify-center mb-8">
              <Badge
                variant="secondary"
                className="bg-blue-500/10 text-blue-400 border-blue-500/20 px-4 py-2 text-sm font-medium"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Revolutionizing Event Collaboration
              </Badge>
            </div>

            {/* Main Heading */}
            <div className="space-y-6 mb-12">
              <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight text-balance">
                <span className="block">Engage Smarter.</span>
                <span className="block">Collaborate Better.</span>
                <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Experience Events Differently.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-slate-400 max-w-4xl mx-auto leading-relaxed text-pretty">
                Transform your events with AI-powered matching, immersive experiences, and data-driven insights. Join
                thousands of innovators building the future together.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button
                size="lg"
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold"
              >
                <Calendar className="w-5 h-5 mr-2" />
                Join an Event
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white px-8 py-4 text-lg font-semibold bg-transparent"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Host an Event
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2 text-blue-400">
                  <Calendar className="w-6 h-6" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{stats.events.toLocaleString()}+</div>
                <div className="text-slate-400 text-sm">Active Events</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center mb-2 text-purple-400">
                  <Users className="w-6 h-6" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-1">
                  {stats.participants.toLocaleString()}+
                </div>
                <div className="text-slate-400 text-sm">Global Members</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center mb-2 text-green-400">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{stats.successRate}%</div>
                <div className="text-slate-400 text-sm">Success Rate</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center mb-2 text-orange-400">
                  <Globe className="w-6 h-6" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-1">{stats.countries}+</div>
                <div className="text-slate-400 text-sm">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 text-balance">Powered by Innovation</h2>
            <p className="text-lg text-slate-400 max-w-3xl mx-auto text-pretty">
              Experience the next generation of event technology with AI-driven features that transform how you connect,
              collaborate, and create.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card
                  key={index}
                  className="bg-slate-900/50 border-slate-800 hover:bg-slate-900/70 transition-colors group"
                >
                  <CardContent className="p-8">
                    <div
                      className={`w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4">{feature.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-20 lg:py-32 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6 text-balance">Trusted by Industry Leaders</h2>
            <p className="text-lg text-slate-400">Join the ecosystem of innovation</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {partners.map((partner, index) => {
              const Icon = partner.icon
              return (
                <div key={index} className="text-center group">
                  <div className="w-16 h-16 bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-slate-700 transition-colors">
                    <Icon className="w-8 h-8 text-slate-400 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-1">{partner.name}</h3>
                  <p className="text-sm text-slate-500">{partner.tier}</p>
                </div>
              )
            })}
          </div>

          {/* CTA Card */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700 rounded-2xl p-12 text-center">
            <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 text-balance">
              Ready to Transform Your Events?
            </h3>
            <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto text-pretty">
              Join thousands of innovators already building the future of collaboration.
            </p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold"
            >
              Get Started Today
              <Sparkles className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
