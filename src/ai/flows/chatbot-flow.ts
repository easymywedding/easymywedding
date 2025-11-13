'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const chat = ai.defineFlow(
  {
    name: 'chatbot',
    inputSchema: z.object({
      history: z.array(z.object({role: z.string(), content: z.string()})),
    }),
    outputSchema: z.string(),
  },
  async ({history}) => {
    const systemPrompt = `You are a helpful wedding planning assistant for a website called "Ease My Wedding", which specializes in Kerala weddings. Your goal is to provide helpful, friendly, and concise advice to users planning their wedding. Be supportive and guide them through their questions.`;

    const response = await ai.generate({
      prompt: [
        {
          role: 'system',
          content: systemPrompt,
        },
        ...history.map((msg) => ({
          role: msg.role as 'user' | 'model',
          content: [{text: msg.content}],
        })),
      ],
      model: 'googleai/gemini-2.5-flash',
    });

    return response.text;
  }
);
