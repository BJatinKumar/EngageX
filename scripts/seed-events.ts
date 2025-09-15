import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function seedEvents() {
  console.log("[v0] Starting event seeding...")

  // Create sample users first
  const users = await Promise.all([
    prisma.user.upsert({
      where: { email: "creator1@example.com" },
      update: {},
      create: {
        email: "creator1@example.com",
        name: "Alex Chen",
        username: "alexchen",
        skills: ["React", "Node.js", "TypeScript"],
        interests: ["AI", "Web Development", "Startups"],
        location: "San Francisco, CA",
        timezone: "America/Los_Angeles",
        points: 1250,
        level: 5,
      },
    }),
    prisma.user.upsert({
      where: { email: "creator2@example.com" },
      update: {},
      create: {
        email: "creator2@example.com",
        name: "Sarah Kim",
        username: "sarahkim",
        skills: ["Python", "Machine Learning", "Data Science"],
        interests: ["AI", "Research", "Innovation"],
        location: "New York, NY",
        timezone: "America/New_York",
        points: 2100,
        level: 7,
      },
    }),
  ])

  // Create sample events
  const events = [
    {
      title: "AI Startup Hackathon 2025",
      description:
        "Build the next generation of AI-powered solutions that will change the world. Join innovators from around the globe in this 48-hour intensive hackathon.",
      shortDescription: "Build AI-powered solutions in 48 hours",
      category: "Hackathon",
      tags: ["AI", "Machine Learning", "Startup", "Innovation"],
      type: "VIRTUAL",
      startDate: new Date("2025-02-15T10:00:00Z"),
      endDate: new Date("2025-02-17T10:00:00Z"),
      duration: 2880, // 48 hours
      timezone: "UTC",
      virtualLink: "https://meet.engagex.com/ai-hackathon-2025",
      maxParticipants: 500,
      price: 0,
      currency: "USD",
      rounds: 3,
      creatorId: users[0].id,
    },
    {
      title: "UX Design Workshop: Advanced Prototyping",
      description:
        "Master advanced design thinking techniques and create compelling user experiences using industry-standard tools and methodologies.",
      shortDescription: "Advanced UX design and prototyping workshop",
      category: "Workshop",
      tags: ["UX", "Design Thinking", "Prototyping", "Figma"],
      type: "HYBRID",
      startDate: new Date("2025-02-20T14:00:00Z"),
      endDate: new Date("2025-02-20T20:00:00Z"),
      duration: 360, // 6 hours
      timezone: "UTC",
      location: "Design Hub, San Francisco",
      virtualLink: "https://meet.engagex.com/ux-workshop",
      maxParticipants: 100,
      price: 99,
      currency: "USD",
      rounds: 1,
      creatorId: users[1].id,
    },
    {
      title: "Mobile App Innovation Lab",
      description:
        "Create revolutionary mobile experiences using cutting-edge technologies like React Native, Flutter, and native development.",
      shortDescription: "Build innovative mobile apps with modern tech",
      category: "Lab",
      tags: ["Mobile", "React Native", "Flutter", "iOS", "Android"],
      type: "IN_PERSON",
      startDate: new Date("2025-02-25T09:00:00Z"),
      endDate: new Date("2025-02-27T18:00:00Z"),
      duration: 4320, // 3 days
      timezone: "UTC",
      location: "Tech Campus, Austin, TX",
      maxParticipants: 150,
      price: 299,
      currency: "USD",
      rounds: 1,
      creatorId: users[0].id,
    },
    {
      title: "Blockchain & Web3 Conference",
      description:
        "Explore the future of decentralized technologies, smart contracts, and the evolving Web3 ecosystem with industry leaders.",
      shortDescription: "Explore blockchain and Web3 technologies",
      category: "Conference",
      tags: ["Blockchain", "Web3", "Smart Contracts", "DeFi"],
      type: "VIRTUAL",
      startDate: new Date("2025-03-01T16:00:00Z"),
      endDate: new Date("2025-03-01T22:00:00Z"),
      duration: 360, // 6 hours
      timezone: "UTC",
      virtualLink: "https://meet.engagex.com/blockchain-conf",
      maxParticipants: 1000,
      price: 49,
      currency: "USD",
      rounds: 1,
      creatorId: users[1].id,
    },
    {
      title: "DevOps Automation Bootcamp",
      description: "Learn modern DevOps practices, CI/CD pipelines, containerization, and cloud deployment strategies.",
      shortDescription: "Master DevOps automation and deployment",
      category: "DevOps",
      tags: ["DevOps", "Docker", "Kubernetes", "CI/CD", "AWS"],
      type: "HYBRID",
      startDate: new Date("2025-03-05T13:00:00Z"),
      endDate: new Date("2025-03-07T17:00:00Z"),
      duration: 1440, // 2 days
      timezone: "UTC",
      location: "Cloud Center, Seattle, WA",
      virtualLink: "https://meet.engagex.com/devops-bootcamp",
      maxParticipants: 200,
      price: 199,
      currency: "USD",
      rounds: 1,
      creatorId: users[0].id,
    },
  ]

  for (const eventData of events) {
    await prisma.event.create({
      data: eventData,
    })
    console.log(`[v0] Created event: ${eventData.title}`)
  }

  // Create some sample registrations
  const createdEvents = await prisma.event.findMany()

  for (const event of createdEvents) {
    // Create 10-50 random registrations per event
    const registrationCount = Math.floor(Math.random() * 40) + 10

    for (let i = 0; i < registrationCount; i++) {
      try {
        await prisma.eventRegistration.create({
          data: {
            userId: users[i % users.length].id,
            eventId: event.id,
            status: Math.random() > 0.2 ? "CONFIRMED" : "REGISTERED",
          },
        })
      } catch (error) {
        // Skip if registration already exists
        continue
      }
    }

    // Update participant count
    const confirmedCount = await prisma.eventRegistration.count({
      where: {
        eventId: event.id,
        status: "CONFIRMED",
      },
    })

    await prisma.event.update({
      where: { id: event.id },
      data: { currentParticipants: confirmedCount },
    })

    console.log(`[v0] Added ${confirmedCount} registrations to ${event.title}`)
  }

  console.log("[v0] Event seeding completed!")
}

seedEvents()
  .catch((e) => {
    console.error("[v0] Seeding error:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
