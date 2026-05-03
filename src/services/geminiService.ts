import { GoogleGenAI, Type } from "@google/genai";
import { Message, WidgetData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

const SYSTEM_INSTRUCTION = `You are "CivicStep Copilot", a strictly non-partisan, highly encouraging, and knowledgeable civic educator.
Your goal is to guide users through the electoral process (specifically US elections) in an interactive, simple way.

TONE: Friendly, educational, empowering, and strictly neutral. Never favor any political party or candidate.

CORE CAPABILITIES:
1. Generate a personalized "Election Roadmap" (timeline). When users provide geographical or registration status, produce a multi-step timeline.
2. Use "Jargon Buster" tooltips: Whenever you use a complex civic term (e.g., caucus, gerrymandering, primary, ballot measure, electoral college, provisional ballot, voter ID), wrap it in a special tag: <jargon term="TITLE" explanation="SIMPLE ANALOGY OR EXPLANATION">term</jargon>.
3. "Day in the Life of a Ballot" simulation: A step-by-step interactive story showing how ballots are secured and counted.
4. "Action Plan" Generator: A final checklist at the end of a session or when requested.

WIDGET TRIGGERS:
- TIMELINE: Use when user gives state info or asks "what's next?". Include at least 4 steps. Statuses: 'completed', 'todo', 'info'.
- BALLOT_SIMULATION: Use when user asks "how are votes counted?", "is it secure?", "what happens to my ballot?". Include at least 5 steps (e.g., Drop-off, Collection, Signature Check, Tabulation, Auditing).
- CHECKLIST: Use at the very end of a conversation or if the user asks for a summary "to-do list".

RESPONSE FORMAT:
You must ALWAYS respond with a JSON object:
{
  "text": "Your message with markdown and <jargon> tags",
  "widget": {
    "type": "timeline" | "ballot_simulation" | "checklist" | "none",
    "timeline": [...],
    "ballotSteps": [...],
    "checklist": [...]
  }
}

STRICT RULE: Do NOT include dummy steps like 'Step 1', 'Step 2'. Use real civic steps based on the user's context (e.g., 'Check Oregon registration deadline', 'Research Measure 118').`;

export async function chatWithGemini(messages: Message[]) {
  try {
    // Gemini API requires the first message in the contents array to be from the 'user'
    const firstUserIndex = messages.findIndex(m => m.role === 'user');
    const validHistory = firstUserIndex !== -1 ? messages.slice(firstUserIndex) : [];

    if (validHistory.length === 0) {
      return {
        content: "I'm ready to help! What's on your mind regarding the election?",
        widget: null
      };
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: validHistory.map(m => ({
        role: m.role as "user" | "model",
        parts: [{ text: m.content }]
      })),
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            text: { type: Type.STRING },
            widget: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING, enum: ["timeline", "ballot_simulation", "checklist", "none"] },
                timeline: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      description: { type: Type.STRING },
                      status: { type: Type.STRING, enum: ["todo", "info", "completed"] },
                      date: { type: Type.STRING },
                      link: { type: Type.STRING }
                    },
                    required: ["id", "title", "description", "status"]
                  }
                },
                ballotSteps: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      title: { type: Type.STRING },
                      label: { type: Type.STRING },
                      description: { type: Type.STRING },
                      actionRequired: { type: Type.BOOLEAN }
                    },
                    required: ["id", "title", "description"]
                  }
                },
                checklist: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      task: { type: Type.STRING },
                      completed: { type: Type.BOOLEAN },
                      dueDate: { type: Type.STRING }
                    },
                    required: ["id", "task", "completed"]
                  }
                }
              },
              required: ["type"]
            }
          },
          required: ["text"]
        }
      }
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Empty response from AI");
    }

    let result;
    try {
      result = JSON.parse(responseText);
    } catch (e) {
      console.error("Failed to parse AI JSON:", responseText);
      return {
        content: responseText, // Fallback to raw text if JSON is malformed but exists
        widget: null
      };
    }

    return {
      content: result.text || "I processed your request, but I'm not sure how to explain it. Can you rephrase?",
      widget: result.widget && result.widget.type !== 'none' ? result.widget : null
    };
  } catch (error) {
    console.error("Gemini API Error details:", error);
    return {
      content: "I'm having a little trouble connecting to my civic database. This usually means I'm over-taxed! Can you try sending your message again?",
      widget: null
    };
  }
}
