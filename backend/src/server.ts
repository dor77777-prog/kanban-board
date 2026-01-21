import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import app from './app';
import { verifyAccessToken } from './utils/jwt';

const PORT = process.env.PORT || 5000;

// Create HTTP server
const httpServer = createServer(app);

// Setup Socket.io for real-time notifications
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:5173',
    credentials: true,
  },
});

// Socket.io authentication middleware
io.use((socket, next) => {
  const token = socket.handshake.auth.token;

  if (!token) {
    return next(new Error('אימות נכשל'));
  }

  const payload = verifyAccessToken(token);

  if (!payload) {
    return next(new Error('טוקן לא תקף'));
  }

  socket.data.user = payload;
  next();
});

// Socket.io connection handler
io.on('connection', (socket) => {
  const userId = socket.data.user.userId;
  const departmentId = socket.data.user.departmentId;

  console.log(`✅ User ${userId} connected to Socket.io`);

  // Join user-specific room
  socket.join(`user:${userId}`);

  // Join department room if applicable
  if (departmentId) {
    socket.join(`department:${departmentId}`);
  }

  // Join organization room
  socket.join(`organization:${socket.data.user.organizationId}`);

  socket.on('disconnect', () => {
    console.log(`❌ User ${userId} disconnected`);
  });
});

// Make io available globally for emitting events from controllers
export { io };

// Start server
httpServer.listen(PORT, () => {
  console.log(`
🚀 Server is running!
📡 Port: ${PORT}
🌍 Environment: ${process.env.NODE_ENV || 'development'}
🔗 API: http://localhost:${PORT}/api
🔌 Socket.io: http://localhost:${PORT}
  `);
});
