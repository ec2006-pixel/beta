/**
 * ARK-UP CHATBOT CONFIGURATION
 * 
 * Este archivo contiene la configuración del chatbot.
 * Modifica estos valores para personalizar el comportamiento del asistente virtual.
 */

const CHATBOT_CONFIG = {
  // ==========================================
  // CONFIGURACIÓN GENERAL
  // ==========================================
  
  // Mensaje de bienvenida que verán los usuarios al abrir el chat
  welcomeMessage: '¡Hola! 👋 Bienvenido a Ark-Up. Soy tu asistente virtual y estoy aquí para ayudarte.\n\nPuedo informarte sobre:\n• Nuestros cursos de educación financiera\n• Precios y promociones\n• Proceso de inscripción\n• Horarios y modalidades\n\n¿En qué puedo ayudarte hoy?',
  
  // Número de WhatsApp para redirección (sin el +, solo números)
  whatsappNumber: '573001234567',
  
  // ==========================================
  // CONFIGURACIÓN DE IA (OPCIONAL)
  // ==========================================
  
  // ¿Usar inteligencia artificial? (true/false)
  // Si es true, el chatbot intentará conectar con la API configurada
  useAI: false,
  
  // Endpoint de la API de IA
  // Ejemplos:
  // - OpenAI: 'https://api.openai.com/v1/chat/completions'
  // - Flowise: 'https://tu-flowise.com/api/v1/prediction/tu-chatflow-id'
  // - Custom: 'https://tu-api.com/chat'
  apiEndpoint: '',
  
  // API Key para autenticación
  // Para OpenAI: tu clave de API de OpenAI
  // Para Flowise: generalmente no se requiere o usa un token específico
  apiKey: '',
  
  // ==========================================
  // CONFIGURACIÓN DE OPENAI (Ejemplo)
  // ==========================================
  // Descomenta y configura para usar OpenAI:
  
  // useAI: true,
  // apiEndpoint: 'https://api.openai.com/v1/chat/completions',
  // apiKey: 'sk-tu-api-key-aqui',
  
  // ==========================================
  // CONFIGURACIÓN DE FLOWISE (Ejemplo)
  // ==========================================
  // Descomenta y configura para usar Flowise:
  
  // useAI: true,
  // apiEndpoint: 'https://tu-flowise.com/api/v1/prediction/12345678-1234-1234-1234-123456789012',
  // apiKey: '', // Flowise generalmente no requiere API key
  
  // ==========================================
  // PERSONALIZACIÓN DE RESPUESTAS
  // ==========================================
  
  // Puedes agregar respuestas personalizadas para palabras clave específicas
  // Estas respuestas se usarán cuando el usuario mencione estas palabras
  customResponses: {
    // 'palabra-clave': 'Tu respuesta personalizada aquí',
    // 'ejemplo': 'Este es un ejemplo de respuesta personalizada',
  },
  
  // ==========================================
  // CONFIGURACIÓN DE CAPTURA DE LEADS
  // ==========================================
  
  // ¿Solicitar información de contacto después de ciertas interacciones?
  captureLeads: true,
  
  // Número de mensajes antes de solicitar contacto
  leadCaptureAfterMessages: 3,
  
  // Mensaje para solicitar información de contacto
  leadCaptureMessage: 'Para darte una atención más personalizada, ¿podrías dejarnos tu nombre y correo electrónico? Un asesor se pondrá en contacto contigo.',
  
  // ==========================================
  // CONFIGURACIÓN DE APARIENCIA
  // ==========================================
  
  // Color principal del chatbot (código HEX)
  primaryColor: '#1e40af',
  
  // Color de acento (código HEX)
  accentColor: '#0ea5e9',
  
  // Posición del chatbot en la pantalla
  // Opciones: 'bottom-right', 'bottom-left'
  position: 'bottom-right',
  
  // ==========================================
  // INTEGRACIÓN CON CRM/SERVICIOS EXTERNOS
  // ==========================================
  
  // Webhook para enviar conversaciones (opcional)
  // Las conversaciones se enviarán a esta URL
  webhookUrl: '',
  
  // Headers personalizados para el webhook
  webhookHeaders: {
    // 'Authorization': 'Bearer tu-token',
    // 'Content-Type': 'application/json',
  },
};

// Exportar configuración para uso global
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CHATBOT_CONFIG;
}
