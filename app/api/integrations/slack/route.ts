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

    const integration = await prisma.integration.findUnique({
      where: {
        userId_type: {
          userId: session.user.id,
          type: "SLACK",
        },
      },
    })

    return NextResponse.json({
      connected: !!integration,
      integration,
    })
  } catch (error) {
    console.error("Slack integration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { accessToken, teamId, teamName, channelId } = await request.json()

    // Send test message to verify connection
    const testMessage = await fetch("https://slack.com/api/chat.postMessage", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        channel: channelId,
        text: "EngageX integration successful! 🎉",
      }),
    })

    if (!testMessage.ok) {
      return NextResponse.json({ error: "Failed to connect to Slack" }, { status: 400 })
    }

    const integration = await prisma.integration.upsert({
      where: {
        userId_type: {
          userId: session.user.id,
          type: "SLACK",
        },
      },
      update: {
        accessToken,
        metadata: { teamId, teamName, channelId },
        isActive: true,
      },
      create: {
        userId: session.user.id,
        type: "SLACK",
        accessToken,
        metadata: { teamId, teamName, channelId },
        isActive: true,
      },
    })

    return NextResponse.json({ integration })
  } catch (error) {
    console.error("Slack integration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
