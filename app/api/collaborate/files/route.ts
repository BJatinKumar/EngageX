import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get("file") as File
    const roomId = formData.get("roomId") as string

    if (!file || !roomId) {
      return NextResponse.json({ error: "File and room ID required" }, { status: 400 })
    }

    // In a real implementation, you would upload to a file storage service
    // For now, we'll just store the metadata
    const fileShare = await prisma.fileShare.create({
      data: {
        filename: `${Date.now()}-${file.name}`,
        originalName: file.name,
        fileUrl: `/uploads/${Date.now()}-${file.name}`, // Mock URL
        fileSize: file.size,
        mimeType: file.type,
        userId: session.user.id,
        roomId,
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
      },
    })

    return NextResponse.json(fileShare)
  } catch (error) {
    console.error("[v0] File upload error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const roomId = searchParams.get("roomId")

    if (!roomId) {
      return NextResponse.json({ error: "Room ID required" }, { status: 400 })
    }

    const files = await prisma.fileShare.findMany({
      where: { roomId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json(files)
  } catch (error) {
    console.error("[v0] File fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
