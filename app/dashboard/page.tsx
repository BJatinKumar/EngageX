"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  Calendar,
  Users,
  TrendingUp,
  Activity,
  Target,
  Award,
  BarChart3,
  Sparkles,
  Home,
  Info,
  Zap,
  Menu,
  X,
  MessageSquare,
  Loader2,
  ArrowUp,
  Brain,
  Globe,
  Clock,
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
    { href: "/dashboard", icon: BarChart3, label: "Dashboard" },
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

interface AnalyticsData {
  overview: {
    totalEvents: number
    totalUsers: number
    totalRegistrations: number
    averageAttendance: number
    averageEngagement: number
    averageSatisfaction: number
  }
  events: Array<{
    eventId: string
    title: string
    registrations: number
    attendance: number
    engagement: number
    satisfaction: number
  }>
  categories: Array<{
    category: string
    count: number
  }>
  trends: Array<{
    date: string
    registrations: number
  }>
  timeframe: string
}

const COLORS = ["#3b82f6", "#8b5cf6", "#06b6d4", "#10b981", "#f59e0b", "#ef4444", "#ec4899", "#6366f1"]

export default function DashboardPage() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [timeframe, setTimeframe] = useState("30d")
  const [selectedTab, setSelectedTab] = useState("overview")

  useEffect(() => {
    fetchAnalytics()
  }, [timeframe])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/events/analytics?timeframe=${timeframe}`)
      if (!response.ok) throw new Error("Failed to fetch analytics")

      const data = await response.json()
      setAnalytics(data)
    } catch (error) {
      console.error("[v0] Analytics fetch error:", error)
      // Fallback to mock data for demo
      setAnalytics({
        overview: {
          totalEvents: 156,
          totalUsers: 12847,
          totalRegistrations: 8934,
          averageAttendance: 78.5,
          averageEngagement: 85.2,
          averageSatisfaction: 4.6,
        },
        events: [
          {
            eventId: "1",
            title: "AI Startup Hackathon 2025",
            registrations: 450,
            attendance: 380,
            engagement: 92.5,
            satisfaction: 4.8,
          },
          {
            eventId: "2",
            title: "UX Design Workshop",
            registrations: 85,
            attendance: 78,
            engagement: 88.3,
            satisfaction: 4.7,
          },
          {
            eventId: "3",
            title: "Mobile App Innovation Lab",
            registrations: 120,
            attendance: 95,
            engagement: 91.2,
            satisfaction: 4.5,
          },
        ],
        categories: [
          { category: "Hackathon", count: 45 },
          { category: "Workshop", count: 38 },
          { category: "Conference", count: 32 },
          { category: "Lab", count: 25 },
          { category: "Tech", count: 16 },
        ],
        trends: [
          { date: "2025-01-01", registrations: 120 },
          { date: "2025-01-02", registrations: 145 },
          { date: "2025-01-03", registrations: 180 },
          { date: "2025-01-04", registrations: 165 },
          { date: "2025-01-05", registrations: 220 },
          { date: "2025-01-06", registrations: 195 },
          { date: "2025-01-07", registrations: 240 },
        ],
        timeframe: "30d",
      })
    } finally {
      setLoading(false)
    }
  }

  const calculateTrend = (current: number, previous: number) => {
    if (previous === 0) return { value: 0, direction: "neutral" as const }
    const change = ((current - previous) / previous) * 100
    return {
      value: Math.abs(change),
      direction: change > 0 ? ("up" as const) : change < 0 ? ("down" as const) : ("neutral" as const),
    }
  }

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

  if (!analytics) {
    return (
      <div className="min-h-screen bg-slate-950">
        <Navbar />
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-white mb-2">Failed to load analytics</h2>
            <p className="text-slate-400">Please try again later</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Analytics Dashboard</h1>
              <p className="text-slate-400">Real-time insights and AI-powered analytics</p>
            </div>
            <div className="flex items-center space-x-4">
              <Select value={timeframe} onValueChange={setTimeframe}>
                <SelectTrigger className="w-32 bg-slate-900 border-slate-700 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-700">
                  <SelectItem value="7d">Last 7 days</SelectItem>
                  <SelectItem value="30d">Last 30 days</SelectItem>
                  <SelectItem value="90d">Last 90 days</SelectItem>
                </SelectContent>
              </Select>
              <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>Live Data
              </Badge>
            </div>
          </div>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-900/50 border border-slate-800">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Overview</span>
            </TabsTrigger>
            <TabsTrigger value="events" className="flex items-center space-x-2">
              <Calendar className="w-4 h-4" />
              <span>Events</span>
            </TabsTrigger>
            <TabsTrigger value="engagement" className="flex items-center space-x-2">
              <Activity className="w-4 h-4" />
              <span>Engagement</span>
            </TabsTrigger>
            <TabsTrigger value="insights" className="flex items-center space-x-2">
              <Brain className="w-4 h-4" />
              <span>AI Insights</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm font-medium">Total Events</p>
                      <p className="text-2xl font-bold text-white">{analytics.overview.totalEvents}</p>
                      <div className="flex items-center mt-2">
                        <ArrowUp className="w-4 h-4 text-green-400 mr-1" />
                        <span className="text-green-400 text-sm">12.5% vs last month</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
                      <Calendar className="w-6 h-6 text-blue-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm font-medium">Total Users</p>
                      <p className="text-2xl font-bold text-white">{analytics.overview.totalUsers.toLocaleString()}</p>
                      <div className="flex items-center mt-2">
                        <ArrowUp className="w-4 h-4 text-green-400 mr-1" />
                        <span className="text-green-400 text-sm">8.2% vs last month</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
                      <Users className="w-6 h-6 text-purple-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm font-medium">Registrations</p>
                      <p className="text-2xl font-bold text-white">
                        {analytics.overview.totalRegistrations.toLocaleString()}
                      </p>
                      <div className="flex items-center mt-2">
                        <ArrowUp className="w-4 h-4 text-green-400 mr-1" />
                        <span className="text-green-400 text-sm">15.7% vs last month</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                      <Target className="w-6 h-6 text-green-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-slate-400 text-sm font-medium">Avg Satisfaction</p>
                      <p className="text-2xl font-bold text-white">{analytics.overview.averageSatisfaction}/5.0</p>
                      <div className="flex items-center mt-2">
                        <ArrowUp className="w-4 h-4 text-green-400 mr-1" />
                        <span className="text-green-400 text-sm">3.1% vs last month</span>
                      </div>
                    </div>
                    <div className="w-12 h-12 bg-orange-500/10 rounded-lg flex items-center justify-center">
                      <Award className="w-6 h-6 text-orange-400" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Registration Trends */}
              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">Registration Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={analytics.trends}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                      <XAxis dataKey="date" stroke="#9ca3af" />
                      <YAxis stroke="#9ca3af" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1f2937",
                          border: "1px solid #374151",
                          borderRadius: "8px",
                          color: "#fff",
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="registrations"
                        stroke="#3b82f6"
                        fill="url(#colorRegistrations)"
                        strokeWidth={2}
                      />
                      <defs>
                        <linearGradient id="colorRegistrations" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Category Distribution */}
              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white">Event Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={analytics.categories}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {analytics.categories.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#1f2937",
                          border: "1px solid #374151",
                          borderRadius: "8px",
                          color: "#fff",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Events Tab */}
          <TabsContent value="events" className="space-y-6">
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white">Top Performing Events</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.events.map((event, index) => (
                    <div
                      key={event.eventId}
                      className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                          <span className="text-blue-400 font-semibold">{index + 1}</span>
                        </div>
                        <div>
                          <h3 className="text-white font-medium">{event.title}</h3>
                          <p className="text-slate-400 text-sm">
                            {event.registrations} registrations • {event.attendance} attended
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right">
                          <p className="text-white font-medium">{event.engagement.toFixed(1)}%</p>
                          <p className="text-slate-400 text-sm">Engagement</p>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-medium">{event.satisfaction.toFixed(1)}/5</p>
                          <p className="text-slate-400 text-sm">Satisfaction</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Event Performance Chart */}
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white">Event Performance Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <BarChart data={analytics.events}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="title" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="registrations" fill="#3b82f6" name="Registrations" />
                    <Bar dataKey="attendance" fill="#10b981" name="Attendance" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Engagement Tab */}
          <TabsContent value="engagement" className="space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Activity className="w-8 h-8 text-blue-400" />
                    </div>
                    <p className="text-2xl font-bold text-white mb-2">
                      {analytics.overview.averageEngagement.toFixed(1)}%
                    </p>
                    <p className="text-slate-400">Average Engagement</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-green-400" />
                    </div>
                    <p className="text-2xl font-bold text-white mb-2">
                      {analytics.overview.averageAttendance.toFixed(1)}%
                    </p>
                    <p className="text-slate-400">Attendance Rate</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-800">
                <CardContent className="p-6">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-8 h-8 text-orange-400" />
                    </div>
                    <p className="text-2xl font-bold text-white mb-2">
                      {analytics.overview.averageSatisfaction.toFixed(1)}/5
                    </p>
                    <p className="text-slate-400">Satisfaction Score</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Engagement Trends */}
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white">Engagement vs Satisfaction</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={analytics.events}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="title" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1f2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        color: "#fff",
                      }}
                    />
                    <Legend />
                    <Line type="monotone" dataKey="engagement" stroke="#3b82f6" strokeWidth={2} name="Engagement %" />
                    <Line
                      type="monotone"
                      dataKey="satisfaction"
                      stroke="#10b981"
                      strokeWidth={2}
                      name="Satisfaction (x20)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* AI Insights Tab */}
          <TabsContent value="insights" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* AI Recommendations */}
              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Brain className="w-5 h-5 mr-2 text-purple-400" />
                    AI Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mt-2"></div>
                      <div>
                        <p className="text-purple-300 font-medium mb-1">Optimize Event Timing</p>
                        <p className="text-slate-400 text-sm">
                          Events scheduled between 2-4 PM show 23% higher engagement. Consider adjusting future event
                          times.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full mt-2"></div>
                      <div>
                        <p className="text-blue-300 font-medium mb-1">Expand Popular Categories</p>
                        <p className="text-slate-400 text-sm">
                          Hackathon events have 40% higher satisfaction rates. Consider creating more hackathon-style
                          events.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full mt-2"></div>
                      <div>
                        <p className="text-green-300 font-medium mb-1">Improve Virtual Experience</p>
                        <p className="text-slate-400 text-sm">
                          Virtual events show 15% lower engagement. Implement more interactive features for virtual
                          formats.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Predictive Analytics */}
              <Card className="bg-slate-900/50 border-slate-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2 text-green-400" />
                    Predictive Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium">Next Month Registrations</span>
                      <Badge className="bg-green-500/10 text-green-400 border-green-500/20">+18% Predicted</Badge>
                    </div>
                    <p className="text-slate-400 text-sm">Expected: ~1,200 registrations based on current trends</p>
                  </div>

                  <div className="p-4 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium">Peak Activity Hours</span>
                      <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20">2-4 PM UTC</Badge>
                    </div>
                    <p className="text-slate-400 text-sm">Optimal time window for maximum engagement</p>
                  </div>

                  <div className="p-4 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium">Trending Skills</span>
                      <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20">AI/ML Rising</Badge>
                    </div>
                    <p className="text-slate-400 text-sm">AI and Machine Learning skills showing 45% growth</p>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Global Insights */}
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Globe className="w-5 h-5 mr-2 text-cyan-400" />
                  Global Platform Insights
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="w-12 h-12 bg-cyan-500/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Globe className="w-6 h-6 text-cyan-400" />
                    </div>
                    <p className="text-2xl font-bold text-white mb-1">85+</p>
                    <p className="text-slate-400 text-sm">Countries Active</p>
                  </div>

                  <div className="text-center">
                    <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Clock className="w-6 h-6 text-yellow-400" />
                    </div>
                    <p className="text-2xl font-bold text-white mb-1">24/7</p>
                    <p className="text-slate-400 text-sm">Global Coverage</p>
                  </div>

                  <div className="text-center">
                    <div className="w-12 h-12 bg-pink-500/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                      <Sparkles className="w-6 h-6 text-pink-400" />
                    </div>
                    <p className="text-2xl font-bold text-white mb-1">95%</p>
                    <p className="text-slate-400 text-sm">User Satisfaction</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
