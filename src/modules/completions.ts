import {OpenAI} from "openai";

const openai = new OpenAI();

export async function getCompletions(query: string) {
    const completion = await openai.chat.completions.create({
        model: 'gpt-4.1-nano-2025-04-14',
        messages: [
            {
                content:query,
                role: 'system',
            }],
    });

    return completion?.choices[0]?.message?.content;
}