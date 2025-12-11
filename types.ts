export enum AgentId {
  ORCHESTRATOR = 'ORCHESTRATOR',
  PATIENT_MANAGEMENT = 'PATIENT_MANAGEMENT',
  APPOINTMENT_SCHEDULING = 'APPOINTMENT_SCHEDULING',
  MEDICAL_RECORDS = 'MEDICAL_RECORDS',
  BILLING_INSURANCE = 'BILLING_INSURANCE',
}

export interface AgentConfig {
  id: AgentId;
  name: string;
  description: string;
  systemPrompt: string;
  color: string;
  icon: string; // SVG path d attribute or similar identifier
  textColor: string;
  bgColor: string;
  borderColor: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model' | 'system'; // 'system' used for routing logs
  text: string;
  agentId?: AgentId; // Which agent generated this message
  timestamp: Date;
}

export interface RoutingResult {
  targetAgentId: AgentId;
  reasoning?: string;
}
