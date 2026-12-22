import "dotenv/config";
import express from "express";
import OpenAI from "openai";

const app = express();
const port = process.env.PORT || 3000;
app.use(express.json({ limit: "1mb" }));
app.use(express.static("public"));

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post("/api/generate", async (req, res) => {
  try {
    const { title, idea, genre, language, visualStyle, duration, episodeCount, packageType } = req.body || {};
    if (!idea || typeof idea !== "string" || idea.trim().length < 10) {
      return res.status(400).json({ error: "Please provide a story idea of at least 10 characters." });
    }
    if (idea.length > 8000) return res.status(400).json({ error: "Story idea is too long (maximum 8,000 characters)." });

    const prompt = `You are a professional short-form drama showrunner and AI video prompt engineer.
Create a useful, production-ready drama package based on the user's concept.
Respond in ${language || "Tagalog"}, while keeping technical video prompt language clear and usable.
Project title: ${title || "Create a compelling title"}
Genre: ${genre || "Drama"}
Visual style: ${visualStyle || "Cinematic realism"}
Episode duration: ${duration || "60 seconds"}
Series length: ${episodeCount || "10 episodes"}
Requested package: ${packageType || "Story Bible + Episode 1 + Flow prompts"}

User story idea:
${idea}

Rules:
- Include a compelling title, logline, premise, tone, setting, core conflict, and audience hook.
- Create a concise story bible and 3-5 distinct character profiles with goals, flaws, secrets, and visual continuity traits.
- Give a series arc and episode outline appropriate to the requested length.
- For Episode 1, write connected clip-by-clip scenes with clear action, shot/camera guidance, ambience, and dialogue assigned to the correct speaker.
- Add copy-paste-ready Google Flow / Veo prompts for scenes when requested. Each prompt should specify vertical 9:16, duration, visual style, action, camera, lighting, sound/dialogue, and continuity locks.
- Keep character appearance, clothing, location, and chronology consistent. Do not put dialogue in the mouth of the wrong character.
- Use an immediate hook and an ending cliffhanger. Make it emotionally engaging and avoid generic filler.
- Do not claim to generate video; provide text prompts only.
- Organize with readable headings and actionable production detail.`;

    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-6.3-astra",
      input: prompt,
      max_output_tokens: 7000
    });
    const result = response.output_text;
    if (!result) return res.status(502).json({ error: "AI returned an empty result. Please retry." });
    res.json({ result });
  } catch (err) {
    console.error("Generation error:", err?.message || err);
    res.status(500).json({ error: "AI generation failed. Check server configuration and API billing/limits." });
  }
});

app.get("/api/health", (_req, res) => res.json({ status: "ok", app: "AI Drama Maker" }));
app.listen(port, () => console.log(`AI Drama Maker running at http://localhost:${port}`));
