"use client"

import { useState, useEffect } from "react"
import { useSession } from "next-auth/react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, Github, MessageSquare, CreditCard, Shield } from "lucide-react"

interface Integration {
  id: string
  type: string
  isActive: boolean
  metadata?: any
  createdAt: string
}

export default function IntegrationsPage() {
  const { data: session } = useSession()
  const [integrations, setIntegrations] = useState<Integration[]>([])
  const [loading, setLoading] = useState(true)
  const [githubRepos, setGithubRepos] = useState([])

  useEffect(() => {
    if (session) {
      fetchIntegrations()
    }
  }, [session])

  const fetchIntegrations = async () => {
    try {
      const [calendarRes, githubRes, slackRes] = await Promise.all([
        fetch("/api/integrations/calendar"),
        fetch("/api/integrations/github"),
        fetch("/api/integrations/slack"),
      ])

      const [calendar, github, slack] = await Promise.all([calendarRes.json(), githubRes.json(), slackRes.json()])

      const allIntegrations = [
        ...(calendar.integrations || []),
        ...(github.connected ? [github.integration] : []),
        ...(slack.connected ? [slack.integration] : []),
      ]

      setIntegrations(allIntegrations)
      if (github.repos) setGithubRepos(github.repos)
    } catch (error) {
      console.error("Failed to fetch integrations:", error)
    } finally {
      setLoading(false)
    }
  }

  const connectGitHub = async () => {
    // Mock GitHub OAuth flow
    const mockToken = "ghp_" + Math.random().toString(36).substr(2, 40)
    const mockUsername = session?.user?.name?.toLowerCase().replace(/\s+/g, "") || "user"

    try {
      const response = await fetch("/api/integrations/github", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accessToken: mockToken,
          username: mockUsername,
        }),
      })

      if (response.ok) {
        fetchIntegrations()
      }
    } catch (error) {
      console.error("GitHub connection failed:", error)
    }
  }

  const connectSlack = async () => {
    // Mock Slack OAuth flow
    const mockToken = "xoxb-" + Math.random().toString(36).substr(2, 50)

    try {
      const response = await fetch("/api/integrations/slack", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          accessToken: mockToken,
          teamId: "T1234567890",
          teamName: "EngageX Team",
          channelId: "C1234567890",
        }),
      })

      if (response.ok) {
        fetchIntegrations()
      }
    } catch (error) {
      console.error("Slack connection failed:", error)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Navigation */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">E</span>
                </div>
                <span className="text-xl font-bold">EngageX</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" asChild>
                <a href="/">Home</a>
              </Button>
              <Button variant="ghost" asChild>
                <a href="/events">Events</a>
              </Button>
              <Button variant="ghost" asChild>
                <a href="/collaborate">Collaborate</a>
              </Button>
              <Button variant="ghost" asChild>
                <a href="/dashboard">Dashboard</a>
              </Button>
              <Button variant="outline" className="bg-blue-600 hover:bg-blue-700">
                Integrations
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Integrations</h1>
          <p className="text-slate-400">Connect your favorite tools and services to enhance your EngageX experience.</p>
        </div>

        <Tabs defaultValue="productivity" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-800">
            <TabsTrigger value="productivity">Productivity</TabsTrigger>
            <TabsTrigger value="development">Development</TabsTrigger>
            <TabsTrigger value="communication">Communication</TabsTrigger>
            <TabsTrigger value="payments">Payments</TabsTrigger>
          </TabsList>

          <TabsContent value="productivity" className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="bg-slate-900 border-slate-700">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-8 w-8 text-blue-500" />
                    <div>
                      <CardTitle>Google Calendar</CardTitle>
                      <CardDescription>Sync events with your Google Calendar</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <p className="text-sm text-slate-400">
                        Automatically add EngageX events to your calendar and get reminders.
                      </p>
                      <Badge variant="secondary">Coming Soon</Badge>
                    </div>
                    <Switch disabled />
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900 border-slate-700">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <Calendar className="h-8 w-8 text-orange-500" />
                    <div>
                      <CardTitle>Outlook Calendar</CardTitle>
                      <CardDescription>Sync events with Microsoft Outlook</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="space-y-2">
                      <p className="text-sm text-slate-400">Keep your Outlook calendar in sync with EngageX events.</p>
                      <Badge variant="secondary">Coming Soon</Badge>
                    </div>
                    <Switch disabled />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="development" className="space-y-6">
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <Github className="h-8 w-8 text-white" />
                  <div>
                    <CardTitle>GitHub</CardTitle>
                    <CardDescription>Connect your GitHub repositories</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-slate-400">
                    Share your projects during hackathons and collaborate on code.
                  </p>

                  {integrations.find((i) => i.type === "GITHUB") ? (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Badge variant="default" className="bg-green-600">
                          Connected
                        </Badge>
                        <span className="text-sm text-slate-400">
                          @{integrations.find((i) => i.type === "GITHUB")?.metadata?.username}
                        </span>
                      </div>

                      {githubRepos.length > 0 && (
                        <div className="space-y-2">
                          <Label className="text-sm font-medium">Recent Repositories</Label>
                          <div className="space-y-1 max-h-32 overflow-y-auto">
                            {githubRepos.slice(0, 5).map((repo: any) => (
                              <div key={repo.id} className="flex items-center justify-between p-2 bg-slate-800 rounded">
                                <span className="text-sm">{repo.name}</span>
                                <Badge variant="outline" className="text-xs">
                                  {repo.language || "Unknown"}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <Button onClick={connectGitHub} className="bg-slate-800 hover:bg-slate-700">
                      Connect GitHub
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="communication" className="space-y-6">
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <MessageSquare className="h-8 w-8 text-purple-500" />
                  <div>
                    <CardTitle>Slack</CardTitle>
                    <CardDescription>Get notifications in your Slack workspace</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-slate-400">
                    Receive event updates, collaboration requests, and team notifications.
                  </p>

                  {integrations.find((i) => i.type === "SLACK") ? (
                    <div className="space-y-3">
                      <div className="flex items-center space-x-2">
                        <Badge variant="default" className="bg-green-600">
                          Connected
                        </Badge>
                        <span className="text-sm text-slate-400">
                          {integrations.find((i) => i.type === "SLACK")?.metadata?.teamName}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <Label className="text-sm font-medium">Notification Settings</Label>
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Event reminders</span>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Team match notifications</span>
                            <Switch defaultChecked />
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm">Achievement updates</span>
                            <Switch />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Button onClick={connectSlack} className="bg-purple-600 hover:bg-purple-700">
                      Connect Slack
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payments" className="space-y-6">
            <Card className="bg-slate-900 border-slate-700">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  <CreditCard className="h-8 w-8 text-green-500" />
                  <div>
                    <CardTitle>Payment Methods</CardTitle>
                    <CardDescription>Manage your payment options for events</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-slate-400">Securely store payment methods for quick event registration.</p>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-slate-800 rounded">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-5 bg-blue-600 rounded"></div>
                        <span className="text-sm">•••• •••• •••• 4242</span>
                      </div>
                      <Badge variant="default" className="bg-green-600">
                        Primary
                      </Badge>
                    </div>

                    <Button variant="outline" className="w-full bg-transparent">
                      Add Payment Method
                    </Button>
                  </div>

                  <div className="pt-4 border-t border-slate-700">
                    <div className="flex items-center space-x-2 mb-3">
                      <Shield className="h-4 w-4 text-green-500" />
                      <span className="text-sm font-medium">Security Features</span>
                    </div>
                    <ul className="text-sm text-slate-400 space-y-1">
                      <li>• End-to-end encryption</li>
                      <li>• PCI DSS compliant</li>
                      <li>• Fraud protection</li>
                      <li>• Secure tokenization</li>
                    </ul>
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
