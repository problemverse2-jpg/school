import { Router, type IRouter } from "express";
import { SendChatMessageBody } from "@workspace/api-zod";

const router: IRouter = Router();

// ── Grounded knowledge base ──────────────────────────────────────────────────
// This mirrors the site.ts content so the FAQ answers remain consistent.
// Update these when site.ts is updated.
const KNOWLEDGE = `
School: Orchids Central School of Excellence — Pal Campus, Jodhpur (OCSE Pal)
Address: Kh. No. 462/2, Pal–Sangariya Bypass Road, Abhishek Nagar, Pal, Jodhpur – 342014
Phone: 08460280193
Board: CBSE (Central Board of Secondary Education)
Type: Co-educational day school
Grades offered: Nursery through Class XII (Nursery, LKG, UKG, Class I–XII)
Fee range: Approximately ₹3,459/month for Nursery — confirm exact fee structure with admissions team
Campus: Single campus at Pal; distinct from OCSE's other Jodhpur campuses (Banar, Shastri Nagar, Chopasni)
Facilities: Smart classrooms, playground, basketball court, auditorium, medical room, security, CCTV, parking, fire safety
Admission: Submit an enquiry form or call directly — the admissions team will guide you through the process
WhatsApp: +918460280193
Streams (XI–XII): Science, Commerce, Arts (confirm with admissions)
School timings: Contact admissions for confirmed timings
Reviews/rankings: Contact school directly — no ratings provided here
Staff/faculty: Contact school directly — individual staff details not available here
`.trim();

// ── Simple keyword FAQ matcher (works without LLM) ───────────────────────────
function ruleBasedAnswer(msg: string): { reply: string; escalate: boolean } {
  const q = msg.toLowerCase();

  if (/(fee|cost|price|month|tution|tuition|rupee|rs\.|₹)/.test(q)) {
    return {
      reply:
        "Fees at OCSE Pal start from approximately ₹3,459 per month for Nursery. Please contact our admissions team to confirm the current fee structure for your child's grade.",
      escalate: false,
    };
  }
  if (/(grade|class|standard|nursery|lkg|ukg|primary|secondary|xii|12)/.test(q)) {
    return {
      reply:
        "OCSE Pal offers classes from Nursery through Class XII — covering Pre-Primary (Nursery, LKG, UKG), Primary (Class I–V), Middle School (VI–VIII), Secondary (IX–X), and Senior Secondary (XI–XII).",
      escalate: false,
    };
  }
  if (/(board|cbse|syllabus|curriculum|affiliation)/.test(q)) {
    return {
      reply:
        "OCSE Pal is affiliated with CBSE (Central Board of Secondary Education). The school follows the national CBSE curriculum across all classes.",
      escalate: false,
    };
  }
  if (/(address|location|where|direction|map|pal|sangariya|bypass|jodhpur)/.test(q)) {
    return {
      reply:
        "OCSE Pal is located at Kh. No. 462/2, Pal–Sangariya Bypass Road, Abhishek Nagar, Pal, Jodhpur – 342014, Rajasthan.",
      escalate: false,
    };
  }
  if (/(phone|call|number|contact|reach|talk|speak)/.test(q)) {
    return {
      reply:
        "You can reach OCSE Pal at 08460280193. Our admissions team is happy to answer your questions.",
      escalate: false,
    };
  }
  if (/(whatsapp|whats app|message|chat|wa)/.test(q)) {
    return {
      reply:
        "You can WhatsApp us at +91 84602 80193 for quick enquiries. Our team typically responds during school hours.",
      escalate: false,
    };
  }
  if (/(admission|apply|enroll|enrol|join|enquir|register)/.test(q)) {
    return {
      reply:
        "To apply for admission at OCSE Pal, fill out the enquiry form on this page or call us at 08460280193. Our admissions team will guide you through the next steps.",
      escalate: false,
    };
  }
  if (/(facilit|lab|library|sport|playground|basket|auditorium|medical|security|cctv|park)/.test(q)) {
    return {
      reply:
        "OCSE Pal has smart classrooms, a playground, basketball court, auditorium, medical room, manned entry points, CCTV surveillance, and parking. Please contact us to confirm the full and current facilities list.",
      escalate: false,
    };
  }
  if (/(timing|hour|time|schedule|open|close|start|end)/.test(q)) {
    return {
      reply:
        "School timings are best confirmed directly with the admissions team. Please call us at 08460280193 or WhatsApp +91 84602 80193.",
      escalate: true,
    };
  }
  if (/(stream|science|commerce|art|subject|pcm|pcb)/.test(q)) {
    return {
      reply:
        "OCSE Pal offers Science, Commerce, and Arts streams for Class XI–XII. Please contact admissions to confirm current stream availability and subject combinations.",
      escalate: false,
    };
  }
  if (/(transport|bus|van|pick.?up|drop)/.test(q)) {
    return {
      reply:
        "For transport/bus service information, please contact our admissions team directly at 08460280193 or on WhatsApp.",
      escalate: true,
    };
  }
  if (/(co.?ed|boy|girl|gender|mix)/.test(q)) {
    return {
      reply:
        "Yes, OCSE Pal is a co-educational school welcoming both boys and girls from Nursery through Class XII.",
      escalate: false,
    };
  }
  if (/(rank|award|recogni|achiev|result|merit|topp)/.test(q)) {
    return {
      reply:
        "For information on school achievements, results, and recognition, please contact our admissions team who will be happy to share details.",
      escalate: true,
    };
  }
  if (/(staff|teacher|faculty|principal|coordinat)/.test(q)) {
    return {
      reply:
        "To learn about our faculty and teaching team, please get in touch with us at 08460280193 or fill out the enquiry form.",
      escalate: true,
    };
  }

  // Default escalation
  return {
    reply:
      "That's a great question! For the most accurate answer, I'd recommend speaking directly with our admissions team — they'll be happy to help.",
    escalate: true,
  };
}

// ── LLM-powered answer (optional — requires OPENAI_API_KEY) ──────────────────
async function llmAnswer(
  message: string,
): Promise<{ reply: string; escalate: boolean } | null> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) return null;

  try {
    const response = await fetch(
      "https://api.openai.com/v1/chat/completions",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          max_tokens: 200,
          temperature: 0.3,
          messages: [
            {
              role: "system",
              content: `You are the helpful FAQ assistant for Orchids Central School of Excellence, Pal Campus, Jodhpur (OCSE Pal). Answer questions ONLY using the knowledge below. If a question falls outside this knowledge, reply: "Let me connect you with our admissions team who can help you directly." Do not invent facts, rankings, staff names, or statistics. Keep answers concise (2-3 sentences max).

KNOWLEDGE BASE:
${KNOWLEDGE}

RULES:
- Only answer based on the knowledge base above.
- Never fabricate reviews, awards, rankings, exam results, or staff names.
- For anything outside the knowledge base, set escalate=true and direct to WhatsApp/call.
- Respond in a warm, helpful tone.
- Reply with valid JSON: {"reply": "<your answer>", "escalate": <true|false>}`,
            },
            { role: "user", content: message },
          ],
        }),
      },
    );

    if (!response.ok) return null;
    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const content = data.choices?.[0]?.message?.content?.trim();
    if (!content) return null;

    const parsed = JSON.parse(content) as {
      reply: string;
      escalate: boolean;
    };
    return { reply: parsed.reply, escalate: Boolean(parsed.escalate) };
  } catch {
    return null;
  }
}

// ── Route ────────────────────────────────────────────────────────────────────
router.post("/chat", async (req, res): Promise<void> => {
  const parsed = SendChatMessageBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid chat body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const { message } = parsed.data;
  req.log.info({ message: message.slice(0, 100) }, "Chat message received");

  // Try LLM first; fall back to rule-based matcher
  const llmResult = await llmAnswer(message);
  const result = llmResult ?? ruleBasedAnswer(message);

  req.log.info({ escalate: result.escalate }, "Chat reply sent");
  res.json(result);
});

export default router;
