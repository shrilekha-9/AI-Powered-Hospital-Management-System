function renderAiAssistant() {
    return `
        <div class="glass-card" style="margin-top: 1.5rem;">
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--primary-color); color: white; display: flex; align-items: center; justify-content: center; font-size: 1.2rem;">
                    <i class="fas fa-robot"></i>
                </div>
                <div>
                    <h3 style="margin-bottom: 0;" class="text-gradient-premium">AI Health Assistant</h3>
                    <p class="text-secondary" style="font-size: 0.85rem; margin: 0;">Powered by IntelliCare AI</p>
                </div>
            </div>
            
            <div class="chat-container">
                <div class="chat-messages" id="ai-chat-messages">
                    <div class="chat-bubble bot">
                        Hello! I'm your IntelliCare AI Assistant. How can I help you today? You can describe your symptoms, ask about your medications, or request diet plans.
                    </div>
                </div>
                
                <div class="chat-input-area">
                    <button class="btn-premium-outline" title="Voice Input (Mock)"><i class="fas fa-microphone"></i></button>
                    <button class="btn-premium-outline" title="Upload Report (Mock)"><i class="fas fa-paperclip"></i></button>
                    <input type="text" id="ai-chat-input" class="premium-input" placeholder="Type your health concern here..." onkeypress="handleAiChatEnter(event)">
                    <button class="btn-premium" onclick="sendAiChatMessage()"><i class="fas fa-paper-plane"></i></button>
                </div>
            </div>
        </div>
    `;
}

window.handleAiChatEnter = function(e) {
    if(e.key === 'Enter') sendAiChatMessage();
}

window.sendAiChatMessage = async function() {
    const input = document.getElementById('ai-chat-input');
    const msg = input.value.trim();
    if(!msg) return;
    
    const container = document.getElementById('ai-chat-messages');
    
    // Append user msg
    container.innerHTML += `<div class="chat-bubble user">${msg}</div>`;
    input.value = '';
    
    // Scroll to bottom
    container.scrollTop = container.scrollHeight;
    
    // Append typing indicator
    const typingId = 'typing-' + Date.now();
    container.innerHTML += `<div class="chat-bubble bot" id="${typingId}">Thinking <i class="fas fa-spinner fa-spin"></i></div>`;
    container.scrollTop = container.scrollHeight;
    
    try {
        const data = await window.api.request('/ai/health-assistant', {
            method: 'POST',
            body: JSON.stringify({ message: msg })
        });
        
        document.getElementById(typingId).remove();
        
        let botReply = data.response;
        
        if(data.emergencyDetection) {
            botReply = `<div style="color: var(--danger); font-weight: bold;"><i class="fas fa-exclamation-triangle"></i> EMERGENCY DETECTED</div>` + botReply;
        }
        
        botReply += `<div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 5px; text-align: right;">Confidence: ${data.confidenceScore}%</div>`;
        
        container.innerHTML += `<div class="chat-bubble bot">${botReply}</div>`;
    } catch(e) {
        document.getElementById(typingId).remove();
        container.innerHTML += `<div class="chat-bubble bot" style="color: var(--danger);">Sorry, I'm having trouble connecting right now.</div>`;
    }
    
    container.scrollTop = container.scrollHeight;
}
