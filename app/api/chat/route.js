import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: "Format pesan tidak valid" },
        { status: 400 }
      );
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "GROQ_API_KEY belum dikonfigurasi" },
        { status: 500 }
      );
    }

    // System prompt untuk bahasa Indonesia
    const systemMessage = {
      role: "system",
      content: "Kamu adalah asisten AI yang ramah dan membantu. Jawab semua pertanyaan dalam bahasa Indonesia dengan cara yang jelas, informatif, dan mudah dipahami. Gunakan bahasa yang natural dan santai namun tetap profesional."
    };

    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: [systemMessage, ...messages],
        temperature: 0.7,
        max_tokens: 2048,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return NextResponse.json(
        { error: errorData.error?.message || "Gagal mendapatkan respons dari Groq" },
        { status: response.status }
      );
    }

    const data = await response.json();
    const assistantMessage = data.choices[0]?.message?.content || "Tidak ada respons";

    return NextResponse.json({ message: assistantMessage });
  } catch (error) {
    console.error("Chat API Error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan server internal" },
      { status: 500 }
    );
  }
}