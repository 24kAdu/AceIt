export async function generateQuestions(topic, difficulty = "medium", count = 10) {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.EXPO_PUBLIC_OPENROUTER_API_KEY}`,
        "HTTP-Referer": "http://localhost:8081",
        "X-Title": "AceIt",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "meta-llama/llama-3.1-8b-instruct:free",
        messages: [{
          role: "user",
          content: `Generate ${count} multiple choice questions about ${topic} at ${difficulty} difficulty. Return ONLY a JSON array with no extra text: [{"question":"text?","options":["A","B","C","D"],"correct":0,"explanation":"reason"}]`
        }]
      })
    });

    const data = await response.json();
    console.log("OpenRouter response:", JSON.stringify(data));
    const text = data.choices[0].message.content;
    const clean = text.replace(/```json|```/g, "").trim();
    return JSON.parse(clean);
  } catch (error) {
    console.error("OpenRouter error:", error);
    throw error;
  }
}
