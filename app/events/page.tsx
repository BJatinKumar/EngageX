"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"
import {
  Search,
  Filter,
  Calendar,
  Users,
  MapPin,
  TrendingUp,
  Code,
  Palette,
  Settings,
  Smartphone,
  Database,
  Mic,
  BookOpen,
  Home,
  Info,
  Zap,
  Menu,
  X,
  Sparkles,
  MessageSquare,
  Loader2,
} from "lucide-react"
import Link from "next/link"

// Navbar Component
function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const navItems = [
    { href: "/", icon: Home, label: "Home" },
    { href: "/events", icon: Calendar, label: "Events" },
    { href: "/collaborate", icon: MessageSquare, label: "Collaborate" },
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

interface Event {
  id: string
  title: string
  description: string
  category: string
  type: string
  startDate: string
  duration: number
  currentParticipants: number
  maxParticipants?: number
  tags: string[]
  trending?: boolean
  creator: {
    id: string
    name: string
    avatar?: string
  }
  spotsLeft?: number
}

export default function EventsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(true)
  const [registering, setRegistering] = useState<string | null>(null)
  const { toast } = useToast()

  const categories = [
    { id: "All", label: "All", icon: null },
    { id: "Tech", label: "Tech", icon: Code },
    { id: "Design", label: "Design", icon: Palette },
    { id: "DevOps", label: "DevOps", icon: Settings },
    { id: "Blockchain", label: "Blockchain", icon: Database },
    { id: "Mobile", label: "Mobile", icon: Smartphone },
    { id: "AI", label: "AI", icon: Database },
    { id: "Hackathon", label: "Hackathon", icon: Code },
    { id: "Conference", label: "Conference", icon: Mic },
    { id: "Workshop", label: "Workshop", icon: BookOpen },
    { id: "Lab", label: "Lab", icon: Settings },
  ]

  useEffect(() => {
    fetchEvents()
  }, [searchTerm, selectedCategory])

  const fetchEvents = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        search: searchTerm,
        category: selectedCategory,
        trending: "true",
      })

      const response = await fetch(`/api/events?${params}`)
      if (!response.ok) throw new Error("Failed to fetch events")

      const data = await response.json()
      setEvents(data.events || [])
    } catch (error) {
      console.error("[v0] Error fetching events:", error)
      toast({
        title: "Error",
        description: "Failed to load events. Please try again.",
        variant: "destructive",
      })
      // Fallback to mock data for demo
      setEvents([
        {
          id: "1",
          title: "AI Startup Hackathon 2025",
          description: "Build the next generation of AI-powered solutions that will change the world.",
          category: "Hackathon",
          type: "VIRTUAL",
          startDate: "2025-02-15T10:00:00Z",
          duration: 2880, // 48 hours in minutes
          currentParticipants: 250,
          maxParticipants: 500,
          tags: ["AI", "Machine Learning", "Startup"],
          trending: true,
          creator: { id: "1", name: "TechCorp", avatar: "/placeholder.svg" },
          spotsLeft: 250,
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (eventId: string) => {
    try {
      setRegistering(eventId)
      const response = await fetch(`/api/events/${eventId}/register`, {
        method: "POST",
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || "Registration failed")
      }

      toast({
        title: "Success!",
        description: "You've been registered for the event.",
      })

      // Refresh events to update participant count
      fetchEvents()
    } catch (error: any) {
      console.error("[v0] Registration error:", error)
      toast({
        title: "Registration Failed",
        description: error.message || "Please try again.",
        variant: "destructive",
      })
    } finally {
      setRegistering(null)
    }
  }

  const getCategoryIcon = (categoryId: string) => {
    const category = categories.find((cat) => cat.id === categoryId)
    return category?.icon
  }

  const formatDuration = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`
    if (minutes < 1440) return `${Math.floor(minutes / 60)} hours`
    return `${Math.floor(minutes / 1440)} days`
  }

  const filteredEvents = events.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.tags.some((tag: string) => tag.toLowerCase().includes(searchTerm.toLowerCase()))

    const matchesCategory = selectedCategory === "All" || event.category === selectedCategory

    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <div className="py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-12">
            <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 text-balance">Discover Amazing Events</h1>
            <p className="text-xl text-slate-400 max-w-3xl text-pretty">
              Find your next collaboration opportunity, learn new skills, and connect with like-minded innovators.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-12">
            {/* Search Bar */}
            <div className="relative mb-6">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
              <Input
                placeholder="Search events, skills, or topics..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="bg-slate-900 border-slate-700 text-white pl-12 py-4 text-lg"
              />
            </div>

            {/* Category Filters */}
            <div className="flex items-center space-x-2 mb-4">
              <Filter className="w-5 h-5 text-slate-400" />
              <span className="text-slate-400 font-medium">Filters:</span>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const Icon = category.icon
                return (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`
                      ${
                        selectedCategory === category.id
                          ? "bg-blue-600 hover:bg-blue-700 text-white"
                          : "border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
                      }
                    `}
                  >
                    {Icon && <Icon className="w-4 h-4 mr-1" />}
                    {category.label}
                  </Button>
                )
              })}
            </div>
          </div>

          {/* Trending Section */}
          <div className="mb-12">
            <div className="flex items-center space-x-2 mb-6">
              <TrendingUp className="w-6 h-6 text-orange-500" />
              <h2 className="text-2xl font-bold text-white">Trending Now</h2>
            </div>

            <div className="grid lg:grid-cols-3 gap-6">
              {filteredEvents
                .filter((event) => event.trending)
                .map((event) => {
                  const Icon = getCategoryIcon(event.category)
                  return (
                    <Card
                      key={event.id}
                      className="bg-slate-900/50 border-slate-800 hover:bg-slate-900/70 transition-all duration-300 group overflow-hidden"
                    >
                      <div className="relative">
                        <div className="h-48 bg-cover bg-center bg-slate-800 flex items-center justify-center">
                          <div className="text-slate-500 text-sm">{event.category} Event</div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-orange-500 hover:bg-orange-600 text-white">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              Trending
                            </Badge>
                          </div>
                          <div className="absolute top-4 right-4">
                            <Badge variant="secondary" className="bg-slate-800/80 text-white">
                              {event.category}
                            </Badge>
                          </div>
                          <div className="absolute bottom-4 left-4 right-4">
                            <h3 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                              {event.title}
                            </h3>
                          </div>
                        </div>
                      </div>

                      <CardContent className="p-6">
                        <p className="text-slate-400 mb-4 line-clamp-2">{event.description}</p>

                        <div className="flex items-center justify-between text-sm text-slate-500 mb-4">
                          <div className="flex items-center space-x-4">
                            <div className="flex items-center space-x-1">
                              <Calendar className="w-4 h-4" />
                              <span>{new Date(event.startDate).toLocaleDateString()}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="w-4 h-4" />
                              <span>
                                {event.currentParticipants}/{event.maxParticipants || "∞"}
                              </span>
                            </div>
                          </div>
                          <Badge variant="outline" className="border-slate-600 text-slate-400">
                            {event.type}
                          </Badge>
                        </div>

                        <div className="flex flex-wrap gap-2 mb-4">
                          {event.tags.map((tag: string, tagIndex: number) => (
                            <Badge key={tagIndex} variant="secondary" className="bg-slate-800 text-slate-300 text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>

                        <Button
                          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                          onClick={() => handleRegister(event.id)}
                          disabled={registering === event.id}
                        >
                          {registering === event.id ? (
                            <>
                              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                              Registering...
                            </>
                          ) : (
                            "Register Now"
                          )}
                        </Button>
                      </CardContent>
                    </Card>
                  )
                })}
            </div>
          </div>

          {/* All Events */}
          <div>
            <h2 className="text-2xl font-bold text-white mb-6">All Events</h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((event) => {
                const Icon = getCategoryIcon(event.category)
                return (
                  <Card
                    key={event.id}
                    className="bg-slate-900/50 border-slate-800 hover:bg-slate-900/70 transition-all duration-300 group"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center space-x-2">
                          {Icon && (
                            <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                              <Icon className="w-4 h-4 text-blue-400" />
                            </div>
                          )}
                          <Badge variant="outline" className="border-slate-600 text-slate-400">
                            {event.category}
                          </Badge>
                        </div>
                        {event.trending && (
                          <Badge className="bg-orange-500 hover:bg-orange-600 text-white">
                            <TrendingUp className="w-3 h-3 mr-1" />
                            Hot
                          </Badge>
                        )}
                      </div>
                      <CardTitle className="text-white group-hover:text-blue-400 transition-colors">
                        {event.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent>
                      <p className="text-slate-400 mb-4 line-clamp-2">{event.description}</p>

                      <div className="space-y-2 text-sm text-slate-500 mb-4">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(event.startDate).toLocaleDateString()}</span>
                          <span>•</span>
                          <span>{formatDuration(event.duration)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="w-4 h-4" />
                          <span>{event.currentParticipants} registered</span>
                          {event.spotsLeft && (
                            <>
                              <span>•</span>
                              <span>{event.spotsLeft} spots left</span>
                            </>
                          )}
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{event.type}</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-4">
                        {event.tags.slice(0, 3).map((tag: string, tagIndex: number) => (
                          <Badge key={tagIndex} variant="secondary" className="bg-slate-800 text-slate-300 text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {event.tags.length > 3 && (
                          <Badge variant="secondary" className="bg-slate-800 text-slate-300 text-xs">
                            +{event.tags.length - 3}
                          </Badge>
                        )}
                      </div>

                      <Button
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                        onClick={() => handleRegister(event.id)}
                        disabled={registering === event.id}
                      >
                        {registering === event.id ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Registering...
                          </>
                        ) : (
                          "Register Now"
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {filteredEvents.length === 0 && (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-slate-500" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">No events found</h3>
                <p className="text-slate-400">Try adjusting your search terms or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
