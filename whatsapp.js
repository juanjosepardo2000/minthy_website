// ==========================================
// ARCHIVO: whatsapp.js
// Minthy S.A.S — Widget WhatsApp
// ==========================================

function loadWhatsAppWidget() {
    const whatsappNumber = '593990000000';
    const whatsappMessage = 'Hola Minthy, me gustaría conocer más sobre sus soluciones tecnológicas';

    const whatsappHTML = `
    <div class="whatsapp-widget" id="whatsappWidget">
        <!-- Burbuja mensaje -->
        <div class="whatsapp-message-small" id="whatsappMsg">
            <p>¿Necesitas ayuda?<br><strong>Escríbenos por WhatsApp</strong></p>
        </div>

        <!-- Botón principal -->
        <button class="whatsapp-button-main" id="whatsappBtn" aria-label="WhatsApp">
            <svg class="whatsapp-icon-show" width="28" height="28" viewBox="0 0 32 32" fill="currentColor" color="white">
                <path d="M16 0C7.164 0 0 7.164 0 16c0 2.82.732 5.484 2.004 7.78L.068 30.744l7.22-1.896A15.932 15.932 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0zm0 29.36c-2.496 0-4.856-.684-6.876-1.868l-.492-.292-5.1 1.34 1.364-4.98-.32-.512A13.296 13.296 0 012.64 16c0-7.352 5.984-13.36 13.36-13.36S29.36 8.648 29.36 16c0 7.376-6.008 13.36-13.36 13.36zm7.34-10.02c-.404-.2-2.38-1.172-2.748-1.308-.368-.136-.636-.2-.904.2-.268.404-1.036 1.308-1.272 1.576-.236.268-.472.3-.876.1-.404-.2-1.704-.628-3.244-2.004-1.2-1.068-2.008-2.388-2.244-2.792-.236-.404-.024-.62.176-.82.18-.18.404-.472.604-.708.2-.236.268-.404.404-.672.136-.268.068-.5-.032-.7-.1-.2-.904-2.176-1.236-2.98-.324-.784-.652-.676-.904-.688l-.772-.012c-.268 0-.708.1-1.076.5-.368.404-1.404 1.372-1.404 3.344s1.436 3.88 1.636 4.148c.2.268 2.82 4.304 6.828 6.036.952.416 1.696.664 2.276.848.956.304 1.828.26 2.516.156.768-.116 2.38-.972 2.716-1.912.336-.94.336-1.744.236-1.912-.1-.168-.368-.268-.772-.468z"/>
            </svg>
            <svg class="whatsapp-icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
        </button>

        <!-- Panel expandido -->
        <div class="whatsapp-panel" id="whatsappPanel">
            <div class="whatsapp-panel-header">
                <svg width="36" height="36" viewBox="0 0 32 32" fill="currentColor" color="white">
                    <path d="M16 0C7.164 0 0 7.164 0 16c0 2.82.732 5.484 2.004 7.78L.068 30.744l7.22-1.896A15.932 15.932 0 0016 32c8.836 0 16-7.164 16-16S24.836 0 16 0zm0 29.36c-2.496 0-4.856-.684-6.876-1.868l-.492-.292-5.1 1.34 1.364-4.98-.32-.512A13.296 13.296 0 012.64 16c0-7.352 5.984-13.36 13.36-13.36S29.36 8.648 29.36 16c0 7.376-6.008 13.36-13.36 13.36zm7.34-10.02c-.404-.2-2.38-1.172-2.748-1.308-.368-.136-.636-.2-.904.2-.268.404-1.036 1.308-1.272 1.576-.236.268-.472.3-.876.1-.404-.2-1.704-.628-3.244-2.004-1.2-1.068-2.008-2.388-2.244-2.792-.236-.404-.024-.62.176-.82.18-.18.404-.472.604-.708.2-.236.268-.404.404-.672.136-.268.068-.5-.032-.7-.1-.2-.904-2.176-1.236-2.98-.324-.784-.652-.676-.904-.688l-.772-.012c-.268 0-.708.1-1.076.5-.368.404-1.404 1.372-1.404 3.344s1.436 3.88 1.636 4.148c.2.268 2.82 4.304 6.828 6.036.952.416 1.696.664 2.276.848.956.304 1.828.26 2.516.156.768-.116 2.38-.972 2.716-1.912.336-.94.336-1.744.236-1.912-.1-.168-.368-.268-.772-.468z"/>
                </svg>
                <div>
                    <h3>Habla con Minthy</h3>
                    <p>Nuestro equipo está listo para ayudarte con cualquier consulta sobre nuestras soluciones.</p>
                </div>
            </div>
            <div class="whatsapp-panel-body">
                <p>Normalmente respondemos en pocos minutos.</p>
                <a href="https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}"
                   class="whatsapp-contact-link"
                   target="_blank"
                   rel="noopener noreferrer">
                    <div class="whatsapp-avatar">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                            <circle cx="12" cy="7" r="4"/>
                        </svg>
                    </div>
                    <span class="whatsapp-contact-name">Asesor Minthy</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#25D366" stroke-width="2">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </a>
            </div>
        </div>
    </div>
    `;

    document.body.insertAdjacentHTML('beforeend', whatsappHTML);

    const btn = document.getElementById('whatsappBtn');
    const msg = document.getElementById('whatsappMsg');
    const panel = document.getElementById('whatsappPanel');
    let expanded = false;

    btn.addEventListener('click', () => {
        expanded = !expanded;
        btn.classList.toggle('expanded', expanded);
        msg.classList.toggle('hidden', expanded);
        panel.classList.toggle('show', expanded);
    });

    console.log('Widget WhatsApp Minthy cargado');
}

document.addEventListener('DOMContentLoaded', loadWhatsAppWidget);

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { loadWhatsAppWidget };
}
