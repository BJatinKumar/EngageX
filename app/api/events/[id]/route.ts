import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/database"

export async function GET(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const event = await prisma.event.findUnique({
      where: { id: params.id },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            avatar: true,
            skills: true,
          },
        },
        registrations: {
          include: {
            user: {
              select: {
                id: true,
                name: true,
                avatar: true,
                skills: true,
              },
            },
          },
        },
        analytics: {
          orderBy: { date: "desc" },
          take: 30,
        },
      },
    })

    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    // Calculate additional metrics
    const confirmedParticipants = event.registrations.filter((r) => r.status === "CONFIRMED")
    const attendedParticipants = event.registrations.filter((r) => r.status === "ATTENDED")

    const eventWithMetrics = {
      ...event,
      currentParticipants: confirmedParticipants.length,
      attendedCount: attendedParticipants.length,
      spotsLeft: event.maxParticipants ? event.maxParticipants - confirmedParticipants.length : null,
      attendanceRate:
        confirmedParticipants.length > 0 ? (attendedParticipants.length / confirmedParticipants.length) * 100 : 0,
    }

    return NextResponse.json(eventWithMetrics)
  } catch (error) {
    console.error("[v0] Event fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if user is the creator
    const existingEvent = await prisma.event.findUnique({
      where: { id: params.id },
      select: { creatorId: true },
    })

    if (!existingEvent || existingEvent.creatorId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const updateData = await request.json()

    const event = await prisma.event.update({
      where: { id: params.id },
      data: {
        ...updateData,
        startDate: updateData.startDate ? new Date(updateData.startDate) : undefined,
        endDate: updateData.endDate ? new Date(updateData.endDate) : undefined,
      },
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
      },
    })

    return NextResponse.json(event)
  } catch (error) {
    console.error("[v0] Event update error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if user is the creator
    const existingEvent = await prisma.event.findUnique({
      where: { id: params.id },
      select: { creatorId: true },
    })

    if (!existingEvent || existingEvent.creatorId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    await prisma.event.delete({
      where: { id: params.id },
    })

    return NextResponse.json({ message: "Event deleted successfully" })
  } catch (error) {
    console.error("[v0] Event deletion error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
