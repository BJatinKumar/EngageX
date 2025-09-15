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

    const userData = await PrivacyService.exportUserData(session.user.id)

    return NextResponse.json({
      message: "Data export completed",
      data: userData,
      exportDate: new Date().toISOString(),
      format: "JSON",
    })
  } catch (error) {
    console.error("Data export error:", error)
    return NextResponse.json({ error: "Export failed" }, { status: 500 })
  }
}
