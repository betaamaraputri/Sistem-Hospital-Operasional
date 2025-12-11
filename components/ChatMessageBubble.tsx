import React from 'react';
import { ChatMessage, AgentId } from '../types';
import { AGENTS } from '../constants';
import ReactMarkdown from 'react-markdown';

interface ChatMessageBubbleProps {
  message: ChatMessage;
}

const ChatMessageBubble: React.FC<ChatMessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';

  if (isSystem) {
    return (
        <div className="flex justify-center my-4 animate-fadeIn">
            <div className="bg-gray-100 border border-gray-200 text-gray-600 px-4 py-1.5 rounded-full text-xs font-medium flex items-center gap-2 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                  <path fillRule="evenodd" d="M2.24 6.8a.75.75 0 001.06-.04l1.95-2.1 1.95 2.1a.75.75 0 101.1-1.02l-2.5-2.7a.75.75 0 00-1.1 0l-2.5 2.7a.75.75 0 00.04 1.06zm8 11.4a.75.75 0 001.06.04l1.95-2.1 1.95 2.1a.75.75 0 101.1-1.02l-2.5-2.7a.75.75 0 00-1.1 0l-2.5 2.7a.75.75 0 00.04 1.06z" clipRule="evenodd" />
                </svg>
                {message.text}
            </div>
        </div>
    );
  }

  const agent = message.agentId ? AGENTS[message.agentId] : AGENTS[AgentId.ORCHESTRATOR];
  const bubbleColor = isUser ? 'bg-blue-600 text-white' : 'bg-white text-gray-800 border border-gray-200 shadow-sm';
  
  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'} gap-3`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${isUser ? 'bg-gray-300' : agent.color}`}>
          {isUser ? (
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-gray-600">
               <path fillRule="evenodd" d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z" clipRule="evenodd" />
             </svg>
          ) : (
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-white">
                <path d={agent.icon} />
             </svg>
          )}
        </div>

        {/* Message Content */}
        <div className="flex flex-col">
            {!isUser && (
                <span className={`text-xs font-semibold mb-1 ml-1 ${agent.textColor}`}>
                    {agent.name}
                </span>
            )}
            <div className={`px-4 py-3 rounded-2xl ${bubbleColor} ${isUser ? 'rounded-tr-none' : 'rounded-tl-none'}`}>
              <div className="text-sm leading-relaxed markdown-body">
                <ReactMarkdown>{message.text}</ReactMarkdown>
              </div>
            </div>
            <span className={`text-[10px] text-gray-400 mt-1 ${isUser ? 'text-right mr-1' : 'ml-1'}`}>
                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
        </div>
      </div>
    </div>
  );
};

export default ChatMessageBubble;