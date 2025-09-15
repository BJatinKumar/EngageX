import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import prisma from "@/lib/database"

interface MatchingCriteria {
  skills: string[]
  interests: string[]
  location?: string
  timezone?: string
}

function calculateMatchScore(user1: MatchingCriteria, user2: MatchingCriteria): number {
  let score = 0
  let totalFactors = 0

  // Skills matching (40% weight)
  if (user1.skills.length > 0 && user2.skills.length > 0) {
    const commonSkills = user1.skills.filter((skill) => user2.skills.includes(skill))
    const skillScore = (commonSkills.length / Math.max(user1.skills.length, user2.skills.length)) * 40
    score += skillScore
    totalFactors += 40
  }

  // Interests matching (30% weight)
  if (user1.interests.length > 0 && user2.interests.length > 0) {
    const commonInterests = user1.interests.filter((interest) => user2.interests.includes(interest))
    const interestScore = (commonInterests.length / Math.max(user1.interests.length, user2.interests.length)) * 30
    score += interestScore
    totalFactors += 30
  }

  // Timezone compatibility (20% weight)
  if (user1.timezone && user2.timezone) {
    // Simple timezone compatibility check
    const timezoneScore = user1.timezone === user2.timezone ? 20 : 10
    score += timezoneScore
    totalFactors += 20
  }

  // Location proximity (10% weight)
  if (user1.location && user2.location) {
    const locationScore = user1.location === user2.location ? 10 : 5
    score += locationScore
    totalFactors += 10
  }

  return totalFactors > 0 ? (score / totalFactors) * 100 : 0
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { eventId, maxSuggestions = 5 } = await request.json()

    // Get current user
    const currentUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        skills: true,
        interests: true,
        location: true,
        timezone: true,
      },
    })

    if (!currentUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    // Get potential teammates (users registered for the same event or similar events)
    const potentialTeammates = await prisma.user.findMany({
      where: {
        id: { not: session.user.id },
        // Add more sophisticated filtering based on event participation
      },
      select: {
        id: true,
        name: true,
        avatar: true,
        skills: true,
        interests: true,
        location: true,
        timezone: true,
        points: true,
        level: true,
      },
      take: 20, // Get more users to calculate matches from
    })

    // Calculate match scores
    const matches = potentialTeammates
      .map((user) => ({
        ...user,
        matchScore: calculateMatchScore(currentUser, user),
        commonSkills: currentUser.skills.filter((skill) => user.skills.includes(skill)),
        commonInterests: currentUser.interests.filter((interest) => user.interests.includes(interest)),
      }))
      .filter((match) => match.matchScore > 30) // Only show matches above 30%
      .sort((a, b) => b.matchScore - a.matchScore)
      .slice(0, maxSuggestions)

    // Generate AI insights and recommendations
    const insights = {
      totalCandidates: potentialTeammates.length,
      averageMatchScore: matches.reduce((sum, match) => sum + match.matchScore, 0) / matches.length || 0,
      topSkillMatches: [...new Set(matches.flatMap((m) => m.commonSkills))].slice(0, 5),
      recommendations: matches.map((match) => ({
        userId: match.id,
        reason:
          match.matchScore > 80
            ? "Excellent skill and interest alignment"
            : match.matchScore > 60
              ? "Good collaboration potential"
              : "Complementary skills for learning",
      })),
    }

    return NextResponse.json({
      matches,
      insights,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("[v0] AI matching error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
