import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get("search") || ""
    const category = searchParams.get("category") || ""
    const type = searchParams.get("type") || ""
    const status = searchParams.get("status") || "UPCOMING"
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "12")
    const trending = searchParams.get("trending") === "true"

    const skip = (page - 1) * limit

    // Build where clause
    const where: any = {
      status: status as any,
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: "insensitive" } },
        { description: { contains: search, mode: "insensitive" } },
        { tags: { hasSome: [search] } },
      ]
    }

    if (category && category !== "All") {
      where.category = category
    }

    if (type && type !== "All") {
      where.type = type as any
    }

    // Get events with creator info and registration count
    const events = await prisma.event.findMany({
      where,
      include: {
        creator: {
          select: {
            id: true,
            name: true,
            avatar: true,
          },
        },
        registrations: {
          select: {
            id: true,
            status: true,
          },
        },
        _count: {
          select: {
            registrations: true,
          },
        },
      },
      orderBy: trending ? [{ registrations: { _count: "desc" } }, { createdAt: "desc" }] : [{ createdAt: "desc" }],
      skip,
      take: limit,
    })

    // Get total count for pagination
    const totalCount = await prisma.event.count({ where })

    // Transform events to include computed fields
    const transformedEvents = events.map((event) => ({
      ...event,
      currentParticipants: event.registrations.filter((r) => r.status === "CONFIRMED").length,
      spotsLeft: event.maxParticipants ? event.maxParticipants - event.currentParticipants : null,
      trending: event.registrations.length > 10, // Simple trending logic
    }))

    return NextResponse.json({
      events: transformedEvents,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
        hasNext: page * limit < totalCount,
        hasPrev: page > 1,
      },
    })
  } catch (error) {
    console.error("[v0] Events fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const {
      title,
      description,
      shortDescription,
      category,
      tags,
      type,
      startDate,
      endDate,
      duration,
      timezone,
      location,
      virtualLink,
      maxParticipants,
      price,
      currency,
      rounds,
    } = await request.json()

    const event = await prisma.event.create({
      data: {
        title,
        description,
        shortDescription,
        category,
        tags,
        type,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        duration,
        timezone,
        location,
        virtualLink,
        maxParticipants,
        price: price || 0,
        currency: currency || "USD",
        rounds: rounds || 1,
        creatorId: session.user.id,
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

    return NextResponse.json(event, { status: 201 })
  } catch (error) {
    console.error("[v0] Event creation error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
