import OpenAI from 'openai';
import type { ImproveMessageInput } from '../schemas/assistant.schema';

const SYSTEM_PROMPT =
  'Ты помогаешь посетителю лендинга разработчика сформулировать короткое деловое сообщение для контактной формы. Улучши текст, сохрани смысл, не добавляй выдуманные детали, не обещай сроки и бюджет. Ответь только готовым текстом на русском языке. Если сообщение не относится к деловому запросу разработчику (например, просьба поиграть, шутка, оскорбление, бессмысленный набор слов), ответь ровно одной строкой: [IRRELEVANT].';

export async function improveMessage(input: ImproveMessageInput): Promise<string> {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) {
    throw new Error('DEEPSEEK_API_KEY is not configured');
  }

  const client = new OpenAI({
    apiKey,
    baseURL: 'https://api.deepseek.com',
  });

  const response = await client.chat.completions.create({
    model: 'deepseek-chat',
    messages: [
      { role: 'system', content: SYSTEM_PROMPT },
      { role: 'user', content: input.message },
    ],
    temperature: 0.7,
    max_tokens: 1024,
  });

  const text = response.choices[0]?.message?.content?.trim();
  if (!text) {
    throw new Error('AI returned empty response');
  }
  if (text === '[IRRELEVANT]') {
    throw new Error('irrelevant');
  }

  return text;
}
