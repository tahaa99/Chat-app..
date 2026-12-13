import crypto from "crypto";

// In-memory fallback used only when MongoDB is not connected.
// Data is ephemeral and resets when the server restarts.
const users = new Map();
const messages = [];

const sanitizeUser = (user) => {
  if (!user) return null;
  const { password: _password, ...safeUser } = user;
  return safeUser;
};

const generateId = () => crypto.randomBytes(12).toString("hex");

export const memoryStore = {
  findUserByEmail(email) {
    for (const user of users.values()) {
      if (user.email === email) return user;
    }
    return null;
  },

  findUserById(id, { includePassword = false } = {}) {
    const user = users.get(String(id)) || null;
    return includePassword ? user : sanitizeUser(user);
  },

  createUser({ fullName, email, password, profilePic = "" }) {
    const now = new Date().toISOString();
    const user = {
      _id: generateId(),
      fullName,
      email,
      password,
      profilePic,
      createdAt: now,
      updatedAt: now,
    };
    users.set(user._id, user);
    return user;
  },

  updateUserProfile(id, profilePic) {
    const user = users.get(String(id));
    if (!user) return null;
    user.profilePic = profilePic;
    user.updatedAt = new Date().toISOString();
    return sanitizeUser(user);
  },

  getOtherUsers(excludeUserId) {
    const targetId = String(excludeUserId);
    const result = [];
    for (const user of users.values()) {
      if (user._id !== targetId) {
        result.push(sanitizeUser(user));
      }
    }
    return result;
  },

  getConversationMessages(userIdA, userIdB) {
    const a = String(userIdA);
    const b = String(userIdB);
    return messages.filter(
      (msg) =>
        (msg.senderId === a && msg.receiverId === b) ||
        (msg.senderId === b && msg.receiverId === a)
    );
  },

  createMessage({ senderId, receiverId, text, image }) {
    const now = new Date().toISOString();
    const message = {
      _id: generateId(),
      senderId: String(senderId),
      receiverId: String(receiverId),
      text,
      image,
      createdAt: now,
      updatedAt: now,
    };
    messages.push(message);
    return message;
  },
};
