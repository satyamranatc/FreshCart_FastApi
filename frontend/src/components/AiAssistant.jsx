import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Sparkles, Settings, Send } from 'lucide-react';

export default function AiAssistant({
  isChatOpen,
  setIsChatOpen,
  chatMessages,
  chatInput,
  setChatInput,
  isChatLoading,
  isChatSettingsOpen,
  setIsChatSettingsOpen,
  tempApiKey,
  setTempApiKey,
  handleSendMessage,
  handleSaveApiKey,
  chatEndRef
}) {
  return (
    <>
      {/* Floating Action Button */}
      <button 
        className="ai-bot-float-btn"
        onClick={() => setIsChatOpen(!isChatOpen)}
        title="Recipe & Health Assistant"
      >
        {isChatOpen ? <X size={24} /> : <Bot size={28} />}
      </button>

      {/* Expandable Chat Panel */}
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
            className="ai-bot-panel"
          >
            {/* Chat Header */}
            <div className="ai-chat-header">
              <div className="ai-chat-title-group">
                <Sparkles size={20} style={{ color: 'var(--accent)' }} />
                <div>
                  <div className="ai-chat-title">FreshCart AI Chef</div>
                  <div className="ai-chat-subtitle">Recipes & Health Plans</div>
                </div>
              </div>
              <div className="ai-chat-header-actions">
                <button 
                  className="ai-chat-header-btn" 
                  onClick={() => setIsChatSettingsOpen(!isChatSettingsOpen)}
                  title="API Key Settings"
                >
                  <Settings size={18} />
                </button>
                <button 
                  className="ai-chat-header-btn" 
                  onClick={() => setIsChatOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* API Settings Panel */}
            <AnimatePresence>
              {isChatSettingsOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="ai-settings-panel"
                >
                  <div className="ai-settings-title">OpenRouter API Configuration</div>
                  <div className="ai-settings-row">
                    <input
                      type="password"
                      placeholder="sk-or-..."
                      className="ai-settings-input"
                      value={tempApiKey}
                      onChange={(e) => setTempApiKey(e.target.value)}
                    />
                    <button className="ai-settings-save-btn" onClick={handleSaveApiKey}>
                      Save
                    </button>
                  </div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                    Key is saved locally in your browser's localStorage.
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Chat Message Area */}
            <div className="ai-chat-body">
              {chatMessages.map((msg, index) => (
                <div key={index} className={`ai-message ${msg.role}`}>
                  <div className="ai-message-markdown">
                    {msg.content.split('\n').map((paragraph, pIdx) => {
                      let formatted = paragraph;
                      const boldRegex = /\*\*(.*?)\*\*/g;
                      const matches = [...paragraph.matchAll(boldRegex)];
                      
                      if (matches.length > 0) {
                        const parts = [];
                        let lastIdx = 0;
                        matches.forEach((match, mIdx) => {
                          parts.push(paragraph.substring(lastIdx, match.index));
                          parts.push(<strong key={mIdx}>{match[1]}</strong>);
                          lastIdx = match.index + match[0].length;
                        });
                        parts.push(paragraph.substring(lastIdx));
                        return <p key={pIdx}>{parts}</p>;
                      }
                      
                      return <p key={pIdx}>{paragraph}</p>;
                    })}
                  </div>
                </div>
              ))}

              {isChatLoading && (
                <div className="ai-message assistant">
                  <div className="ai-typing-indicator">
                    <div className="ai-typing-dot" />
                    <div className="ai-typing-dot" />
                    <div className="ai-typing-dot" />
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />

              {/* Action Chips */}
              {!isChatLoading && chatMessages.length === 1 && (
                <div className="ai-chip-container">
                  <button className="ai-chip" onClick={() => handleSendMessage("Suggest a fresh salad recipe using spinach 🥗")}>
                    🥗 Spinach Salad Recipe
                  </button>
                  <button className="ai-chip" onClick={() => handleSendMessage("Healthy breakfast ideas with eggs 🍳")}>
                    🍳 Eggs Breakfast Ideas
                  </button>
                  <button className="ai-chip" onClick={() => handleSendMessage("What can I cook with the ingredients in my shopping cart? 🛒")}>
                    🛒 Cart Recipe Suggestion
                  </button>
                  <button className="ai-chip" onClick={() => handleSendMessage("Suggest a healthy meal plan for weight loss 📈")}>
                    💪 Health Diet Plan
                  </button>
                </div>
              )}
            </div>

            {/* Chat Input Bar */}
            <div className="ai-chat-input-container">
              <input
                type="text"
                placeholder="Ask for recipe or health advice..."
                className="ai-chat-input"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
              />
              <button 
                className="ai-chat-send-btn"
                onClick={() => handleSendMessage()}
              >
                <Send size={16} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
