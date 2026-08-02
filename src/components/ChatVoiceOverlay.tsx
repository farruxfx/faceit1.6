import React, { useState } from 'react';
import { MessageSquare, Mic, MicOff, Send, Volume2, X, ChevronUp, ChevronDown, Smile } from 'lucide-react';

export const ChatVoiceOverlay: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, sender: 'f0rest', text: 'Rush B via Tunnels on de_dust2, flash high!', time: '12:31' },
    { id: 2, sender: 'SpawN', text: 'Covering Middle AWP angle.', time: '12:32' },
    { id: 3, sender: 'NEO', text: 'Good luck have fun!', time: '12:33' },
  ]);
  const [inputMsg, setInputMsg] = useState('');

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;

    setMessages([...messages, {
      id: Date.now(),
      sender: 'f0rest (YOU)',
      text: inputMsg,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }]);
    setInputMsg('');
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 font-mono">
      {isOpen ? (
        <div className="w-80 sm:w-96 rounded-xl bg-[#0F1116] border border-white/10 shadow-2xl p-4 backdrop-blur-2xl space-y-3">
          
          {/* Header */}
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <div className="flex items-center gap-2 text-xs font-bold text-white">
              <MessageSquare className="w-4 h-4 text-[#FF6321]" />
              <span>PARTY & MATCH CHAT</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsMicMuted(!isMicMuted)}
                className={`p-1.5 rounded transition-all cursor-pointer ${
                  isMicMuted ? 'bg-[#FF4B4B]/20 text-[#FF4B4B]' : 'bg-[#00FF88]/20 text-[#00FF88]'
                }`}
                title={isMicMuted ? 'Mic Muted' : 'Push-to-Talk Active'}
              >
                {isMicMuted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
              </button>

              <button onClick={() => setIsOpen(false)} className="text-white/40 hover:text-white p-1 cursor-pointer">
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="h-48 overflow-y-auto space-y-2 pr-1 text-xs">
            {messages.map((m) => (
              <div key={m.id} className="p-2 rounded bg-black/50 border border-white/10">
                <div className="flex items-center justify-between text-[10px] text-white/40 mb-0.5">
                  <span className="font-bold text-[#FF6321]">{m.sender}</span>
                  <span>{m.time}</span>
                </div>
                <p className="text-white">{m.text}</p>
              </div>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="flex gap-2">
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder="Team callout or chat..."
              className="flex-1 px-3 py-1.5 rounded bg-black border border-white/10 text-xs text-white placeholder-white/40 focus:outline-none focus:border-[#FF6321]"
            />
            <button type="submit" className="px-3 py-1.5 rounded bg-[#FF6321] hover:bg-[#ff7b44] text-black font-bold text-xs cursor-pointer flex items-center justify-center">
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>

        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-full bg-[#0F1116] border border-[#FF6321]/40 text-white shadow-2xl hover:border-[#FF6321] transition-all text-xs font-bold cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 text-[#FF6321]" />
          <span>MATCH CHAT</span>
          <span className="w-2 h-2 rounded-full bg-[#00FF88] animate-ping" />
        </button>
      )}
    </div>
  );
};
