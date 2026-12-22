
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Health check
    if (url.pathname === "/api/health") {
      return Response.json({
        status: "ok",
        app: "AI Drama Maker"
      });
    }

    // Generate drama package
    if (url.pathname === "/api/generate" && request.method === "POST") {
      try {
        if (!env.OPENAI_API_KEY) {
          return Response.json(
            { error: "OpenAI API key is not configured." },
            { status: 500 }
          );
        }

        const body = await request.json();

        const {
          title, idea, genre, language,
          visualStyle, duration, episodeCount, packageType
        } = body || {};

        if (!idea || typeof idea !== "string" || idea.trim().length < 10) {
          return Response.json(
            { error: "Please provide a story idea of at least 10 characters." },
            { status: 400 }
          );
        }

        if (idea.length > 8000) {
          return Response.json(
            { error: "Story idea is too long (maximum 8,000 characters)." },
            { status: 400 }
          );
        }

        const prompt = `You are a professional short-form drama showrunner and AI video prompt engineer.

Create a production-ready drama package based on the user's concept.
Respond in ${language || "Tagalog"}.
Project title: ${title || "Create a compelling title"}
Genre: ${genre || "Drama"}
Visual style: ${visualStyle || "Cinematic realism"}
Episode duration: ${duration || "60 seconds"}
Series length: ${episodeCount || "10 episodes"}
Requested package: ${packageType || "Story Bible + Episode 1 + Flow prompts"}

User story idea:
${idea}

Rules:
- Include title, logline, premise, tone, setting, conflict, and audience hook.
- Create a story bible and 3-5 character profiles.
- Give a series arc and episode outline.
- Write connected Episode 1 scenes with action, camera guidance, ambience, and correctly assigned dialogue.
- Include copy-ready Google Flow / Veo prompts when requested.
- Maintain character, clothing, location, and chronology consistency.
- Include an immediate hook and ending cliffhanger.
- Provide text prompts only, not generated videos.
- Use readable headings and actionable production details.`;

        const aiResponse = await fetch(
          "https://api.openai.com/v1/responses",
          {
            method: "POST",
            headers: {
              "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
              "Content-Type": "application/json"
            },
            body: JSON.stringify({
              model: env.OPENAI_MODEL || "gpt-6",
              input: prompt,
              max_output_tokens: 7000
            })
          }
        );

        const aiData = await aiResponse.json();

        if (!aiResponse.ok) {
          return Response.json(
            { error: aiData.error?.message || "OpenAI API request failed." },
            { status: 502 }
          );
        }

        const result = aiData.output_text ||
          (aiData.output || [])
            .flatMap(item => item.content || [])
            .filter(item => item.type === "output_text")
            .map(item => item.text)
            .join("\n");

        if (!result) {
          return Response.json(
            { error: "AI returned an empty result. Please retry." },
            { status: 502 }
          );
        }

        return Response.json({ result });

      } catch (error) {
        return Response.json(
          { error: error.message || "AI generation failed." },
          { status: 500 }
        );
      }
    }

    // Serve website files
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Website assets are not configured.", {
      status: 500
    });
  }
};
