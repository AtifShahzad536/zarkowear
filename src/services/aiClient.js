import { askAiAssistant } from './cmsApi';

/**
 * Routes customer assistant messages through the authenticated server-side Gemini proxy
 * so zero API keys are ever shipped in the frontend bundle.
 */
export async function askChatbot(messages = []) {
  const lastUserMsg = [...messages].reverse().find((m) => m.from === 'user')?.body || '';
  if (!lastUserMsg) {
    return 'Ask about custom team uniforms, fabric GSM weights, no-minimum orders (1+ pc), or 24–48h free mockups.';
  }

  try {
    const res = await askAiAssistant(String(lastUserMsg));
    if (res?.data?.reply) {
      return res.data.reply;
    }
  } catch {
    // Graceful local manufacturing fallback if backend is offline
  }

  return 'There is no minimum order quantity (order 1+ piece), with free 24–48h digital mockups and free 4–7 day express duty-paid shipping. Message WhatsApp +92 303 9200750 or request a mockup via /contact.';
}

export const askAI = askChatbot;
export default askChatbot;
