import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/database"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

type ExtendedUser = {
  id: string
  name?: string | null
  email?: string | null
  image?: string | null
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    // We know our auth callbacks add the id
    const user = session.user as ExtendedUser
    if (!user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const roomId = searchParams.get("roomId") || "general"

    const messages = await prisma.message.findMany({
      where: { roomId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
      orderBy: { createdAt: "asc" },
      take: 100,
    })

    return NextResponse.json({ messages })
  } catch (error) {
    console.error("Error fetching messages:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session || !session.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }
    // We know our auth callbacks add the id
    const user = session.user as ExtendedUser
    if (!user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { message, roomId = "general" } = await request.json()

    if (!message?.trim()) {
      return NextResponse.json({ error: "Message content required" }, { status: 400 })
    }

    const newMessage = await prisma.message.create({
      data: {
        content: message.trim(),
        roomId,
        userId: user.id,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            image: true,
          },
        },
      },
    })

    // Emit to Socket.IO for real-time updates
    // Note: In a real implementation, you'd have Socket.IO server running
    // and emit the message to all connected clients in the room

    return NextResponse.json({ message: newMessage })
  } catch (error) {
    console.error("Error creating message:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
