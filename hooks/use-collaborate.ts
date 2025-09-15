"use client"

import { useState, useEffect, useCallback } from "react"
import { useSession } from "next-auth/react"

interface Message {
  id: string
  content: string
  user: {
    id: string
    name: string
    image?: string
  }
  createdAt: string
}

interface CollaborationFile {
  id: string
  filename: string
  originalName: string
  fileUrl: string
  fileSize: number
  mimeType: string
  user: {
    id: string
    name: string
    avatar?: string
  }
  createdAt: string
}

interface TeamMember {
  id: string
  name: string
  skills: string[]
  avatar?: string
}

interface AISuggestion {
  recommendedMember: string
  reason: string
  collaborationTip: string
  technicalSuggestion: string
}

export function useCollaborate(roomId = "general") {
  const { data: session } = useSession()
  const [messages, setMessages] = useState<Message[]>([])
  const [files, setFiles] = useState<CollaborationFile[]>([])
  const [codeContent, setCodeContent] = useState("")
  const [whiteboardContent, setWhiteboardContent] = useState("")
  const [isLoading, setIsLoading] = useState(true)

  // Load mock data for prototype
  useEffect(() => {
    if (!session?.user) {
      setIsLoading(false)
      return
    }

    // Simulate API delay
    setTimeout(() => {
      // Mock messages
      setMessages([
        {
          id: "1",
          content: "👋 Welcome to the collaboration space!",
          user: {
            id: "system",
            name: "System",
            image: "/placeholder-logo.svg"
          },
          createdAt: new Date().toISOString()
        },
        {
          id: "2",
          content: "Feel free to chat, share files, code together, or use the whiteboard!",
          user: {
            id: "system",
            name: "System",
            image: "/placeholder-logo.svg"
          },
          createdAt: new Date().toISOString()
        }
      ])

      // Mock files
      setFiles([
        {
          id: "1",
          filename: "project-plan.pdf",
          originalName: "Project Plan 2025.pdf",
          fileUrl: "/placeholder.pdf",
          fileSize: 1024 * 1024,
          mimeType: "application/pdf",
          user: {
            id: "system",
            name: "System",
            avatar: "/placeholder-logo.svg"
          },
          createdAt: new Date().toISOString()
        }
      ])

      // Mock code content
      setCodeContent("// Welcome to the code editor!\nconsole.log('Hello, World!');\n\n// Start coding here...")

      // Mock whiteboard content
      setWhiteboardContent(JSON.stringify({
        nodes: [],
        edges: [],
        viewport: { x: 0, y: 0, zoom: 1 }
      }))

      setIsLoading(false)
    }, 1000)
  }, [session])

  const sendMessage = useCallback(
    async (content: string) => {
      if (!session?.user || !content.trim()) return

      // Create mock message
      const newMessage: Message = {
        id: Date.now().toString(),
        content: content.trim(),
        user: {
          id: "1",
          name: session.user.name || "User",
          image: session.user.image || "/placeholder-user.jpg"
        },
        createdAt: new Date().toISOString()
      }

      setMessages((prev) => [...prev, newMessage])
    },
    [session],
  )

  const uploadFile = useCallback(
    async (file: File) => {
      if (!session?.user) return

      // Create mock file upload
      const newFile: CollaborationFile = {
        id: Date.now().toString(),
        filename: file.name,
        originalName: file.name,
        fileUrl: URL.createObjectURL(file),
        fileSize: file.size,
        mimeType: file.type,
        user: {
          id: "1",
          name: session.user.name || "User",
          avatar: session.user.image || undefined
        },
        createdAt: new Date().toISOString()
      }

      setFiles((prev) => [newFile, ...prev])
      return newFile
    },
    [session],
  )

  // Mock team members for prototype
  const [teamMembers] = useState<TeamMember[]>([
    {
      id: "1",
      name: "Sarah Kim",
      skills: ["React", "TypeScript", "Node.js", "UI/UX"],
      avatar: "/professional-headshot-sarah-kim-cto.jpg"
    },
    {
      id: "2",
      name: "Alex Chen",
      skills: ["Python", "Machine Learning", "Data Science", "Cloud Architecture"],
      avatar: "/professional-headshot-alex-chen-ceo.jpg"
    },
    {
      id: "3",
      name: "Marcus Johnson",
      skills: ["Design Systems", "Figma", "Frontend", "Accessibility"],
      avatar: "/professional-headshot-marcus-johnson-designer.jpg"
    }
  ])

  const [aiSuggestions, setAISuggestions] = useState<AISuggestion | null>(null)
  const [isSuggestionsLoading, setSuggestionsLoading] = useState(false)

  const getFallbackSuggestions = (task: string): AISuggestion => {
    // Analyze task keywords to provide relevant team member suggestions
    const taskLower = task.toLowerCase()
    let recommendedMember = teamMembers[0]
    
    if (taskLower.includes("design") || taskLower.includes("ui") || taskLower.includes("ux")) {
      recommendedMember = teamMembers.find(m => m.skills.includes("Design Systems")) || teamMembers[0]
    } else if (taskLower.includes("data") || taskLower.includes("ml") || taskLower.includes("ai")) {
      recommendedMember = teamMembers.find(m => m.skills.includes("Machine Learning")) || teamMembers[0]
    } else if (taskLower.includes("frontend") || taskLower.includes("react")) {
      recommendedMember = teamMembers.find(m => m.skills.includes("React")) || teamMembers[0]
    }

    return {
      recommendedMember: recommendedMember.name,
      reason: `${recommendedMember.name} has expertise in ${recommendedMember.skills.join(", ")} which aligns well with this task.`,
      collaborationTip: "Consider starting with a quick team sync to align on goals and approach. Break down the task into smaller, manageable pieces.",
      technicalSuggestion: "Utilize version control best practices and maintain clear documentation as you progress."
    }
  }

  const getAISuggestions = useCallback(async (task: string) => {
    if (!task.trim()) return
    setSuggestionsLoading(true)
    try {
      // Use the Gemini API to get suggestions
      const response = await fetch("/api/collaborate/ai-suggestions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          task,
          teamMembers
        })
      })

      if (!response.ok) {
        throw new Error("Failed to get AI suggestions")
      }

      const suggestions = await response.json()
      setAISuggestions(suggestions)
    } catch (error) {
      console.error("Error getting AI suggestions:", error)
      // Use fallback suggestions if AI fails
      const fallbackSuggestions = getFallbackSuggestions(task)
      setAISuggestions(fallbackSuggestions)
    } finally {
      setSuggestionsLoading(false)
    }
  }, [teamMembers])

  return {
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
    getAISuggestions
  }

  const saveCode = useCallback(
    async (content: string) => {
      if (!session?.user) return
      setCodeContent(content)
    },
    [session],
  )

  const saveWhiteboard = useCallback(
    async (content: string) => {
      if (!session?.user) return
      setWhiteboardContent(content)
    },
    [session],
  )

  return {
    messages,
    files,
    codeContent,
    whiteboardContent,
    isLoading,
    sendMessage,
    uploadFile,
    saveCode,
    saveWhiteboard,
    setCodeContent,
    setWhiteboardContent,
  }
}
