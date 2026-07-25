// Stores pending conversations for each user
// Key = userId
// Value = pending action + missing questions

const conversationStore = new Map();

/**
 * Save pending conversation
 */
export const savePendingConversation = (userId, data) => {
  conversationStore.set(userId, {
    ...data,
    updatedAt: Date.now(),
  });
};

/**
 * Get pending conversation
 */
export const getPendingConversation = (userId) => {
  return conversationStore.get(userId) || null;
};

/**
 * Update pending conversation
 */
export const updatePendingConversation = (userId, data) => {
  if (!conversationStore.has(userId)) return;

  const oldConversation = conversationStore.get(userId);

  conversationStore.set(userId, {
    ...oldConversation,
    ...data,
    updatedAt: Date.now(),
  });
};

/**
 * Delete pending conversation
 */
export const clearPendingConversation = (userId) => {
  conversationStore.delete(userId);
};

/**
 * Check if user has a pending conversation
 */
export const hasPendingConversation = (userId) => {
  return conversationStore.has(userId);
};

/**
 * Remove expired conversations
 * (10 minutes)
 */
export const cleanupExpiredConversations = () => {
  const TEN_MINUTES = 10 * 60 * 1000;
  const now = Date.now();

  for (const [userId, conversation] of conversationStore.entries()) {
    if (now - conversation.updatedAt > TEN_MINUTES) {
      conversationStore.delete(userId);
    }
  }
};

/**
 * Run cleanup every minute
 */
setInterval(cleanupExpiredConversations, 60 * 1000);