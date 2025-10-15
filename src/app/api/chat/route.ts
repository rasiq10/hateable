import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { message } = await req.json();


  try {
    const response = await fetch(
      "https://router.huggingface.co/v1/chat/completions",
      {
        headers: {
          Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
          "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({ 
          model: "meta-llama/Llama-3.1-8B-Instruct",
          messages: [
            { role: "system", content: "You are a helpful assistant." },
            { role: "user", content: message },
          ], }),
      }
    );

     if (!response.ok) {
      const text = await response.text();
      throw new Error(`Model error: ${text}`);
    }

    const data = await response.json();
    const reply = data.choices?.[0]?.message?.content || "No response from model.";

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json({ reply: "Error reaching the model." });
  }
}
