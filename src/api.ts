const API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY

export async function summarizeText(text: string): Promise<string> {
  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
   model: 'google/gemma-3-27b-it:free',
      messages: [
        {
          role: 'user',
          content: `Summarize the following text concisely:\n\n${text}`
        }
      ]
    })
  })

  const data = await response.json()

  if (!response.ok) {
    const message = data?.error?.message || response.statusText || 'API request failed'
    throw new Error(message)
  }

  if (!data?.choices?.length || !data.choices[0]?.message?.content) {
    throw new Error('Invalid API response: missing completion text')
  }

  return data.choices[0].message.content
}
