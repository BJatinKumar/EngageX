import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/database"

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const integrations = await prisma.integration.findMany({
      where: {
        userId: session.user.id,
        type: { in: ["GOOGLE_CALENDAR", "OUTLOOK_CALENDAR"] },
      },
    })

    return NextResponse.json({ integrations })
  } catch (error) {
    console.error("Calendar integration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { type, accessToken, refreshToken, expiresAt } = await request.json()

    const integration = await prisma.integration.upsert({
      where: {
        userId_type: {
          userId: session.user.id,
          type: type,
        },
      },
      update: {
        accessToken,
        refreshToken,
        expiresAt: new Date(expiresAt),
        isActive: true,
      },
      create: {
        userId: session.user.id,
        type,
        accessToken,
        refreshToken,
        expiresAt: new Date(expiresAt),
        isActive: true,
      },
    })

    return NextResponse.json({ integration })
  } catch (error) {
    console.error("Calendar integration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
