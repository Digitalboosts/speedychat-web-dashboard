// Helpers for the chat history API. The API names the reply `answere`; the UI uses `answer`.
// Convert only here so the rest of the app never deals with the API spelling.

const HEADING_MAX_LENGTH = 60;

export const SYSTEM_QUESTION = 'system';

// Chats saved by older versions of this app used `answer`, so accept both when reading.
export const fromApiMessage = ({ answere, ...message }) => ({
  ...message,
  answer: answere ?? message.answer ?? '',
});

export const toApiMessage = ({ answer, ...message }) => ({ ...message, answere: answer ?? '' });

// `msg` is an array on success. A string is an error text sent with a 201 status.
export function parseHistory(body) {
  if (!Array.isArray(body?.msg)) {
    throw new Error(typeof body?.msg === 'string' ? body.msg : 'Could not load chat history');
  }
  return body.msg.map((history) => ({
    ...history,
    chat_data: (history.chat_data ?? []).map((chat) => ({
      ...chat,
      chat_response: (chat.chat_response ?? []).map(fromApiMessage),
    })),
  }));
}

export function toHeading(question = '') {
  const text = question.replace(/\s+/g, ' ').trim();
  return text.length > HEADING_MAX_LENGTH
    ? `${text.slice(0, HEADING_MAX_LENGTH - 3).trim()}...`
    : text;
}

// Get lists chats newest first, while Save and Delete count from the oldest.
export const toStoredIndex = (chatData, position) => chatData.length - 1 - position;

// Old chats can have no context_id, so their list position is the fallback.
export const getChatRouteId = (chat, position) => chat.context_id || String(position);

export function findPositionByRouteId(chatData, routeId) {
  if (!routeId) return -1;
  const position = chatData.findIndex((chat) => chat.context_id === routeId);
  if (position !== -1) return position;
  return /^\d+$/.test(routeId) && Number(routeId) < chatData.length ? Number(routeId) : -1;
}

export const isSameChat = (a, b) =>
  a.context_id || b.context_id
    ? a.context_id === b.context_id
    : a.created_at === b.created_at && a.chat_heading === b.chat_heading;

/**
 * State of one open conversation.
 * - chat: identity of the stored chat, null until the first save is confirmed
 * - unsaved: complete exchanges that are not stored yet
 * - unconfirmed: a new chat that was posted but not yet seen in the history
 */
export const createConversation = (chat = null) => ({ chat, unsaved: [], unconfirmed: null });

export const findConversationPosition = (chatData, conversation) =>
  conversation.chat ? chatData.findIndex((chat) => isSameChat(chat, conversation.chat)) : -1;

// Save can return 201 without storing anything, so a new chat only counts as saved once a chat
// with its heading, and an ID that did not exist before, is first in the list.
export function confirmNewChat(chatData, conversation) {
  const { heading, knownIds, count } = conversation.unconfirmed;
  conversation.unconfirmed = null;

  const [newest] = chatData;
  if (
    !newest?.context_id ||
    newest.chat_heading !== heading ||
    knownIds.includes(newest.context_id)
  ) {
    return false;
  }
  conversation.chat = newest;
  conversation.unsaved = conversation.unsaved.slice(count);
  return true;
}
