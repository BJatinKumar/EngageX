import { type NextRequest, NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/database"

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const { eventId, amount, paymentMethod } = await request.json()

    // Create payment intent (mock implementation)
    const paymentIntent = {
      id: `pi_${Math.random().toString(36).substr(2, 9)}`,
      amount: amount * 100, // Convert to cents
      currency: "usd",
      status: "succeeded",
      created: Date.now(),
    }

    // Record payment in database
    const payment = await prisma.payment.create({
      data: {
        userId: session.user.id,
        eventId,
        amount,
        currency: "USD",
        status: "COMPLETED",
        paymentMethod,
        stripePaymentIntentId: paymentIntent.id,
        metadata: { paymentIntent },
      },
    })

    // Update event registration
    await prisma.eventRegistration.upsert({
      where: {
        userId_eventId: {
          userId: session.user.id,
          eventId,
        },
      },
      update: {
        status: "CONFIRMED",
        paymentStatus: "PAID",
      },
      create: {
        userId: session.user.id,
        eventId,
        status: "CONFIRMED",
        paymentStatus: "PAID",
      },
    })

    return NextResponse.json({
      success: true,
      payment,
      paymentIntent,
    })
  } catch (error) {
    console.error("Payment processing error:", error)
    return NextResponse.json({ error: "Payment failed" }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const payments = await prisma.payment.findMany({
      where: { userId: session.user.id },
      include: {
        event: {
          select: { title: true, date: true },
        },
      },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json({ payments })
  } catch (error) {
    console.error("Payment history error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
