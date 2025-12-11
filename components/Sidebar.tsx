import React from 'react';
import { AGENTS } from '../constants';
import { AgentId } from '../types';

interface SidebarProps {
  activeAgentId: AgentId;
}

const Sidebar: React.FC<SidebarProps> = ({ activeAgentId }) => {
  return (
    <div className="w-full md:w-80 bg-white border-r border-gray-200 flex flex-col h-full hidden md:flex">
      <div className="p-6 border-b border-gray-100">
        <h1 className="text-xl font-bold text-gray-800 flex items-center gap-2">
          <span className="text-blue-600">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
              <path fillRule="evenodd" d="M12.963 2.286a.75.75 0 00-1.071-.136 9.742 9.742 0 00-3.539 6.177 7.547 7.547 0 01-1.705-1.715.75.75 0 00-1.152-.082A9 9 0 1015.68 4.534a7.46 7.46 0 01-2.717-2.248zM15.75 14.25a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" clipRule="evenodd" />
            </svg>
          </span>
          HospitalOps AI
        </h1>
        <p className="text-xs text-gray-500 mt-1">Intelligent Operations Center</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {Object.values(AGENTS).map((agent) => {
            const isActive = activeAgentId === agent.id;
            return (
                <div 
                    key={agent.id}
                    className={`p-3 rounded-lg border transition-all duration-200 ${
                        isActive 
                        ? `${agent.bgColor} ${agent.borderColor} shadow-sm` 
                        : 'bg-white border-transparent hover:bg-gray-50 text-gray-400 opacity-60'
                    }`}
                >
                    <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-md ${isActive ? agent.color + ' text-white' : 'bg-gray-200 text-gray-500'}`}>
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                             <path d={agent.icon} />
                           </svg>
                        </div>
                        <div>
                            <h3 className={`font-semibold text-sm ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>
                                {agent.name}
                            </h3>
                            <p className="text-xs mt-1 leading-relaxed">
                                {agent.description}
                            </p>
                        </div>
                    </div>
                    {isActive && (
                        <div className="mt-2 flex items-center gap-2">
                             <span className="relative flex h-2 w-2">
                                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${agent.color}`}></span>
                                <span className={`relative inline-flex rounded-full h-2 w-2 ${agent.color}`}></span>
                            </span>
                            <span className={`text-[10px] font-medium uppercase tracking-wider ${agent.textColor}`}>Active</span>
                        </div>
                    )}
                </div>
            )
        })}
      </div>

      <div className="p-4 border-t border-gray-100 bg-gray-50">
        <div className="text-xs text-gray-500 text-center">
            Powered by Gemini 2.5 Flash
        </div>
      </div>
    </div>
  );
};

export default Sidebar;