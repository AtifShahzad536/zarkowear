import { askAiAssistant } from './cmsApi';

/**
 * Routes customer assistant messages through the authenticated server-side Gemini proxy
 * so zero API keys are ever shipped in the frontend bundle.
 */
export async function askChatbot(messages = []) {
  const lastUserMsg = [...messages].reverse().find((m) => m.from === 'user')?.body || '';
  if (!lastUserMsg) {
    return 'Ask about custom team uniforms, fabric GSM weights, MOQ 10 orders (10 sets), or free mockup within 12 hours.';
  }

  try {
    const res = await askAiAssistant(String(lastUserMsg));
    if (res?.data?.reply) {
      return res.data.reply;
    }
  } catch {
    // Graceful local manufacturing fallback if backend is offline
  }

  return 'There is minimum order 10 sets or pieces (order 10 sets), with Free mockup within 12 hours and free 4–7 day express duty-paid shipping. Message WhatsApp +92 303 9200750 or request a mockup via /contact.';
}

export const askAI = askChatbot;
export default askChatbot;
