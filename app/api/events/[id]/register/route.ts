import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/database"

export async function POST(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Check if event exists and has capacity
    const event = await prisma.event.findUnique({
      where: { id: params.id },
      include: {
        registrations: {
          where: { status: "CONFIRMED" },
        },
      },
    })

    if (!event) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 })
    }

    if (event.maxParticipants && event.registrations.length >= event.maxParticipants) {
      return NextResponse.json({ error: "Event is full" }, { status: 400 })
    }

    // Check if user is already registered
    const existingRegistration = await prisma.eventRegistration.findUnique({
      where: {
        userId_eventId: {
          userId: session.user.id,
          eventId: params.id,
        },
      },
    })

    if (existingRegistration) {
      return NextResponse.json({ error: "Already registered" }, { status: 400 })
    }

    // Create registration
    const registration = await prisma.eventRegistration.create({
      data: {
        userId: session.user.id,
        eventId: params.id,
        status: "REGISTERED",
      },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
        event: {
          select: {
            id: true,
            title: true,
            startDate: true,
          },
        },
      },
    })

    // Update event participant count
    await prisma.event.update({
      where: { id: params.id },
      data: {
        currentParticipants: {
          increment: 1,
        },
      },
    })

    return NextResponse.json(registration, { status: 201 })
  } catch (error) {
    console.error("[v0] Event registration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Find and delete registration
    const registration = await prisma.eventRegistration.findUnique({
      where: {
        userId_eventId: {
          userId: session.user.id,
          eventId: params.id,
        },
      },
    })

    if (!registration) {
      return NextResponse.json({ error: "Registration not found" }, { status: 404 })
    }

    await prisma.eventRegistration.delete({
      where: {
        userId_eventId: {
          userId: session.user.id,
          eventId: params.id,
        },
      },
    })

    // Update event participant count
    await prisma.event.update({
      where: { id: params.id },
      data: {
        currentParticipants: {
          decrement: 1,
        },
      },
    })

    return NextResponse.json({ message: "Registration cancelled successfully" })
  } catch (error) {
    console.error("[v0] Event unregistration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
