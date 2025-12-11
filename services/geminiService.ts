import { GoogleGenAI, FunctionDeclaration, Type, Tool } from "@google/genai";
import { AGENTS } from "../constants";
import { AgentId } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Define Tools for the Orchestrator
const orchestratorTools: Tool[] = [
  {
    functionDeclarations: [
      {
        name: "route_to_patient_management",
        description: "Route requests regarding admission, discharge, or general patient info.",
        parameters: { type: Type.OBJECT, properties: {}, required: [] },
      },
      {
        name: "route_to_appointment_scheduling",
        description: "Route requests regarding booking, rescheduling, or canceling appointments.",
        parameters: { type: Type.OBJECT, properties: {}, required: [] },
      },
      {
        name: "route_to_medical_records",
        description: "Route requests regarding medical history, test results, or diagnosis.",
        parameters: { type: Type.OBJECT, properties: {}, required: [] },
      },
      {
        name: "route_to_billing_insurance",
        description: "Route requests regarding patient billing, insurance claims, or payments.",
        parameters: { type: Type.OBJECT, properties: {}, required: [] },
      },
    ],
  },
];

/**
 * 1. Orchestrator Step:
 * Sends the user message to the Orchestrator model.
 * Returns either a direct text response (if clarification is needed)
 * OR a target AgentId if a tool was called.
 */
export async function processOrchestratorRequest(userMessage: string): Promise<{
  type: 'ROUTING' | 'RESPONSE';
  targetAgent?: AgentId;
  text?: string;
}> {
  try {
    const model = 'gemini-2.5-flash';
    const result = await ai.models.generateContent({
      model: model,
      contents: [
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: AGENTS[AgentId.ORCHESTRATOR].systemPrompt,
        tools: orchestratorTools,
        temperature: 0.1, // Low temp for precise routing
      }
    });

    const candidates = result.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No response from Orchestrator");
    }

    const firstPart = candidates[0].content.parts[0];

    // Check for Function Call
    if (firstPart.functionCall) {
      const fnName = firstPart.functionCall.name;
      let targetAgent: AgentId | undefined;

      switch (fnName) {
        case 'route_to_patient_management':
          targetAgent = AgentId.PATIENT_MANAGEMENT;
          break;
        case 'route_to_appointment_scheduling':
          targetAgent = AgentId.APPOINTMENT_SCHEDULING;
          break;
        case 'route_to_medical_records':
          targetAgent = AgentId.MEDICAL_RECORDS;
          break;
        case 'route_to_billing_insurance':
          targetAgent = AgentId.BILLING_INSURANCE;
          break;
      }

      if (targetAgent) {
        return { type: 'ROUTING', targetAgent };
      }
    }

    // Fallback: If no tool called, return the text response (likely asking for clarification)
    return { type: 'RESPONSE', text: result.text || "I'm not sure how to route that request. Could you clarify?" };

  } catch (error) {
    console.error("Orchestrator Error:", error);
    return { type: 'RESPONSE', text: "System Error: The Orchestrator is currently offline." };
  }
}

/**
 * 2. Sub-Agent Step:
 * Generates a response using the specific persona of the selected agent.
 */
export async function generateAgentResponse(agentId: AgentId, userMessage: string, conversationHistory: string[] = []): Promise<string> {
  try {
    const agentConfig = AGENTS[agentId];
    if (!agentConfig) throw new Error("Invalid Agent ID");

    // We start a fresh generation for the specific agent, but we could pass history if needed.
    // For this demo, we treat it as a direct query to the specialist.
    const result = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
         // Ideally pass previous context here if we wanted multi-turn within one agent session
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: agentConfig.systemPrompt,
        temperature: 0.7, // Higher temp for more natural conversation
      }
    });

    return result.text || "I apologize, I cannot process that request at the moment.";

  } catch (error) {
    console.error(`Agent ${agentId} Error:`, error);
    return "I am currently experiencing high traffic and cannot answer. Please try again later.";
  }
}
