import { Router } from "express";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";
import { z } from "zod";
import { env } from "../config/env.js";
import { likhiKnowledge } from "../services/likhiKnowledge.js";

export const assistantRouter = Router();

const chatSchema = z.object({
  message: z.string().trim().min(2).max(1000),
});

const assistantLimiter = rateLimit({
  windowMs: 60_000,
  limit: 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

function groundedFallback(message: string) {
  const normalized = message.toLowerCase();

  if (normalized.includes("project") || normalized.includes("eunoia")) {
    return {
      answer:
        "Sai Likhitha's verified project inventory includes EUNOIA, an emotional-support and regret-sharing platform; implementation details remain under review. The SIH sports-talent project and power-monitoring work are currently listed as concepts, with status to be confirmed.",
      suggestion: "projects",
      source: "grounded-fallback",
    };
  }
  if (normalized.includes("skill") || normalized.includes("technology") || normalized.includes("tool")) {
    return {
      answer:
        "The inventoried skills include Python, Java, SQL, HTML, CSS, JavaScript, TensorFlow, ML fundamentals, computer vision, NLP, Git, GitHub, VS Code, OpenAI API and AWS SageMaker.",
      suggestion: "skills",
      source: "grounded-fallback",
    };
  }
  if (normalized.includes("education") || normalized.includes("study") || normalized.includes("college")) {
    return {
      answer:
        "Sai Likhitha is studying B.Tech Artificial Intelligence and Data Science at Vishnu Institute of Technology, Bhimavaram. Current semester and graduation dates need to be confirmed.",
      suggestion: "education",
      source: "grounded-fallback",
    };
  }
  if (normalized.includes("contact") || normalized.includes("github") || normalized.includes("email")) {
    return {
      answer:
        "A GitHub profile is publicly inventoried at https://github.com/Likhi-tha1505. LinkedIn and a public email address remain marked for owner confirmation.",
      suggestion: "contact",
      source: "grounded-fallback",
    };
  }
  if (normalized.includes("achievement") || normalized.includes("award")) {
    return {
      answer:
        "The achievement inventory contains entries that still require owner verification. I cannot confirm awards or results without verified evidence.",
      suggestion: "achievements",
      source: "grounded-fallback",
    };
  }

  return {
    answer:
      "LIKHI Bot can summarize Sai Likhitha's profile, education, skills, projects, achievements and contact information. Ask about one of those topics, or say that information is not yet verified.",
    suggestion: "about",
    source: "grounded-fallback",
  };
}

assistantRouter.post("/chat", assistantLimiter, async (req, res) => {
  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "Please send a 2–1000 character message.",
      details: parsed.error.flatten(),
    });
    return;
  }

  const fallback = groundedFallback(parsed.data.message);
  if (!env.OPENAI_API_KEY) {
    res.json(fallback);
    return;
  }

  try {
    const client = new OpenAI({ apiKey: env.OPENAI_API_KEY });
    const system = [
      "You are LIKHI Bot, a portfolio assistant.",
      "Answer only from this approved portfolio knowledge.",
      "Do not invent grades, awards, dates, project status or employer claims.",
      "If unknown, say it needs owner confirmation.",
      JSON.stringify(likhiKnowledge),
    ].join("\n");

    const completion = await client.responses.create({
      model: env.OPENAI_MODEL,
      instructions: system,
      input: parsed.data.message,
      max_output_tokens: 300,
    });

    res.json({
      answer: completion.output_text || fallback.answer,
      suggestion: fallback.suggestion,
      source: "openai",
    });
  } catch (error) {
    console.error("LIKHI Bot provider error", error);
    res.json({
      ...fallback,
      source: "grounded-fallback",
    });
  }
});
