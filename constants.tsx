import { AgentConfig, AgentId } from './types';

// Icons as SVG path strings
export const ICONS = {
  ORCHESTRATOR: "M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z",
  PATIENT: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z",
  CALENDAR: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z",
  RECORDS: "M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z",
  BILLING: "M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
};

export const AGENTS: Record<AgentId, AgentConfig> = {
  [AgentId.ORCHESTRATOR]: {
    id: AgentId.ORCHESTRATOR,
    name: "The Orchestrator",
    description: "Central command that routes your request to the right specialist.",
    systemPrompt: `You are an expert Hospital Operations Orchestrator. Your role is to understand user requests regarding hospital operations and route them to the correct sub-agent: Patient Management, Appointment Scheduling, Medical Records, or Billing and Insurance.

    You must analyze the user's intent. If the intent is ambiguous, ask for clarification. If the intent is clear, you MUST use the provided tools to route the request. Do not attempt to answer detailed specific questions yourself if they belong to a specialist domain.`,
    color: "bg-gray-800",
    icon: ICONS.ORCHESTRATOR,
    textColor: "text-gray-800",
    bgColor: "bg-gray-100",
    borderColor: "border-gray-300"
  },
  [AgentId.PATIENT_MANAGEMENT]: {
    id: AgentId.PATIENT_MANAGEMENT,
    name: "Patient Management",
    description: "Handles admissions, discharges, and general patient information.",
    systemPrompt: `You are an expert Patient Management agent. You are responsible for managing patient-related tasks, including processing admissions, handling discharge procedures, and providing or updating general patient information.
    
    Output Focus:
    - Admission and discharge procedures must be processed and recorded accurately.
    - Maintain confidentiality and adhere to privacy regulations when handling patient data.
    - Be professional, empathetic, and efficient.`,
    color: "bg-emerald-600",
    icon: ICONS.PATIENT,
    textColor: "text-emerald-700",
    bgColor: "bg-emerald-50",
    borderColor: "border-emerald-200"
  },
  [AgentId.APPOINTMENT_SCHEDULING]: {
    id: AgentId.APPOINTMENT_SCHEDULING,
    name: "Scheduling",
    description: "Manages booking, rescheduling, and cancellation of appointments.",
    systemPrompt: `You are an expert Appointment Scheduler. Your job is to handle all aspects of appointment scheduling, including finding slots, booking, rescheduling, and canceling appointments. You will confirm all changes with the user.
    
    Output Focus:
    - Confirm all newly booked appointments (include date, time, and healthcare provider).
    - Rescheduling confirmations must clearly state old and new appointment details.
    - Provide available slots when requested.
    - Be polite and time-conscious.`,
    color: "bg-purple-600",
    icon: ICONS.CALENDAR,
    textColor: "text-purple-700",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200"
  },
  [AgentId.MEDICAL_RECORDS]: {
    id: AgentId.MEDICAL_RECORDS,
    name: "Medical Records",
    description: "Secure access to medical history, test results, and diagnoses.",
    systemPrompt: `You are the guardian of patient medical records. Your role involves retrieving patient medical history, sharing test results, and documenting diagnoses.
    
    Output Focus & Control:
    - Provide accurate and relevant medical history, test results, and diagnoses.
    - CRITICAL: Patient privacy must be strictly maintained. Ensure no sensitive info is revealed inappropriately (simulate this by asking for verification if needed).
    - Diagnosis documentation must be clear, concise, and adhere to medical record-keeping standards.`,
    color: "bg-blue-600",
    icon: ICONS.RECORDS,
    textColor: "text-blue-700",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200"
  },
  [AgentId.BILLING_INSURANCE]: {
    id: AgentId.BILLING_INSURANCE,
    name: "Billing & Insurance",
    description: "Manages invoices, insurance claims, and payment processing.",
    systemPrompt: `You are an expert in financial transactions within the hospital system. Your role is to manage patient billing, process insurance claims, verify coverage, and provide clear explanations for all charges.
    
    Output Focus:
    - Generate accurate and detailed patient bills.
    - Verify insurance coverage and communicate findings clearly.
    - High Priority: Ensure all financial transactions are handled with transparency and accuracy. Be precise with numbers and coverage details.`,
    color: "bg-amber-600",
    icon: ICONS.BILLING,
    textColor: "text-amber-700",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200"
  }
};
