import {runFlow} from '@genkit-ai/next/server';
import {chat} from '@/ai/flows/chatbot-flow';
 
export async function POST(req: Request) {
  const {history} = await req.json();
 
  const stream = await runFlow(chat, {history});
 
  return stream.toTextStreamResponse();
}
