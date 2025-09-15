import type { Server as NetServer } from "http"
import type { NextApiRequest } from "next"
import { Server as ServerIO } from "socket.io"
import type { NextApiResponseServerIO } from "@/types/socket"

export const config = {
  api: {
    bodyParser: false,
  },
}

const ioHandler = (req: NextApiRequest, res: NextApiResponseServerIO) => {
  if (!res.socket.server.io) {
    const path = "/api/socket/io"
    const httpServer: NetServer = res.socket.server as any
    const io = new ServerIO(httpServer, {
      path: path,
      addTrailingSlash: false,
      cors: {
        origin: "*",
        methods: ["GET", "POST"],
      },
    })

    // Handle real-time collaboration
    io.on("connection", (socket) => {
      console.log("[v0] Socket connected:", socket.id)

      // Join collaboration rooms
      socket.on("join-room", (roomId: string) => {
        socket.join(roomId)
        socket.to(roomId).emit("user-joined", socket.id)
      })

      // Handle chat messages
      socket.on("chat-message", (data) => {
        socket.to(data.roomId).emit("chat-message", data)
      })

      // Handle whiteboard updates
      socket.on("whiteboard-update", (data) => {
        socket.to(data.roomId).emit("whiteboard-update", data)
      })

      // Handle code editor updates
      socket.on("code-update", (data) => {
        socket.to(data.roomId).emit("code-update", data)
      })

      socket.on("disconnect", () => {
        console.log("[v0] Socket disconnected:", socket.id)
      })
    })

    res.socket.server.io = io
  }
  res.end()
}

export default ioHandler
