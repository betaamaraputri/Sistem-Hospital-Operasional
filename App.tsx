import React, { useState, useRef, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import Sidebar from './components/Sidebar';
import ChatMessageBubble from './components/ChatMessageBubble';
import { AgentId, ChatMessage } from './types';
import { AGENTS } from './constants';
import { processOrchestratorRequest, generateAgentResponse } from './services/geminiService';

const App: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'model',
      text: "Hello, I am the Hospital Operations Orchestrator. How can I assist you today? I can help with Patient Management, Appointments, Records, or Billing.",
      agentId: AgentId.ORCHESTRATOR,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeAgentId, setActiveAgentId] = useState<AgentId>(AgentId.ORCHESTRATOR);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isProcessing) return;

    const userText = inputValue.trim();
    setInputValue('');
    setIsProcessing(true);

    // 1. Add User Message
    const userMsg: ChatMessage = {
      id: uuidv4(),
      role: 'user',
      text: userText,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMsg]);

    try {
      // 2. Call Orchestrator
      // We visually reset to Orchestrator initially when processing a new top-level request
      // unless we want to maintain sticky context. For this demo, we let Orchestrator decide every time.
      setActiveAgentId(AgentId.ORCHESTRATOR);

      const orchestrationResult = await processOrchestratorRequest(userText);

      if (orchestrationResult.type === 'RESPONSE') {
        // Direct response from Orchestrator (e.g., clarification)
        const orchestratorMsg: ChatMessage = {
          id: uuidv4(),
          role: 'model',
          text: orchestrationResult.text || "I didn't understand that.",
          agentId: AgentId.ORCHESTRATOR,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, orchestratorMsg]);
      } else if (orchestrationResult.type === 'ROUTING' && orchestrationResult.targetAgent) {
        // 3. Routing Logic
        const targetAgent = orchestrationResult.targetAgent;
        const targetAgentConfig = AGENTS[targetAgent];

        // Add System Log Message for UX
        const systemLog: ChatMessage = {
          id: uuidv4(),
          role: 'system',
          text: `Routing request to ${targetAgentConfig.name}...`,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, systemLog]);
        setActiveAgentId(targetAgent);

        // 4. Generate Response from Sub-Agent
        // We pass the original user text to the specific agent
        const agentResponseText = await generateAgentResponse(targetAgent, userText);

        const agentMsg: ChatMessage = {
          id: uuidv4(),
          role: 'model',
          text: agentResponseText,
          agentId: targetAgent,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, agentMsg]);
      }

    } catch (error) {
      console.error("Error in chat loop:", error);
      const errorMsg: ChatMessage = {
        id: uuidv4(),
        role: 'system',
        text: "An error occurred while processing your request. Please check your connection or API key.",
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsProcessing(false);
      // Optional: Reset active agent to orchestrator after interaction? 
      // Keeping it on the last used agent is better UX for "sticky" feel visually, 
      // even if logic routes via Orchestrator each time.
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar for Desktop */}
      <Sidebar activeAgentId={activeAgentId} />

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col h-full relative">
        {/* Mobile Header */}
        <div className="md:hidden bg-white p-4 border-b border-gray-200 flex items-center justify-between shadow-sm z-10">
           <h1 className="font-bold text-gray-800">HospitalOps AI</h1>
           <span className={`text-xs px-2 py-1 rounded-full ${AGENTS[activeAgentId].bgColor} ${AGENTS[activeAgentId].textColor} border ${AGENTS[activeAgentId].borderColor}`}>
             {AGENTS[activeAgentId].name}
           </span>
        </div>

        {/* Chat Scroll Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 scrollbar-hide">
          <div className="max-w-3xl mx-auto">
            {messages.map(msg => (
              <ChatMessageBubble key={msg.id} message={msg} />
            ))}
            {isProcessing && (
              <div className="flex items-center gap-2 text-gray-400 text-sm ml-2 animate-pulse mb-4">
                 <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce"></div>
                 <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                 <div className="h-2 w-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                 <span>Processing...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-gray-200 p-4">
          <div className="max-w-3xl mx-auto relative">
            <div className="relative flex items-center">
                <div className="absolute left-3 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                        <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-2.625 6c-.54 0-.828.419-.936.634a1.96 1.96 0 00-.189.866c0 .298.059.605.189.866.108.215.395.634.936.634.54 0 .828-.419.936-.634.13-.26.189-.568.189-.866 0-.298-.059-.605-.189-.866-.108-.215-.395-.634-.936-.634zm4.314.634c.108-.215.395-.634.936-.634.54 0 .828.419.936.634.13.26.189.568.189.866 0 .298-.059.605-.189.866-.108.215-.395.634-.936.634-.54 0-.828-.419-.936-.634a1.96 1.96 0 01-.189-.866c0-.298.059-.605.189-.866zm2.023 6.828a.75.75 0 10-1.06-1.06 3.75 3.75 0 01-5.304 0 .75.75 0 00-1.06 1.06 5.25 5.25 0 007.424 0z" clipRule="evenodd" />
                    </svg>
                </div>
                <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={`Ask the Orchestrator (e.g., "Schedule an appointment" or "Check my bill")...`}
                className="w-full pl-12 pr-12 py-4 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-sm text-gray-700 placeholder-gray-400 transition-all"
                disabled={isProcessing}
                />
                <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isProcessing}
                className={`absolute right-3 p-2 rounded-lg transition-colors ${
                    !inputValue.trim() || isProcessing
                    ? 'text-gray-300 cursor-not-allowed'
                    : 'text-blue-600 hover:bg-blue-50'
                }`}
                >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                    <path d="M3.478 2.405a.75.75 0 00-.926.94l2.432 7.905H13.5a.75.75 0 010 1.5H4.984l-2.432 7.905a.75.75 0 00.926.94 60.519 60.519 0 0018.445-8.986.75.75 0 000-1.218A60.517 60.517 0 003.478 2.405z" />
                </svg>
                </button>
            </div>
            <div className="text-center mt-2">
                 <p className="text-[10px] text-gray-400">AI agents can make mistakes. Please verify important medical and financial information.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;