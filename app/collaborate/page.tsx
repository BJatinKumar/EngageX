"use client"

import type React from "react"

import { useState } from "react"
import { useSession, signIn, signOut } from "next-auth/react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  MessageSquare,
  Users,
  FileText,
  Code,
  Palette,
  Send,
  Paperclip,
  Download,
  Play,
  Save,
  Share2,
  UserPlus,
  Video,
  Mic,
  MicOff,
  VideoOff,
  ScreenShare,
  Home,
  Calendar,
  Zap,
  Info,
  Menu,
  X,
  Sparkles,
} from "lucide-react"
import Link from "next/link"
import { useCollaborate } from "@/hooks/use-collaborate"
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"

// Navbar Component (reused from homepage)
function Navbar() {
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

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
            {session ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={session.user?.image || "/placeholder-user.jpg"} />
                    <AvatarFallback>{session.user?.name?.[0] || "U"}</AvatarFallback>
                  </Avatar>
                  <span className="text-sm text-slate-300">{session.user?.name}</span>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-slate-300 hover:text-white"
                  onClick={() => signOut()}
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-slate-300 hover:text-white"
                  onClick={() => signIn()}
                >
                  Sign In
                </Button>
                <Button
                  size="sm"
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  onClick={() => signIn()}
                >
                  Get Started
                </Button>
              </>
            )}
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
                {session ? (
                  <>
                    <div className="flex items-center space-x-2 px-4 py-2">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={session.user?.image || "/placeholder-user.jpg"} />
                        <AvatarFallback>{session.user?.name?.[0] || "U"}</AvatarFallback>
                      </Avatar>
                      <span className="text-sm text-slate-300">{session.user?.name}</span>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="w-full justify-start text-slate-300 hover:text-white"
                      onClick={() => signOut()}
                    >
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="w-full justify-start text-slate-300 hover:text-white"
                      onClick={() => signIn()}
                    >
                      Sign In
                    </Button>
                    <Button
                      size="sm"
                      className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                      onClick={() => signIn()}
                    >
                      Get Started
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default function CollaboratePage() {
  const { data: session, status } = useSession();
  const [message, setMessage] = useState("");
  const [isVideoOn, setIsVideoOn] = useState(false);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);

  const {
    messages,
    files,
    codeContent,
    whiteboardContent,
    isLoading,
    sendMessage,
    uploadFile,
    teamMembers,
    aiSuggestions,
    isSuggestionsLoading,
    getAISuggestions,
  } = useCollaborate("general");

  if (status === "loading" || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
          <p className="text-lg text-slate-300">Loading collaboration space...</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
        <h1 className="text-2xl font-bold text-white">Sign in to Collaborate</h1>
        <p className="text-slate-300">Please sign in to access the collaboration features.</p>
        <Button asChild>
          <Link href="/auth/signin">Sign In</Link>
        </Button>
      </div>
    );
  }

  const mockTeamMembers = [
    {
      id: "1",
      name: "Alice Johnson",
      image: "/placeholder.svg?height=32&width=32",
      status: "online",
      skills: ["React", "TypeScript", "Node.js"],
    },
    {
      id: "2",
      name: "Bob Smith",
      image: "/placeholder.svg?height=32&width=32",
      status: "online",
      skills: ["Python", "Django", "PostgreSQL"],
    },
    {
      id: "3",
      name: "Carol Davis",
      image: "/placeholder.svg?height=32&width=32",
      status: "away",
      skills: ["UI/UX", "Figma", "CSS"],
    },
    {
      id: "4",
      name: "David Wilson",
      image: "/placeholder.svg?height=32&width=32",
      status: "online",
      skills: ["DevOps", "AWS", "Docker"],
    },
  ]

  const handleSendMessage = async () => {
    if (message.trim()) {
      await sendMessage(message.trim())
      setMessage("")
    }
  }

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      await uploadFile(file)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  // Loading and auth checks are already handled above

  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Collaboration Hub</h1>
              <p className="text-slate-400">Real-time collaboration with AI-powered team matching</p>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="secondary" className="bg-green-500/10 text-green-400 border-green-500/20">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>4 Active Members
              </Badge>
              <Button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700">
                <UserPlus className="w-4 h-4 mr-2" />
                Invite Members
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar - Team Members & AI Suggestions */}
          <div className="lg:col-span-1 space-y-6">
            {/* Active Members */}
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  Team Members
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockTeamMembers.map((user) => (
                  <div key={user.id} className="flex items-center space-x-3">
                    <div className="relative">
                      <Avatar className="w-8 h-8">
                        <AvatarImage src={user.image || "/placeholder.svg"} />
                        <AvatarFallback>
                          {user.name
                            ?.split(" ")
                            .map((n) => n[0])
                            .join("") || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-slate-900 ${
                          user.status === "online" ? "bg-green-400" : "bg-yellow-400"
                        }`}
                      ></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{user.name}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {user.skills.slice(0, 2).map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs bg-slate-800 text-slate-300">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* AI-Powered Suggestions */}
            <Card className="bg-slate-900/50 border-slate-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Sparkles className="w-5 h-5 mr-2 text-purple-400" />
                  AI Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-slate-800/50 p-4 rounded-lg">
                  <Textarea 
                    placeholder="Describe your current task or challenge..."
                    className="mb-3 bg-slate-900 border-slate-700"
                    onBlur={(e) => e.target.value && getAISuggestions && getAISuggestions(e.target.value)}
                  />

                  {isSuggestionsLoading ? (
                    <div className="text-center py-4">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto"></div>
                      <p className="text-sm text-slate-400 mt-2">Analyzing team and task...</p>
                    </div>
                  ) : aiSuggestions ? (
                    <>
                      {aiSuggestions && aiSuggestions.recommendedMember && (
                        <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg mb-3">
                          <p className="text-sm text-purple-300 font-medium mb-2">Recommended Teammate</p>
                          <div className="flex items-center space-x-2 mb-2">
                            <Avatar className="w-6 h-6">
                              <AvatarFallback className="text-xs">
                                {aiSuggestions.recommendedMember.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-sm text-white">{aiSuggestions.recommendedMember}</span>
                          </div>
                          <p className="text-xs text-slate-400">{aiSuggestions.reason}</p>
                        </div>
                      )}

                      {aiSuggestions && aiSuggestions.collaborationTip && (
                        <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg mb-3">
                          <p className="text-sm text-blue-300 font-medium mb-2">Collaboration Tip</p>
                          <p className="text-xs text-slate-400">{aiSuggestions.collaborationTip}</p>
                        </div>
                      )}

                      {aiSuggestions && aiSuggestions.technicalSuggestion && (
                        <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                          <p className="text-sm text-green-300 font-medium mb-2">Technical Suggestion</p>
                          <p className="text-xs text-slate-400">{aiSuggestions.technicalSuggestion}</p>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="text-center py-4">
                      <Sparkles className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                      <p className="text-sm text-slate-400">
                        Share your current task above to get personalized suggestions
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Collaboration Area */}
          <div className="lg:col-span-3">
            <Tabs defaultValue="chat" className="space-y-6">
              <TabsList className="grid w-full grid-cols-4 bg-slate-900/50 border border-slate-800">
                <TabsTrigger value="chat" className="flex items-center space-x-2">
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat</span>
                </TabsTrigger>
                <TabsTrigger value="files" className="flex items-center space-x-2">
                  <FileText className="w-4 h-4" />
                  <span>Files</span>
                </TabsTrigger>
                <TabsTrigger value="whiteboard" className="flex items-center space-x-2">
                  <Palette className="w-4 h-4" />
                  <span>Whiteboard</span>
                </TabsTrigger>
                <TabsTrigger value="code" className="flex items-center space-x-2">
                  <Code className="w-4 h-4" />
                  <span>Code Editor</span>
                </TabsTrigger>
              </TabsList>

              {/* Chat Tab */}
              <TabsContent value="chat" className="space-y-4">
                <Card className="bg-slate-900/50 border-slate-800">
                  <CardHeader className="pb-4">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">Team Chat</CardTitle>
                      <div className="flex items-center space-x-2">
                        <Button
                          size="sm"
                          variant={isVideoOn ? "default" : "outline"}
                          onClick={() => setIsVideoOn(!isVideoOn)}
                        >
                          {isVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant={isMicOn ? "default" : "outline"}
                          onClick={() => setIsMicOn(!isMicOn)}
                        >
                          {isMicOn ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                        </Button>
                        <Button
                          size="sm"
                          variant={isScreenSharing ? "default" : "outline"}
                          onClick={() => setIsScreenSharing(!isScreenSharing)}
                        >
                          <ScreenShare className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-96 mb-4">
                      <div className="space-y-4">
                        {messages.map((msg) => (
                          <div key={msg.id} className="flex items-start space-x-3">
                            <Avatar className="w-8 h-8">
                              <AvatarImage src={msg.user.image || "/placeholder.svg"} />
                              <AvatarFallback>
                                {msg.user.name
                                  ?.split(" ")
                                  .map((n) => n[0])
                                  .join("") || "U"}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center space-x-2 mb-1">
                                <span className="text-sm font-medium text-white">{msg.user.name}</span>
                                <span className="text-xs text-slate-500">
                                  {new Date(msg.createdAt).toLocaleTimeString([], {
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })}
                                </span>
                              </div>
                              <p className="text-sm text-slate-300">{msg.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>

                    <div className="flex items-center space-x-2">
                      <div className="flex-1 relative">
                        <Textarea
                          placeholder="Type your message..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          onKeyPress={handleKeyPress}
                          className="bg-slate-800 border-slate-700 text-white resize-none"
                          rows={1}
                        />
                      </div>
                      <div className="relative">
                        <input
                          type="file"
                          onChange={handleFileUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <Button size="sm" variant="outline">
                          <Paperclip className="w-4 h-4" />
                        </Button>
                      </div>
                      <Button size="sm" onClick={handleSendMessage} className="bg-blue-600 hover:bg-blue-700">
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Files Tab */}
              <TabsContent value="files" className="space-y-4">
                <Card className="bg-slate-900/50 border-slate-800">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">Shared Files</CardTitle>
                      <div className="relative">
                        <input
                          type="file"
                          onChange={handleFileUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <Paperclip className="w-4 h-4 mr-2" />
                          Upload File
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {files.map((file) => (
                        <div key={file.id} className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                              <FileText className="w-5 h-5 text-blue-400" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-white">{file.originalName}</p>
                              <p className="text-xs text-slate-400">
                                {(file.fileSize / 1024 / 1024).toFixed(1)} MB • Uploaded by {file.user.name} •{" "}
                                {new Date(file.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <Button size="sm" variant="outline" onClick={() => window.open(file.fileUrl, "_blank")}>
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                      {files.length === 0 && (
                        <div className="text-center py-8 text-slate-400">
                          <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                          <p>No files shared yet</p>
                          <p className="text-sm">Upload a file to get started</p>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Whiteboard Tab */}
              <TabsContent value="whiteboard" className="space-y-4">
                <Card className="bg-slate-900/50 border-slate-800">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">Virtual Whiteboard</CardTitle>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                          <Share2 className="w-4 h-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-96 bg-white rounded-lg border-2 border-dashed border-slate-600 flex items-center justify-center">
                      <div className="text-center">
                        <Palette className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                        <p className="text-slate-600 font-medium">Interactive Whiteboard</p>
                        <p className="text-slate-500 text-sm">Draw, sketch, and brainstorm together in real-time</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Code Editor Tab */}
              <TabsContent value="code" className="space-y-4">
                <Card className="bg-slate-900/50 border-slate-800">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-white">Collaborative Code Editor</CardTitle>
                      <div className="flex items-center space-x-2">
                        <Button size="sm" variant="outline">
                          <Share2 className="w-4 h-4 mr-2" />
                          Share
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={codeContent}
                      readOnly
                      className="h-96 bg-slate-950 border-slate-700 text-green-400 font-mono text-sm resize-none"
                      placeholder="Coming soon... Real-time collaborative code editing"
                    />
                    <div className="mt-4 flex items-center justify-between text-sm text-slate-400">
                      <span>Language: JavaScript</span>
                      <span>3 collaborators online</span>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
