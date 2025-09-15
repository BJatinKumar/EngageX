import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { PrivacyService } from "@/lib/gdpr"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { confirmDeletion } = await request.json()

    if (!confirmDeletion) {
      return NextResponse.json({ error: "Deletion not confirmed" }, { status: 400 })
    }

    await PrivacyService.anonymizeUserData(session.user.id)

    return NextResponse.json({
      message: "Account successfully anonymized",
      deletionDate: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Account deletion error:", error)
    return NextResponse.json({ error: "Deletion failed" }, { status: 500 })
  }
}
