"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Headphones,
  Play,
  Trophy,
  Users,
  Star,
  Zap,
  Target,
  Award,
  Clock,
  Home,
  Info,
  Calendar,
  Menu,
  X,
  Sparkles,
} from "lucide-react"
import Link from "next/link"

// Navbar Component
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/events", icon: Calendar, label: "Events" },
    { href: "/immersive", icon: Zap, label: "Immersive" },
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
                <Button variant="ghost" size="sm" className="w-full justify-start text-slate-300 hover:text-white">
                  Sign In
                </Button>
                <Button
                  size="sm"
                  className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default function ImmersivePage() {
  const [selectedTab, setSelectedTab] = useState("vr-ar")

  const vrExperiences = [
    {
      id: 1,
      title: "Virtual Innovation Lab",
      description: "Step into a cutting-edge research facility where you can experiment with futuristic technologies.",
      type: "VR Experience",
      duration: "45 minutes",
      participants: 1250,
      rating: 4.8,
      image: "/placeholder.svg?height=200&width=400&text=VR+Lab",
      tags: ["Innovation", "Technology", "Research"],
    },
    {
      id: 2,
      title: "AI Research Station",
      description: "Collaborate with AI systems in an immersive environment designed for breakthrough discoveries.",
      type: "VR Experience",
      duration: "60 minutes",
      participants: 980,
      rating: 4.9,
      image: "/placeholder.svg?height=200&width=400&text=AI+Station",
      tags: ["AI", "Machine Learning", "Research"],
    },
  ]

  const gamificationFeatures = [
    {
      icon: Trophy,
      title: "Achievement System",
      description: "Unlock badges and rewards as you participate and excel in events.",
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: Target,
      title: "Challenge Quests",
      description: "Complete skill-building challenges and compete with other participants.",
      gradient: "from-blue-500 to-purple-500",
    },
    {
      icon: Users,
      title: "Team Competitions",
      description: "Form teams and compete in collaborative challenges with real rewards.",
      gradient: "from-green-500 to-teal-500",
    },
    {
      icon: Star,
      title: "Skill Rankings",
      description: "Climb leaderboards and showcase your expertise in different domains.",
      gradient: "from-purple-500 to-pink-500",
    },
  ]

  const leaderboard = [
    { rank: 1, name: "Alex Chen", points: 2450, badge: "AI Innovator", avatar: "👨‍💻" },
    { rank: 2, name: "Sarah Kim", points: 2380, badge: "Design Master", avatar: "👩‍🎨" },
    { rank: 3, name: "Marcus Johnson", points: 2290, badge: "Code Wizard", avatar: "👨‍💼" },
    { rank: 4, name: "Emily Zhang", points: 2180, badge: "Data Scientist", avatar: "👩‍🔬" },
    { rank: 5, name: "David Rodriguez", points: 2120, badge: "UX Champion", avatar: "👨‍🎨" },
  ]

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 text-balance">Immersive Event Experiences</h1>
            <p className="text-xl text-slate-400 max-w-4xl mx-auto text-pretty">
              Step into the future of events with VR/AR experiences, gamification, and interactive challenges that
              transform learning and collaboration.
            </p>
          </div>

          {/* Navigation Tabs */}
          <Tabs value={selectedTab} onValueChange={setSelectedTab} className="mb-12">
            <TabsList className="grid w-full grid-cols-3 bg-slate-900 border-slate-800">
              <TabsTrigger value="vr-ar" className="data-[state=active]:bg-blue-600 data-[state=active]:text-white">
                <Headphones className="w-4 h-4 mr-2" />
                VR/AR Experiences
              </TabsTrigger>
              <TabsTrigger
                value="gamification"
                className="data-[state=active]:bg-purple-600 data-[state=active]:text-white"
              >
                <Trophy className="w-4 h-4 mr-2" />
                Gamification
              </TabsTrigger>
              <TabsTrigger
                value="leaderboards"
                className="data-[state=active]:bg-green-600 data-[state=active]:text-white"
              >
                <Award className="w-4 h-4 mr-2" />
                Leaderboards
              </TabsTrigger>
            </TabsList>

            {/* VR/AR Experiences Tab */}
            <TabsContent value="vr-ar" className="mt-8">
              <div className="mb-8">
                <div className="flex items-center justify-center mb-6">
                  <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 px-4 py-2">
                    {"🥽"} Coming Soon: Full VR Integration
                  </Badge>
                </div>

                <h2 className="text-3xl font-bold text-white mb-4">Virtual Reality Environments</h2>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {vrExperiences.map((experience) => (
                  <Card
                    key={experience.id}
                    className="bg-slate-900/50 border-slate-800 hover:bg-slate-900/70 transition-all duration-300 group overflow-hidden"
                  >
                    <div className="relative">
                      <div className="h-48 bg-slate-800 flex items-center justify-center">
                        <div className="text-slate-500 text-sm">VR Experience Preview</div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="absolute top-4 left-4">
                          <Badge className="bg-blue-600 hover:bg-blue-700 text-white">
                            <Headphones className="w-3 h-3 mr-1" />
                            VR Experience
                          </Badge>
                        </div>
                        <div className="absolute bottom-4 left-4 right-4">
                          <div className="flex items-center justify-between">
                            <Button
                              size="sm"
                              className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border-0"
                            >
                              <Play className="w-4 h-4 mr-2" />
                              Preview
                            </Button>
                            <div className="flex items-center space-x-2 text-white text-sm">
                              <Star className="w-4 h-4 fill-current text-yellow-400" />
                              <span>{experience.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                        {experience.title}
                      </h3>
                      <p className="text-slate-400 mb-4">{experience.description}</p>

                      <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                        <div className="flex items-center space-x-4">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{experience.duration}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{experience.participants.toLocaleString()} users</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {experience.tags.map((tag, tagIndex) => (
                          <Badge key={tagIndex} variant="secondary" className="bg-slate-800 text-slate-300 text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>

                      <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                        Launch Experience
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Gamification Tab */}
            <TabsContent value="gamification" className="mt-8">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-4">Gamification Features</h2>
                <p className="text-slate-400">
                  Engage with events through our comprehensive gamification system that rewards participation and
                  achievement.
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mb-12">
                {gamificationFeatures.map((feature, index) => {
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

              {/* Achievement Showcase */}
              <Card className="bg-slate-900/50 border-slate-800 p-8">
                <h3 className="text-2xl font-bold text-white mb-6 text-center">Your Achievements</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {[
                    { name: "First Event", icon: "🎯", earned: true },
                    { name: "Team Player", icon: "👥", earned: true },
                    { name: "Innovation Master", icon: "💡", earned: true },
                    { name: "Code Warrior", icon: "⚔️", earned: false },
                    { name: "Design Guru", icon: "🎨", earned: false },
                    { name: "AI Pioneer", icon: "🤖", earned: false },
                    { name: "Global Networker", icon: "🌍", earned: false },
                    { name: "Event Champion", icon: "👑", earned: false },
                  ].map((badge, index) => (
                    <div
                      key={index}
                      className={`text-center p-4 rounded-lg ${
                        badge.earned
                          ? "bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/30"
                          : "bg-slate-800 border-slate-700"
                      } border`}
                    >
                      <div className="text-3xl mb-2">{badge.icon}</div>
                      <p className={`text-sm font-medium ${badge.earned ? "text-yellow-400" : "text-slate-500"}`}>
                        {badge.name}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </TabsContent>

            {/* Leaderboards Tab */}
            <TabsContent value="leaderboards" className="mt-8">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-4">Global Leaderboard</h2>
                <p className="text-slate-400">
                  See how you rank among the top innovators and event participants worldwide.
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                {/* Top Performers */}
                <Card className="bg-slate-900/50 border-slate-800">
                  <CardHeader>
                    <CardTitle className="flex items-center text-white">
                      <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
                      Top Performers
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {leaderboard.map((user) => (
                        <div
                          key={user.rank}
                          className="flex items-center space-x-4 p-4 rounded-lg bg-slate-800/50 hover:bg-slate-800 transition-colors"
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                              user.rank === 1
                                ? "bg-yellow-500 text-black"
                                : user.rank === 2
                                  ? "bg-gray-400 text-black"
                                  : user.rank === 3
                                    ? "bg-amber-600 text-white"
                                    : "bg-slate-700 text-slate-300"
                            }`}
                          >
                            {user.rank}
                          </div>
                          <div className="text-2xl">{user.avatar}</div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-white">{user.name}</h4>
                            <p className="text-sm text-slate-400">{user.badge}</p>
                          </div>
                          <div className="text-right">
                            <div className="font-bold text-white">{user.points.toLocaleString()}</div>
                            <div className="text-sm text-slate-400">points</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Your Stats */}
                <Card className="bg-slate-900/50 border-slate-800">
                  <CardHeader>
                    <CardTitle className="flex items-center text-white">
                      <Star className="w-5 h-5 mr-2 text-blue-500" />
                      Your Statistics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      <div className="text-center p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-lg border border-blue-500/20">
                        <div className="text-3xl font-bold text-white mb-2">1,845</div>
                        <div className="text-sm text-slate-400">Your Current Points</div>
                        <div className="text-sm text-blue-400 mt-2">Rank #42 Globally</div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                          <div className="text-xl font-bold text-white">12</div>
                          <div className="text-xs text-slate-400">Events Joined</div>
                        </div>
                        <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                          <div className="text-xl font-bold text-white">8</div>
                          <div className="text-xs text-slate-400">Badges Earned</div>
                        </div>
                        <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                          <div className="text-xl font-bold text-white">156</div>
                          <div className="text-xs text-slate-400">Connections</div>
                        </div>
                        <div className="text-center p-4 bg-slate-800/50 rounded-lg">
                          <div className="text-xl font-bold text-white">94%</div>
                          <div className="text-xs text-slate-400">Completion Rate</div>
                        </div>
                      </div>

                      <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                        <Zap className="w-4 h-4 mr-2" />
                        Boost Your Ranking
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
