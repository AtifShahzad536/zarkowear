import { askAiAssistant } from './cmsApi';

/**
 * Routes customer assistant messages through the authenticated server-side Gemini proxy
 * so zero API keys are ever shipped in the frontend bundle.
 */
export async function askChatbot(messages = []) {
  const lastUserMsg = [...messages].reverse().find((m) => m.from === 'user')?.body || '';
  if (!lastUserMsg) {
    return 'Ask about custom team uniforms, fabric GSM weights, 10-unit minimums, or 12-hour digital mockups.';
  }

  try {
    const res = await askAiAssistant(String(lastUserMsg));
    if (res?.data?.reply) {
      return res.data.reply;
    }
  } catch {
    // Graceful local manufacturing fallback if backend is offline
  }

  return 'Minimum orders start at 10 units with complimentary 12-hour digital mockups and DDP air shipping to your door. Message WhatsApp +92 303 9200750 or request a mockup via /contact.';
}

export const askAI = askChatbot;
export default askChatbot;
