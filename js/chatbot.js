/**
 * ARK-UP CHATBOT
 * Intelligent virtual assistant with AI integration
 */

class ArkUpChatbot {
  constructor(config = {}) {
    this.config = {
      apiEndpoint: config.apiEndpoint || null,
      apiKey: config.apiKey || null,
      useAI: config.useAI || false,
      welcomeMessage: config.welcomeMessage || '¡Hola! Soy el asistente virtual de Ark-Up. ¿En qué puedo ayudarte hoy?',
      whatsappNumber: config.whatsappNumber || '573001234567',
      ...config
    };
    
    this.messages = [];
    this.isOpen = false;
    this.isTyping = false;
    
    this.init();
  }
  
  init() {
    this.createChatbotHTML();
    this.attachEventListeners();
    this.addMessage(this.config.welcomeMessage, 'bot');
  }
  
  createChatbotHTML() {
    const chatbotHTML = `
      <div class="chatbot-container" id="chatbot">
        <!-- Chat Toggle Button -->
        <button class="chatbot-toggle" id="chatbotToggle" aria-label="Abrir chat">
          <svg class="icon-chat" xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
          <svg class="icon-close" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
          </svg>
          <span class="notification-dot"></span>
        </button>
        
        <!-- Chat Window -->
        <div class="chatbot-window" id="chatbotWindow">
          <!-- Header -->
          <div class="chatbot-header">
            <div class="chatbot-avatar">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>
              </svg>
            </div>
            <div class="chatbot-info">
              <h4>Asistente Ark-Up</h4>
              <span class="status">
                <span class="status-dot"></span>
                En línea
              </span>
            </div>
            <button class="chatbot-close" id="chatbotClose" aria-label="Cerrar chat">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
              </svg>
            </button>
          </div>
          
          <!-- Messages Area -->
          <div class="chatbot-messages" id="chatbotMessages"></div>
          
          <!-- Quick Replies -->
          <div class="chatbot-quick-replies" id="quickReplies">
            <button data-message="¿Qué cursos ofrecen?">¿Qué cursos ofrecen?</button>
            <button data-message="¿Cuáles son los precios?">¿Cuáles son los precios?</button>
            <button data-message="¿Para qué edades?">¿Para qué edades?</button>
            <button data-message="¿Cómo me inscribo?">¿Cómo me inscribo?</button>
          </div>
          
          <!-- Input Area -->
          <div class="chatbot-input-area">
            <form class="chatbot-form" id="chatbotForm">
              <input 
                type="text" 
                id="chatbotInput" 
                placeholder="Escribe tu mensaje..." 
                autocomplete="off"
              />
              <button type="submit" id="chatbotSend" aria-label="Enviar mensaje">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="m22 2-7 20-4-9-9-4 20-7z"/>
                </svg>
              </button>
            </form>
            <a href="https://wa.me/${this.config.whatsappNumber}" target="_blank" class="chatbot-whatsapp" rel="noopener noreferrer">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Hablar por WhatsApp
            </a>
          </div>
        </div>
      </div>
    `;
    
    // Insert chatbot into page
    const div = document.createElement('div');
    div.innerHTML = chatbotHTML;
    document.body.appendChild(div.firstElementChild);
    
    // Add chatbot styles
    this.addChatbotStyles();
  }
  
  addChatbotStyles() {
    const styles = document.createElement('style');
    styles.textContent = `
      /* Chatbot Container */
      .chatbot-container {
        position: fixed;
        bottom: 24px;
        right: 24px;
        z-index: 9999;
        font-family: var(--font-primary, 'Inter', sans-serif);
      }
      
      /* Chatbot Toggle Button */
      .chatbot-toggle {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: linear-gradient(135deg, #1e40af, #0ea5e9);
        border: none;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 20px rgba(30, 64, 175, 0.4);
        transition: all 0.3s ease;
        position: relative;
      }
      
      .chatbot-toggle:hover {
        transform: scale(1.05);
        box-shadow: 0 6px 25px rgba(30, 64, 175, 0.5);
      }
      
      .chatbot-toggle svg {
        color: white;
        transition: all 0.3s ease;
      }
      
      .chatbot-toggle .icon-chat {
        display: block;
      }
      
      .chatbot-toggle .icon-close {
        display: none;
      }
      
      .chatbot-toggle.active .icon-chat {
        display: none;
      }
      
      .chatbot-toggle.active .icon-close {
        display: block;
      }
      
      .notification-dot {
        position: absolute;
        top: 0;
        right: 0;
        width: 14px;
        height: 14px;
        background: #ef4444;
        border-radius: 50%;
        border: 2px solid white;
        animation: pulse 2s infinite;
      }
      
      .chatbot-toggle.active .notification-dot {
        display: none;
      }
      
      @keyframes pulse {
        0%, 100% { transform: scale(1); opacity: 1; }
        50% { transform: scale(1.2); opacity: 0.8; }
      }
      
      /* Chatbot Window */
      .chatbot-window {
        position: absolute;
        bottom: 80px;
        right: 0;
        width: 380px;
        max-width: calc(100vw - 48px);
        height: 550px;
        background: white;
        border-radius: 20px;
        box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        opacity: 0;
        visibility: hidden;
        transform: translateY(20px) scale(0.95);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }
      
      .chatbot-window.active {
        opacity: 1;
        visibility: visible;
        transform: translateY(0) scale(1);
      }
      
      /* Chatbot Header */
      .chatbot-header {
        background: linear-gradient(135deg, #1e40af, #1e3a8a);
        padding: 16px 20px;
        display: flex;
        align-items: center;
        gap: 12px;
      }
      
      .chatbot-avatar {
        width: 44px;
        height: 44px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      
      .chatbot-avatar svg {
        color: white;
      }
      
      .chatbot-info {
        flex: 1;
      }
      
      .chatbot-info h4 {
        color: white;
        font-size: 16px;
        font-weight: 600;
        margin: 0;
      }
      
      .chatbot-info .status {
        color: rgba(255, 255, 255, 0.7);
        font-size: 12px;
        display: flex;
        align-items: center;
        gap: 6px;
      }
      
      .status-dot {
        width: 8px;
        height: 8px;
        background: #10b981;
        border-radius: 50%;
        animation: blink 2s infinite;
      }
      
      @keyframes blink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.5; }
      }
      
      .chatbot-close {
        width: 32px;
        height: 32px;
        background: rgba(255, 255, 255, 0.1);
        border: none;
        border-radius: 8px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
      }
      
      .chatbot-close:hover {
        background: rgba(255, 255, 255, 0.2);
      }
      
      .chatbot-close svg {
        color: white;
      }
      
      /* Messages Area */
      .chatbot-messages {
        flex: 1;
        overflow-y: auto;
        padding: 20px;
        background: #f8fafc;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      
      .chatbot-messages::-webkit-scrollbar {
        width: 6px;
      }
      
      .chatbot-messages::-webkit-scrollbar-track {
        background: transparent;
      }
      
      .chatbot-messages::-webkit-scrollbar-thumb {
        background: #cbd5e1;
        border-radius: 3px;
      }
      
      /* Message Bubbles */
      .message {
        display: flex;
        gap: 10px;
        max-width: 85%;
        animation: messageSlide 0.3s ease;
      }
      
      @keyframes messageSlide {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
      
      .message.user {
        align-self: flex-end;
        flex-direction: row-reverse;
      }
      
      .message-avatar {
        width: 32px;
        height: 32px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
      
      .message.bot .message-avatar {
        background: linear-gradient(135deg, #1e40af, #0ea5e9);
      }
      
      .message.user .message-avatar {
        background: #e2e8f0;
      }
      
      .message-avatar svg {
        width: 16px;
        height: 16px;
        color: white;
      }
      
      .message.user .message-avatar svg {
        color: #64748b;
      }
      
      .message-content {
        padding: 12px 16px;
        border-radius: 16px;
        font-size: 14px;
        line-height: 1.5;
      }
      
      .message.bot .message-content {
        background: white;
        color: #334155;
        border-bottom-left-radius: 4px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      }
      
      .message.user .message-content {
        background: linear-gradient(135deg, #1e40af, #1e3a8a);
        color: white;
        border-bottom-right-radius: 4px;
      }
      
      .message-time {
        font-size: 11px;
        color: #94a3b8;
        margin-top: 4px;
        text-align: right;
      }
      
      /* Typing Indicator */
      .typing-indicator {
        display: flex;
        gap: 4px;
        padding: 16px;
        background: white;
        border-radius: 16px;
        border-bottom-left-radius: 4px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
        width: fit-content;
      }
      
      .typing-indicator span {
        width: 8px;
        height: 8px;
        background: #cbd5e1;
        border-radius: 50%;
        animation: typingBounce 1.4s infinite ease-in-out both;
      }
      
      .typing-indicator span:nth-child(1) { animation-delay: -0.32s; }
      .typing-indicator span:nth-child(2) { animation-delay: -0.16s; }
      
      @keyframes typingBounce {
        0%, 80%, 100% { transform: scale(0.6); }
        40% { transform: scale(1); }
      }
      
      /* Quick Replies */
      .chatbot-quick-replies {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        padding: 12px 20px;
        background: #f8fafc;
        border-top: 1px solid #e2e8f0;
      }
      
      .chatbot-quick-replies button {
        padding: 8px 14px;
        background: white;
        border: 1px solid #e2e8f0;
        border-radius: 20px;
        font-size: 12px;
        color: #475569;
        cursor: pointer;
        transition: all 0.2s ease;
        white-space: nowrap;
      }
      
      .chatbot-quick-replies button:hover {
        background: #1e40af;
        color: white;
        border-color: #1e40af;
      }
      
      /* Input Area */
      .chatbot-input-area {
        padding: 16px 20px;
        background: white;
        border-top: 1px solid #e2e8f0;
      }
      
      .chatbot-form {
        display: flex;
        gap: 10px;
        margin-bottom: 10px;
      }
      
      .chatbot-form input {
        flex: 1;
        padding: 12px 16px;
        border: 1px solid #e2e8f0;
        border-radius: 12px;
        font-size: 14px;
        outline: none;
        transition: all 0.2s ease;
      }
      
      .chatbot-form input:focus {
        border-color: #1e40af;
        box-shadow: 0 0 0 3px rgba(30, 64, 175, 0.1);
      }
      
      .chatbot-form button {
        width: 44px;
        height: 44px;
        background: linear-gradient(135deg, #1e40af, #1e3a8a);
        border: none;
        border-radius: 12px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.2s ease;
      }
      
      .chatbot-form button:hover {
        transform: scale(1.05);
        box-shadow: 0 4px 12px rgba(30, 64, 175, 0.3);
      }
      
      .chatbot-form button svg {
        color: white;
      }
      
      /* WhatsApp Link */
      .chatbot-whatsapp {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 10px;
        background: #f0fdf4;
        border-radius: 10px;
        font-size: 13px;
        color: #16a34a;
        font-weight: 500;
        transition: all 0.2s ease;
      }
      
      .chatbot-whatsapp:hover {
        background: #dcfce7;
      }
      
      .chatbot-whatsapp svg {
        color: #25d366;
      }
      
      /* Mobile Responsive */
      @media (max-width: 480px) {
        .chatbot-container {
          bottom: 16px;
          right: 16px;
        }
        
        .chatbot-toggle {
          width: 52px;
          height: 52px;
        }
        
        .chatbot-window {
          position: fixed;
          bottom: 80px;
          right: 16px;
          left: 16px;
          width: auto;
          height: calc(100vh - 120px);
          max-height: 500px;
        }
      }
    `;
    document.head.appendChild(styles);
  }
  
  attachEventListeners() {
    const toggle = document.getElementById('chatbotToggle');
    const close = document.getElementById('chatbotClose');
    const window_ = document.getElementById('chatbotWindow');
    const form = document.getElementById('chatbotForm');
    const input = document.getElementById('chatbotInput');
    const quickReplies = document.getElementById('quickReplies');
    
    // Toggle chat
    toggle?.addEventListener('click', () => this.toggle());
    close?.addEventListener('click', () => this.close());
    
    // Send message
    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const message = input.value.trim();
      if (message) {
        this.handleUserMessage(message);
        input.value = '';
      }
    });
    
    // Quick replies
    quickReplies?.addEventListener('click', (e) => {
      if (e.target.tagName === 'BUTTON') {
        const message = e.target.dataset.message;
        this.handleUserMessage(message);
      }
    });
    
    // Close on outside click
    document.addEventListener('click', (e) => {
      const chatbot = document.getElementById('chatbot');
      if (this.isOpen && chatbot && !chatbot.contains(e.target)) {
        this.close();
      }
    });
  }
  
  toggle() {
    this.isOpen = !this.isOpen;
    const window_ = document.getElementById('chatbotWindow');
    const toggle = document.getElementById('chatbotToggle');
    
    window_?.classList.toggle('active', this.isOpen);
    toggle?.classList.toggle('active', this.isOpen);
    
    if (this.isOpen) {
      this.scrollToBottom();
      document.getElementById('chatbotInput')?.focus();
    }
  }
  
  open() {
    this.isOpen = true;
    document.getElementById('chatbotWindow')?.classList.add('active');
    document.getElementById('chatbotToggle')?.classList.add('active');
    this.scrollToBottom();
  }
  
  close() {
    this.isOpen = false;
    document.getElementById('chatbotWindow')?.classList.remove('active');
    document.getElementById('chatbotToggle')?.classList.remove('active');
  }
  
  async handleUserMessage(message) {
    // Add user message
    this.addMessage(message, 'user');
    
    // Show typing indicator
    this.showTyping();
    
    // Get bot response
    const response = await this.getBotResponse(message);
    
    // Hide typing and add response
    this.hideTyping();
    this.addMessage(response, 'bot');
  }
  
  async getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Check for AI integration
    if (this.config.useAI && this.config.apiEndpoint) {
      try {
        const response = await fetch(this.config.apiEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.config.apiKey}`
          },
          body: JSON.stringify({
            message: message,
            context: 'Ark-Up Educación Financiera'
          })
        });
        
        if (response.ok) {
          const data = await response.json();
          return data.response || data.message || data.choices?.[0]?.message?.content;
        }
      } catch (error) {
        console.error('AI API Error:', error);
      }
    }
    
    // Default responses
    const responses = {
      'cursos': 'Ofrecemos 4 cursos principales:\n\n1. **Finanzas Personales** - Desde 3 años\n2. **Comunicación Efectiva** - Desde 10 años\n3. **Creación de Hábitos/Disciplina** - Desde 6 años\n4. **Liderazgo** - Desde 10 años\n\n¿Te gustaría saber más sobre alguno en específico?',
      
      'precios': 'Nuestros precios varían según el curso y modalidad.\n\n✅ **30% de descuento** al tomar el plan completo\n✅ **Diagnóstico gratuito** para grupos de más de 10 niños\n✅ Precios especiales para empresas y colegios\n\nContáctanos para una cotización personalizada.',
      
      'edades': 'Tenemos cursos para todas las edades:\n\n👶 **Niños:** 3-9 años\n🧑 **Jóvenes:** 10-17 años\n👨 **Adultos:** 18+ años\n\nCada curso está adaptado al nivel de desarrollo del participante.',
      
      'inscribo': 'Puedes inscribirte de varias formas:\n\n1. **Formulario web:** Ve a la página de Inscripción\n2. **Email:** Escríbenos a dnavarro@ark-up.com\n3. **WhatsApp:** +57 300 123 4567\n4. **Teléfono:** Llámanos directamente\n\n¿Cuál prefieres?',
      
      'contacto': 'Puedes contactarnos por:\n\n📧 **Email:** dnavarro@ark-up.com\n📱 **WhatsApp:** +57 300 123 4567\n📍 **Ubicación:** Bogotá, Colombia\n🕐 **Horario:** Lunes a Viernes, 8am - 6pm',
      
      'horarios': 'Ofrecemos horarios flexibles:\n\n📅 **Lunes a Viernes:** 8am - 6pm\n🎥 **Modalidad virtual** disponible\n🏫 **Modalidad presencial** en Bogotá\n\nPara grupos empresariales o escolares, coordinamos horarios personalizados.',
      
      'empresas': 'Tenemos programas especiales para empresas:\n\n✅ Capacitación financiera para empleados\n✅ Talleres de habilidades blandas\n✅ Programas personalizados según necesidades\n✅ Descuentos por volumen\n\nContáctanos para una propuesta a tu medida.',
      
      'colegios': 'Trabajamos con instituciones educativas:\n\n✅ Programas adaptados al PEI\n✅ Formación para docentes\n✅ Talleres para estudiantes\n✅ Material didáctico incluido\n\nSolicita una presentación sin compromiso.',
      
      'default': 'Gracias por tu mensaje. Para darte una mejor atención, ¿podrías indicarme sobre qué tema necesitas información?\n\n• Cursos disponibles\n• Precios y descuentos\n• Edades y niveles\n• Inscripción\n• Contacto directo'
    };
    
    // Check keywords
    for (const [keyword, response] of Object.entries(responses)) {
      if (lowerMessage.includes(keyword)) {
        return response;
      }
    }
    
    // Greetings
    if (/hola|buenos|buenas|hey|hi|hello/.test(lowerMessage)) {
      return '¡Hola! 👋 Bienvenido a Ark-Up. Soy tu asistente virtual y estoy aquí para ayudarte.\n\nPuedo informarte sobre:\n• Nuestros cursos\n• Precios y promociones\n• Proceso de inscripción\n• O resolver cualquier duda que tengas\n\n¿En qué puedo ayudarte?';
    }
    
    // Gratitude
    if (/gracias|gracias|thank/.test(lowerMessage)) {
      return '¡De nada! 😊 Estoy aquí para lo que necesites. ¿Hay algo más en lo que pueda ayudarte?';
    }
    
    // Goodbye
    if (/adios|chao|bye|hasta luego|nos vemos/.test(lowerMessage)) {
      return '¡Hasta luego! 👋 Gracias por contactarnos. Si tienes más preguntas, no dudes en volver. ¡Que tengas un excelente día!';
    }
    
    return responses.default;
  }
  
  addMessage(text, sender) {
    const messagesContainer = document.getElementById('chatbotMessages');
    if (!messagesContainer) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const time = new Date().toLocaleTimeString('es', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
    
    // Convert markdown-style formatting
    const formattedText = text
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
    
    messageDiv.innerHTML = `
      <div class="message-avatar">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          ${sender === 'bot' 
            ? '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>'
            : '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'
          }
        </svg>
      </div>
      <div>
        <div class="message-content">${formattedText}</div>
        <div class="message-time">${time}</div>
      </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    this.scrollToBottom();
    
    // Store message
    this.messages.push({ text, sender, time });
  }
  
  showTyping() {
    const messagesContainer = document.getElementById('chatbotMessages');
    if (!messagesContainer) return;
    
    const typingDiv = document.createElement('div');
    typingDiv.className = 'typing-indicator';
    typingDiv.id = 'typingIndicator';
    typingDiv.innerHTML = '<span></span><span></span><span></span>';
    
    messagesContainer.appendChild(typingDiv);
    this.scrollToBottom();
  }
  
  hideTyping() {
    const typingIndicator = document.getElementById('typingIndicator');
    if (typingIndicator) {
      typingIndicator.remove();
    }
  }
  
  scrollToBottom() {
    const messagesContainer = document.getElementById('chatbotMessages');
    if (messagesContainer) {
      messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
  }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
  // Load config from external file if available
  let config = {};
  
  if (typeof CHATBOT_CONFIG !== 'undefined') {
    config = CHATBOT_CONFIG;
  }
  
  // Create global chatbot instance
  window.arkUpChatbot = new ArkUpChatbot(config);
});
