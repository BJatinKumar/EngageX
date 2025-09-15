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
          type: "GITHUB",
        },
      },
    })

    if (!integration) {
      return NextResponse.json({ connected: false })
    }

    // Fetch user's GitHub repositories
    const response = await fetch("https://api.github.com/user/repos", {
      headers: {
        Authorization: `token ${integration.accessToken}`,
        Accept: "application/vnd.github.v3+json",
      },
    })

    const repos = await response.json()

    return NextResponse.json({
      connected: true,
      repos: repos.slice(0, 10), // Limit to 10 repos
      integration,
    })
  } catch (error) {
    console.error("GitHub integration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { accessToken, username } = await request.json()

    const integration = await prisma.integration.upsert({
      where: {
        userId_type: {
          userId: session.user.id,
          type: "GITHUB",
        },
      },
      update: {
        accessToken,
        metadata: { username },
        isActive: true,
      },
      create: {
        userId: session.user.id,
        type: "GITHUB",
        accessToken,
        metadata: { username },
        isActive: true,
      },
    })

    return NextResponse.json({ integration })
  } catch (error) {
    console.error("GitHub integration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
