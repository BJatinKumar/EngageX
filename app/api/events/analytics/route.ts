import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const eventId = searchParams.get("eventId")
    const timeframe = searchParams.get("timeframe") || "30d"

    // Calculate date range
    const now = new Date()
    const startDate = new Date()

    switch (timeframe) {
      case "7d":
        startDate.setDate(now.getDate() - 7)
        break
      case "30d":
        startDate.setDate(now.getDate() - 30)
        break
      case "90d":
        startDate.setDate(now.getDate() - 90)
        break
      default:
        startDate.setDate(now.getDate() - 30)
    }

    // Get overall platform analytics
    const totalEvents = await prisma.event.count()
    const totalUsers = await prisma.user.count()
    const totalRegistrations = await prisma.eventRegistration.count()

    const recentEvents = await prisma.event.findMany({
      where: {
        createdAt: {
          gte: startDate,
        },
      },
      include: {
        registrations: true,
        analytics: true,
      },
    })

    // Calculate engagement metrics
    const engagementData = recentEvents.map((event) => ({
      eventId: event.id,
      title: event.title,
      registrations: event.registrations.length,
      attendance: event.registrations.filter((r) => r.status === "ATTENDED").length,
      engagement: event.analytics.reduce((sum, a) => sum + a.engagement, 0) / Math.max(event.analytics.length, 1),
      satisfaction: event.analytics.reduce((sum, a) => sum + a.satisfaction, 0) / Math.max(event.analytics.length, 1),
    }))

    // Category distribution
    const categoryStats = await prisma.event.groupBy({
      by: ["category"],
      _count: {
        id: true,
      },
      where: {
        createdAt: {
          gte: startDate,
        },
      },
    })

    // Registration trends over time
    const registrationTrends = await prisma.eventRegistration.groupBy({
      by: ["registeredAt"],
      _count: {
        id: true,
      },
      where: {
        registeredAt: {
          gte: startDate,
        },
      },
      orderBy: {
        registeredAt: "asc",
      },
    })

    const analytics = {
      overview: {
        totalEvents,
        totalUsers,
        totalRegistrations,
        averageAttendance:
          (engagementData.reduce((sum, e) => sum + e.attendance / Math.max(e.registrations, 1), 0) /
            Math.max(engagementData.length, 1)) *
          100,
        averageEngagement:
          engagementData.reduce((sum, e) => sum + e.engagement, 0) / Math.max(engagementData.length, 1),
        averageSatisfaction:
          engagementData.reduce((sum, e) => sum + e.satisfaction, 0) / Math.max(engagementData.length, 1),
      },
      events: engagementData,
      categories: categoryStats.map((cat) => ({
        category: cat.category,
        count: cat._count.id,
      })),
      trends: registrationTrends.map((trend) => ({
        date: trend.registeredAt,
        registrations: trend._count.id,
      })),
      timeframe,
    }

    // If specific event analytics requested
    if (eventId) {
      const eventAnalytics = await prisma.eventAnalytics.findMany({
        where: {
          eventId,
          date: {
            gte: startDate,
          },
        },
        orderBy: { date: "asc" },
      })

      const eventDetails = await prisma.event.findUnique({
        where: { id: eventId },
        include: {
          registrations: {
            include: {
              user: {
                select: {
                  id: true,
                  name: true,
                  skills: true,
                },
              },
            },
          },
        },
      })

      return NextResponse.json({
        ...analytics,
        eventSpecific: {
          event: eventDetails,
          analytics: eventAnalytics,
          skillsDistribution: eventDetails?.registrations.reduce((acc: any, reg) => {
            reg.user.skills.forEach((skill) => {
              acc[skill] = (acc[skill] || 0) + 1
            })
            return acc
          }, {}),
        },
      })
    }

    return NextResponse.json(analytics)
  } catch (error) {
    console.error("[v0] Analytics fetch error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { eventId, attendees, engagement, satisfaction, completionRate } = await request.json()

    // Verify user has permission to update analytics (event creator or admin)
    const event = await prisma.event.findUnique({
      where: { id: eventId },
      select: { creatorId: true },
    })

    if (!event || event.creatorId !== session.user.id) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 })
    }

    const analytics = await prisma.eventAnalytics.create({
      data: {
        eventId,
        attendees: attendees || 0,
        engagement: engagement || 0,
        satisfaction: satisfaction || 0,
        completionRate: completionRate || 0,
      },
    })

    return NextResponse.json(analytics, { status: 201 })
  } catch (error) {
    console.error("[v0] Analytics creation error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
