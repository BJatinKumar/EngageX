import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/database"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const roomId = searchParams.get("roomId") || "general"

    const codeSession = await prisma.codeSession.findFirst({
      where: { roomId },
      orderBy: { updatedAt: "desc" },
    })

    return NextResponse.json({ codeSession })
  } catch (error) {
    console.error("Error fetching code session:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { content, language = "javascript", roomId = "general" } = await request.json()

    const codeSession = await prisma.codeSession.upsert({
      where: { roomId },
      update: {
        content,
        language,
        updatedById: session.user.id,
      },
      create: {
        roomId,
        content,
        language,
        createdById: session.user.id,
        updatedById: session.user.id,
      },
    })

    return NextResponse.json({ codeSession })
  } catch (error) {
    console.error("Error saving code session:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
