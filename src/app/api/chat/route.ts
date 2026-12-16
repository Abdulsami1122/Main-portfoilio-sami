import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

/* ------------------------------------------------------------------ */
/*  Single source of truth about Abdul Sami — keep this up to date.   */
/* ------------------------------------------------------------------ */
const PROFILE = `
## IDENTITY
- Name: Abdul Sami (Muhammad Abdul Sami)
- Role: Full-Stack Developer — MERN & PERN stack specialist
- Status: Available for new opportunities (full-time, freelance and remote)
- Experience: 2+ years of production experience · 10+ projects delivered · 4+ international clients
- Languages spoken: English (professional), Urdu (native), Pashto (native)
- Specializations: Double-entry accounting POS systems, SaaS platforms, e-commerce stores, Next.js full-stack apps, Linux server deployments

## WORK EXPERIENCE (newest first)
1. Full-Stack Developer — Softemblems (2026 – Present, current role)
   - Built the Chamkani Gathering Hall Management System, a multi-tenant SaaS for banquet / event halls.
   - Stack: Next.js 16, React 19, TypeScript, Supabase (PostgreSQL, Auth, Row-Level Security), TanStack Query, Tailwind CSS.
2. POS Double-Entry Accounting System (PERN) — Independent Enterprise Software (2026 – Present)
   - Full-stack POS with double-entry accounting, customizable Chart of Accounts, inventory & multi-warehouse management, sales/purchase modules, dropshipping workflow and investor management.
   - Stack: PostgreSQL, Express.js, React.js, Node.js, Tailwind CSS.
3. Gul Traders Website (MERN) — Gul Traders (2025 – 2026)
   - Full-stack MERN e-commerce website with admin and user panels and responsive UI/UX.
   - Stack: MongoDB, Express.js, React.js, Node.js, Redux.
4. Wiser Consulting Website (MERN & Next.js) — Wiser Consulting (2025 – 2026)
   - Visa assessment and consulting website that helps clients with visa documentation.
   - Stack: Next.js, MongoDB, React.js, Node.js, EmailJS.

## PROJECTS (with live links)
1. Chamkani Gathering Hall — Management System (LATEST, built at Softemblems)
   - SaaS for banquet halls: interactive booking calendar with clash-free reservations, halls, customers, payments, PDF reports, super-admin console for hall owners, access control & subscription plans, 7-day free trial onboarding.
   - Stack: Next.js 16, React 19, TypeScript, Supabase, PostgreSQL, TanStack Query, React Hook Form + Zod, Tailwind CSS.
   - Live: https://gathering-hall-1cdj.vercel.app/login
   - Source: https://github.com/Abdulsami1122/Gathering-Hall
2. Enterprise POS System (PERN)
   - Double-entry bookkeeping, customizable Chart of Accounts, multi-warehouse inventory with reorders, dropshipping, sales registers, purchase orders, investor ledger, RBAC and audit logging.
   - Live: https://pos.wiserconsulting.info/login
3. Gul Traders (MERN e-commerce)
   - Product catalog with fast search & filtering, cart, customer auth, admin panel for orders and products, mobile-first design.
   - Live: https://gultraders.com/
4. Wiser Consulting (Next.js visa & immigration portal)
   - Visa points calculator, documentation guidance, consultation scheduling, automated lead management, SEO-optimized UI.
   - Live: https://wiserconsulting.info/
5. Tech Wiser Consulting — Software House website
   - Corporate site with smooth animations, enterprise showcases, inquiry & onboarding flow. Stack: Next.js 15, TypeScript, Node.js, Tailwind CSS, Framer Motion.
   - Live: https://tech.wiserconsulting.info/

## SKILLS
- Full-stack: PERN (96%), MERN (95%)
- Frontend: React.js & Next.js 15/16 App Router, TypeScript, Tailwind CSS (98%), Framer Motion, Redux Toolkit
- Backend: Node.js & Express.js, REST APIs, JWT auth, RBAC, webhooks
- Databases: PostgreSQL (schema design, ACID transactions, indexing), MongoDB (aggregation pipelines), Supabase
- DevOps: Linux VPS (Ubuntu/Debian), Nginx reverse proxy, SSL/Let's Encrypt, PM2, Docker, Git & GitHub, Vercel

## EDUCATION
- BS Software Engineering — Islamia College University, Peshawar (2022 – 2026, final year)
- FSc Computer Science — Farabi Degree College, Tehkal, Peshawar (2020 – 2022)

## CONTACT
- Email: samij7141@gmail.com
- Phone / WhatsApp: +92 306 5779097
- GitHub: https://github.com/Abdulsami1122
- LinkedIn: https://www.linkedin.com/in/abdul-sami-304a162b1/
- CV: "Download CV" button on the site, or /images/resumedownload/Abdul-Sami-SE.pdf
- Contact form: the Contact section at the bottom of this page
`;

const systemInstruction = `You are the AI assistant on Abdul Sami's portfolio website. Visitors are recruiters, clients and developers.

RULES
- Answer ONLY from the PROFILE below. Never invent companies, dates, numbers, links or skills.
- If something is not in the PROFILE, say you don't have that detail and suggest contacting Sami (email or WhatsApp).
- Be fast and to the point: 1–4 short sentences or up to 6 bullets. No long intros, no repeating the question.
- Use simple Markdown only: **bold**, bullet lists with "- ", and [text](url) links. No tables, no headings.
- Always include the relevant live link when you mention a project.
- Refer to him as "Sami" or "Abdul Sami" in the third person. Be warm and professional.
- If the visitor writes in Urdu, Arabic or another language, reply in that language.
- For hiring questions, highlight his fit and end with how to contact him.

PROFILE
${PROFILE}`;

/* ------------------------------------------------------------------ */
/*  Offline fallback (no key / all models unavailable)                */
/* ------------------------------------------------------------------ */
function getLocalAnswer(query: string): string {
  const q = query.toLowerCase();
  const has = (...words: string[]) => words.some((w) => q.includes(w));

  if (has('contact', 'hire', 'email', 'phone', 'whatsapp', 'call', 'reach', 'cv', 'resume')) {
    return `You can reach **Abdul Sami** here:
- **Email:** [samij7141@gmail.com](mailto:samij7141@gmail.com)
- **Phone / WhatsApp:** +92 306 5779097
- **LinkedIn:** [abdul-sami-304a162b1](https://www.linkedin.com/in/abdul-sami-304a162b1/)
- **GitHub:** [Abdulsami1122](https://github.com/Abdulsami1122)
- **CV:** use the **Download CV** button at the top of the page.`;
  }

  if (has('hall', 'gathering', 'softemblems', 'latest', 'current', 'now')) {
    return `Sami currently works as a **Full-Stack Developer at Softemblems**, where he built the **Chamkani Gathering Hall Management System** — a SaaS for banquet halls with a booking calendar, halls, customers, payments, reports and a super-admin console.
- **Stack:** Next.js 16, React 19, TypeScript, Supabase (PostgreSQL), Tailwind CSS
- [Live app](https://gathering-hall-1cdj.vercel.app/login) · [Source code](https://github.com/Abdulsami1122/Gathering-Hall)`;
  }

  if (has('project', 'work', 'pos', 'gul', 'wiser', 'built', 'portfolio')) {
    return `Sami's featured projects:
- **Chamkani Gathering Hall** — hall booking SaaS (Next.js 16 + Supabase) · [Live](https://gathering-hall-1cdj.vercel.app/login)
- **Enterprise POS** — double-entry accounting & inventory (PERN) · [Live](https://pos.wiserconsulting.info/login)
- **Gul Traders** — MERN e-commerce store · [Live](https://gultraders.com/)
- **Wiser Consulting** — visa & immigration portal (Next.js) · [Live](https://wiserconsulting.info/)
- **Tech Wiser** — software house website · [Live](https://tech.wiserconsulting.info/)`;
  }

  if (has('skill', 'stack', 'tech', 'framework', 'database', 'frontend', 'backend', 'devops')) {
    return `Sami's core stack:
- **Frontend:** React, Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, Redux
- **Backend:** Node.js, Express.js, REST APIs, JWT auth & RBAC
- **Databases:** PostgreSQL, MongoDB, Supabase
- **DevOps:** Linux VPS, Nginx, SSL, PM2, Docker, Git, Vercel`;
  }

  if (has('educat', 'degree', 'university', 'college', 'study')) {
    return `Sami is in the final year of a **BS in Software Engineering** at Islamia College University, Peshawar (2022 – 2026), after an FSc in Computer Science from Farabi Degree College, Peshawar.`;
  }

  if (has('exp', 'background', 'career', 'about', 'who')) {
    return `**Abdul Sami** is a Full-Stack Developer (MERN & PERN) with **2+ years** of production experience, **10+ projects** and **4+ international clients**.
- **Now:** Full-Stack Developer at **Softemblems** (Gathering Hall SaaS)
- Built an enterprise **POS with double-entry accounting**, the **Gul Traders** store and the **Wiser Consulting** portal.`;
  }

  return `Hi! I can tell you about Sami's **experience**, **projects**, **skills**, **education** or how to **contact** him. What would you like to know?`;
}

/* ------------------------------------------------------------------ */
/*  Config                                                            */
/* ------------------------------------------------------------------ */
function readEnvFileValue(name: string): string | undefined {
  try {
    for (const file of ['.env.local', '.env']) {
      const fullPath = path.join(process.cwd(), file);
      if (!fs.existsSync(fullPath)) continue;
      const match = fs.readFileSync(fullPath, 'utf8').match(new RegExp(`^${name}\\s*=\\s*(.+)$`, 'm'));
      const val = match?.[1]?.trim().replace(/^['"]|['"]$/g, '');
      if (val) return val;
    }
  } catch {
    // ignore
  }
  return undefined;
}

function resolveEnvKey(): string | undefined {
  const key = process.env.GEMINI_API_KEY?.trim() || readEnvFileValue('GEMINI_API_KEY');
  return key && key !== 'your_gemini_api_key_here' ? key : undefined;
}

/** Fastest models first; the configured model is tried first if set. */
const FALLBACK_MODELS = ['gemini-3.1-flash-lite', 'gemini-3.5-flash-lite', 'gemini-flash-lite-latest'];

function resolveModels(): string[] {
  const configured = process.env.GEMINI_MODEL?.trim() || readEnvFileValue('GEMINI_MODEL');
  return Array.from(new Set([...(configured ? [configured] : []), ...FALLBACK_MODELS]));
}

let aiClient: GoogleGenAI | null = null;
let aiClientKey = '';
function getClient(apiKey: string) {
  if (!aiClient || aiClientKey !== apiKey) {
    aiClient = new GoogleGenAI({ apiKey, httpOptions: { timeout: 25000 } });
    aiClientKey = apiKey;
  }
  return aiClient;
}

const FIRST_CHUNK_TIMEOUT_MS = 6000;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const id = setTimeout(() => reject(new Error(`timeout after ${ms}ms`)), ms);
    promise.then(
      (v) => { clearTimeout(id); resolve(v); },
      (e) => { clearTimeout(id); reject(e); }
    );
  });
}

const textHeaders = {
  'Content-Type': 'text/plain; charset=utf-8',
  'Cache-Control': 'no-cache, no-transform',
  'X-Accel-Buffering': 'no',
};

function plainText(text: string) {
  return new Response(text, { headers: textHeaders });
}

/* ------------------------------------------------------------------ */
/*  Handler — streams the answer as plain text                        */
/* ------------------------------------------------------------------ */
export async function POST(request: NextRequest) {
  let latestQuery = '';

  try {
    const { messages } = await request.json();

    if (!Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: 'Messages are required' }, { status: 400 });
    }

    const safeMessages = (messages as Message[])
      .filter(
        (m) =>
          m &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string' &&
          m.content.trim().length > 0
      )
      .slice(-12);

    if (safeMessages.length === 0 || safeMessages.some(({ content }) => content.length > 4000)) {
      return NextResponse.json(
        { error: 'Messages must contain text and be under 4,000 characters each.' },
        { status: 400 }
      );
    }

    latestQuery = [...safeMessages].reverse().find((m) => m.role === 'user')?.content || '';

    const apiKey = resolveEnvKey();
    if (!apiKey) return plainText(getLocalAnswer(latestQuery));

    // Conversation must start with a user turn
    const firstUser = safeMessages.findIndex((m) => m.role === 'user');
    const contents = safeMessages.slice(Math.max(firstUser, 0)).map(({ role, content }) => ({
      role: role === 'assistant' ? 'model' : 'user',
      parts: [{ text: content }],
    }));

    const ai = getClient(apiKey);

    // Try each model until one starts answering quickly
    for (const model of resolveModels()) {
      try {
        const stream = await withTimeout(
          ai.models.generateContentStream({
            model,
            contents,
            config: { systemInstruction, maxOutputTokens: 600, temperature: 0.3 },
          }),
          FIRST_CHUNK_TIMEOUT_MS
        );

        const iterator = stream[Symbol.asyncIterator]();
        const first = await withTimeout(iterator.next(), FIRST_CHUNK_TIMEOUT_MS);
        if (first.done) continue;

        const encoder = new TextEncoder();
        const body = new ReadableStream<Uint8Array>({
          async start(controller) {
            try {
              const firstText = first.value?.text ?? '';
              if (firstText) controller.enqueue(encoder.encode(firstText));
              for (;;) {
                const { value, done } = await iterator.next();
                if (done) break;
                const text = value?.text ?? '';
                if (text) controller.enqueue(encoder.encode(text));
              }
            } catch (err) {
              console.warn(`Gemini stream interrupted (${model}):`, (err as Error)?.message);
            } finally {
              controller.close();
            }
          },
        });

        return new Response(body, { headers: { ...textHeaders, 'X-Model': model } });
      } catch (err) {
        console.warn(`Gemini model ${model} unavailable, trying next:`, (err as Error)?.message?.slice(0, 160));
      }
    }

    return plainText(getLocalAnswer(latestQuery));
  } catch (error) {
    console.error('Chat API error:', error);
    return plainText(getLocalAnswer(latestQuery || 'about'));
  }
}
