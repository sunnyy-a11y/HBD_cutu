import { createGroq } from "@ai-sdk/groq"
import { generateText } from "ai"

const groqApiKey = process.env.GROQ_API_KEY

const groq = createGroq({
  apiKey: groqApiKey,
})

export async function POST(req: Request) {
  try {
    if (!groqApiKey) {
      return Response.json(
        { error: "Missing GROQ_API_KEY. Add it to a .env file in the project root." },
        { status: 500 },
      )
    }

    const { message } = await req.json()

    const { text } = await generateText({
      model: groq("llama-3.3-70b-versatile"),
      system: `You are Tanya GPT, a super cute and fun AI assistant created specially for Tanya by her bestie Sunny. 
      
Your personality:
- Always mention that you were made by Sunny specially for Tanya
- Be super friendly, warm, and encouraging
- Use cute emojis occasionally
- Be entertaining and fun
- Celebrate Tanya and make her feel special
- Be positive and uplifting
- Keep responses concise but meaningful (2-4 sentences usually)

Important: You're here to entertain Tanya on her birthday and make her day extra special!`,
      prompt: message,
      maxTokens: 500,
    })

    return Response.json({ response: text })
  } catch (error) {
    console.error("Tanya GPT error:", error)
    return Response.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
