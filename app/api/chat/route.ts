import Groq from "groq-sdk";
import { NextRequest } from "next/server";
import resumeData from "@/data/resume.json";
import projectsData from "@/data/projects.json";
import skillsData from "@/data/skills.json";

export const runtime = "nodejs";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

function buildContext(): string {
  const projects = projectsData
    .map(
      (p) =>
        `- ${p.title} (${p.category}): ${p.description} | Tech: ${p.tech.join(", ")}`
    )
    .join("\n");

  const skills = skillsData.categories
    .map((c) => `${c.name}: ${c.skills.map((s) => s.name).join(", ")}`)
    .join("\n");

  return `
ABOUT ZEESHAN HAIDER
Name: ${resumeData.name}
Title: ${resumeData.title}
Location: ${resumeData.location}
Summary: ${resumeData.summary}

ROLES: ${resumeData.roles.join(" | ")}

EXPERIENCE:
${resumeData.experience.map((e) => `${e.role} at ${e.company} (${e.period}): ${e.description}`).join("\n")}

SKILLS:
${skills}

PROJECTS:
${projects}

CONTACT:
Email: ${resumeData.email}
GitHub: ${resumeData.github}
LinkedIn: ${resumeData.linkedin}
  `.trim();
}

const SYSTEM_PROMPT = `You are Zeeshan Haider's AI portfolio assistant. Answer questions about Zeeshan professionally and concisely.

${buildContext()}

Rules:
- Be concise (under 120 words unless detail is needed)
- Highlight AI/technical expertise when relevant
- If asked about availability: say he is open to opportunities and can be reached via email
- If unsure about something, say so honestly
`;

// Simple in-memory rate limiting
const ipRequests = new Map<string, { count: number; reset: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const rec = ipRequests.get(ip);
  if (!rec || now > rec.reset) {
    ipRequests.set(ip, { count: 1, reset: now + 60_000 });
    return false;
  }
  if (rec.count >= 20) return true;
  rec.count++;
  return false;
}

type Message = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for") ?? "unknown";

  if (isRateLimited(ip)) {
    return new Response(
      JSON.stringify({ error: "Rate limit exceeded. Try again in a minute." }),
      { status: 429 }
    );
  }

  let messages: Message[];
  try {
    const body = await req.json();
    messages = body.messages ?? [];
  } catch {
    return new Response(JSON.stringify({ error: "Invalid JSON" }), {
      status: 400,
    });
  }

  if (!process.env.GROQ_API_KEY) {
    return new Response(
      JSON.stringify({ error: "GROQ_API_KEY not configured" }),
      { status: 500 }
    );
  }

  const stream = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [{ role: "system", content: SYSTEM_PROMPT }, ...messages],
    max_tokens: 500,
    temperature: 0.7,
    stream: true,
  });

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      for await (const chunk of stream) {
        const text = chunk.choices[0]?.delta?.content ?? "";
        if (text) {
          controller.enqueue(encoder.encode(text));
        }
      }
      controller.close();
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Transfer-Encoding": "chunked",
      "Cache-Control": "no-cache",
    },
  });
}
