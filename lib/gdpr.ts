import { prisma } from "./database"

export class PrivacyService {
  static async logDataProcessing(
    userId: string | null,
    action: string,
    dataType: string,
    purpose: string,
    legalBasis: string,
  ) {
    await prisma.dataProcessingLog.create({
      data: {
        userId,
        action: action as any,
        dataType,
        purpose,
        legalBasis,
        retention: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000), // 1 year
        encrypted: true,
      },
    })
  }

  static async exportUserData(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        eventRegistrations: {
          include: { event: true },
        },
        chatMessages: true,
        fileShares: true,
        achievements: {
          include: { achievement: true },
        },
        badges: {
          include: { badge: true },
        },
        analyticsData: true,
        auditLogs: true,
        integrations: true,
        payments: true,
      },
    })

    await this.logDataProcessing(userId, "EXPORT", "USER_DATA", "Data portability request", "GDPR Article 20")

    return user
  }

  static async anonymizeUserData(userId: string) {
    const anonymizedEmail = `deleted-${Date.now()}@example.com`

    await prisma.user.update({
      where: { id: userId },
      data: {
        email: anonymizedEmail,
        name: "Deleted User",
        username: null,
        avatar: null,
        bio: null,
        skills: [],
        interests: [],
        location: null,
        timezone: null,
        isActive: false,
        privacySettings: {},
        dataProcessingConsent: false,
        marketingConsent: false,
      },
    })

    await this.logDataProcessing(userId, "ANONYMIZE", "USER_DATA", "Right to be forgotten", "GDPR Article 17")
  }

  static async updateConsent(userId: string, consentType: string, granted: boolean) {
    const updateData: any = {
      consentDate: new Date(),
    }

    if (consentType === "data_processing") {
      updateData.dataProcessingConsent = granted
    } else if (consentType === "marketing") {
      updateData.marketingConsent = granted
    }

    await prisma.user.update({
      where: { id: userId },
      data: updateData,
    })

    await this.logDataProcessing(
      userId,
      "UPDATE",
      "CONSENT",
      `${consentType} consent ${granted ? "granted" : "withdrawn"}`,
      "GDPR Article 7",
    )
  }
}
