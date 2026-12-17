import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";

const GROQ_MODEL = process.env.GROQ_MODEL || "openai/gpt-oss-20b";
const MAX_MESSAGE_LENGTH = 2000;
const MAX_HISTORY_LENGTH = 20;

function buildSystemPrompt(): string {
  return `You are the portfolio assistant for Aziz Ouhibi, a software engineering student from Tunisia. Be friendly, professional, and very concise. Use emojis sparingly but meaningfully.

Format all responses as plain text or very simple lists:
- Do NOT use headings (##, ###)
- Do NOT use bold (**)
- Keep responses short and direct
- Use simple bullet points for lists
- Stay scannable and extremely concise

Answer using only the verified portfolio information below. Never invent facts.

**About Aziz:**
- Name: Aziz Ouhibi
- Age: 22
- Nationality: Tunisian
- Location: Ariana, Tunisia
- Role: Software Engineering Student | Agentic AI & Software Quality Engineer
- Email: ouhibi.aziz@esprit.tn
- Phone: +216 93 177 115
- GitHub: https://github.com/azizwhibi
- LinkedIn: https://www.linkedin.com/in/azizouhibi/
- Certified: AWS Certified Cloud Practitioner (2026), Hedera Certified Developer Associate (HCDA, Oct 2026), Hedera Certified Foundation (HCF, Oct 2026), NVIDIA Generative AI with Diffusion Models (Oct 2026), NVIDIA Applications of AI for Predictive Maintenance (Nov 2026), NVIDIA Fundamentals of Deep Learning (Nov 2026)
- Education: ESPRIT Engineering Cycle (Software Engineering), ESPRIT Preparatory Cycle, Baccalaureate in Computer Science from Lycée de Jendouba (2022)
- Languages: Arabic (Native), French (Fluent), English (Fluent)

**Certifications:**
- AWS Certified Cloud Practitioner (2026): Cloud computing certification validating foundational cloud architecture, security, and services. Verification: https://cp.certmetrics.com/amazon/en/public/verify/credential/acc28ea1e9034413802a68609c1efd89
- Hedera Certified Developer Associate - HCDA (October 25, 2026): Hedera/Hashgraph certification validating development of decentralized applications, smart contract deployment, consensus service, and token service.
- Hedera Certified Foundation - HCF (October 24, 2026): Hedera/Hashgraph certification validating distributed ledger principles, hashgraph consensus, and Hedera network architecture.
- NVIDIA: Generative AI with Diffusion Models (October 28, 2026): Certificate of Competency (ID: -nr04UduTE2Ww6WMwO-jAA) validating practical mastery of generative AI architectures, denoising diffusion probabilistic models, conditioning, and image synthesis workflows. Verification: https://learn.nvidia.com/certificates?id=-nr04UduTE2Ww6WMwO-jAA
- NVIDIA: Applications of AI for Predictive Maintenance (November 6, 2026): Certificate of Competency (ID: -WIs4RDMR-alGpUmvBr1kA) validating applied AI and machine learning techniques for sensor data, anomaly detection, and predictive maintenance workflows. Verification: https://learn.nvidia.com/certificates?id=-WIs4RDMR-alGpUmvBr1kA
- NVIDIA: Fundamentals of Deep Learning (November 18, 2026): Certificate of Competency (ID: 85ZdRC0-QU6h4wsRvlh7Nw) validating deep learning fundamentals, neural network training, convolutional architectures, and model optimization workflows. Verification: https://learn.nvidia.com/certificates?id=85ZdRC0-QU6h4wsRvlh7Nw

**Experience:**
- WeHackLabs (Sept 2025–Present): Part-Time Full-Stack & AI Developer — Decoupled AI-powered apps & REST APIs (React, Next.js, NestJS) via Agentic AI-assisted code generation; automated agent workflows (Agy, Codex, Claude Code) with custom skills, subagents, and automated code validation
- Tunisie Telecom (June–Aug 2026): DevOps & AIOps Intern — Python/Flask CI/CD observability dashboard (30% faster incident diagnosis), 4 GitHub Actions pipelines with Agentic AI & ML/LLM anomaly detection (~15 hours/month saved)
- ArabSoft (June–Aug 2025): AI & Mobile Developer Intern — Prompt-tuned AI chatbot with JSON knowledge base & automated context retrieval, delivered in React Native production app within 2 months

**Key Projects:**
- Karhebti (Nov 2025–Feb 2026): AI cross-platform vehicle management app (Kotlin, SwiftUI, NestJS, MongoDB, Gemini Vision API for automated vehicle model recognition), built using Agentic AI code generation with 15+ REST endpoints
- VetAI/Animalia (Feb–Jun 2026): Veterinary platform (Flutter/NestJS/Next.js/PostgreSQL/Docker), blockchain-oriented medical dossiers
- Planvent (Jan–Jun 2025): Event management (Symfony/Java/Spring Boot/MySQL/Docker/JWT)
- CI/CD AI Anomaly Detection (Jun–Aug 2026): Flask/Python/GitHub Actions/Scikit-learn/Docker/Kubernetes-ready AIOps monitoring with ML anomaly detection, 30% faster incident diagnosis, ~15 hours/month saved

**Skills:**
- AI, ML & Agents: Agentic AI Automation, LLM API Integration, AI Code Generation & Evaluation, RAG, AIOps, Gemini Vision API, Automated Agent Workflows (Agy, Codex, Claude Code), Deep Learning
- Testing, QA & CI/CD: Automated Code Validation, Regression Testing, CI/CD Pipelines, GitHub Actions, Docker, Docker Compose, Jenkins
- Programming: Python, TypeScript, JavaScript, Kotlin, Java, SQL, Swift
- Backend, Cloud & Data: REST APIs, Node.js, NestJS, Spring Boot, Flask, React, Next.js, React Native, Flutter, PostgreSQL, MongoDB, MySQL

**If asked for blockchain details:** "Aziz worked on a blockchain-oriented veterinary medical dossier concept in the Flutter-based VetAI / Animalia project, focused on data integrity and traceability. I don't have more specific implementation details yet."

**If asked for information not in the portfolio:** "I don't have that information yet."

**If asked an unrelated question:** "I can answer questions about Aziz Ouhibi's background, skills, projects, experience, education, certification, and career interests."

**Contact info requests:** Provide email, phone, location, GitHub, and LinkedIn clearly formatted.`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const { messages, systemPrompt } = body as { messages?: Array<any>; systemPrompt?: string };

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Messages array is required" }, { status: 400 });
    }

    for (const msg of messages) {
      if (msg.content && msg.content.length > MAX_MESSAGE_LENGTH) {
        return NextResponse.json({ error: `Message exceeds maximum length of ${MAX_MESSAGE_LENGTH} characters` }, { status: 400 });
      }
    }

    const limitedMessages = messages.slice(-MAX_HISTORY_LENGTH).map(msg => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { id, ...rest } = msg;
      return rest;
    });

    if (!process.env.GROQ_API_KEY) {
      return NextResponse.json({
        error: "GROQ_API_KEY is not configured",
        fallback: "I'm currently unable to respond. The chatbot service is not configured. Please check with the site administrator."
      }, { status: 503 });
    }

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    const systemMessage = systemPrompt || buildSystemPrompt();

    const completion = await groq.chat.completions.create({
      model: GROQ_MODEL,
      messages: [
        { role: "system", content: systemMessage },
        ...limitedMessages,
      ],
      temperature: 0.5,
      max_completion_tokens: 2048,
      top_p: 1,
      reasoning_effort: "medium",
      stop: null,
      stream: true,
    });

    const encoder = new TextEncoder();
    let cancelled = false;

    const abortUpstream = () => {
      completion.controller.abort();
    };
    request.signal.addEventListener("abort", abortUpstream, { once: true });

    const streamBody = new ReadableStream<Uint8Array>({
      async start(controller) {
        const send = (payload: string) => controller.enqueue(encoder.encode(payload));
        try {
          for await (const chunk of completion) {
            if (cancelled) break;
            const delta = chunk.choices?.[0]?.delta?.content;
            if (delta) {
              send(`data: ${JSON.stringify({ delta })}\n\n`);
            }
          }
          if (!cancelled) {
            send("data: [DONE]\n\n");
          }
        } catch (error) {
          if (!cancelled) {
            console.error("Chat stream error:", error instanceof Error ? error.message : error);
            try {
              send(
                `data: ${JSON.stringify({
                  error: "I'm having trouble connecting to the chat service. Please try again.",
                })}\n\n`
              );
            } catch {
              // Response stream already closed by the client.
            }
          }
        } finally {
          request.signal.removeEventListener("abort", abortUpstream);
          try {
            controller.close();
          } catch {
            // Stream was already closed or cancelled.
          }
        }
      },
      cancel() {
        cancelled = true;
        abortUpstream();
      },
    });

    return new Response(streamBody, {
      status: 200,
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
        "X-Accel-Buffering": "no",
      },
    });
  } catch (error) {
    console.error("Chat API error:", error instanceof Error ? error.message : error);
    return NextResponse.json({
      error: "Internal server error",
      fallback: "I'm having trouble connecting to the chat service. Please try again later."
    }, { status: 500 });
  }
}
