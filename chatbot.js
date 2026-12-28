/**
 * Agile Çözüm Chatbot - Improved Version
 * Interactive chatbot with conversational form collection
 * Features: Step-by-step Q&A, navigation warning, auto-reset on page reload
 */

class AgileChatbot {
    constructor() {
        this.state = {
            step: 'greeting', // greeting, service-selection, collecting-name, collecting-email, collecting-phone, collecting-message, complete
            selectedService: null,
            userData: {
                name: '',
                email: '',
                phone: '',
                message: ''
            },
            formStarted: false,
            awaitingUserInput: false
        };

        this.services = [
            { id: 'egitim', name: 'Eğitim', icon: 'fa-graduation-cap' },
            { id: 'dijital-tasarim', name: 'Dijital Tasarım & Marka Yönetimi', icon: 'fa-palette' },
            { id: 'yapay-zeka', name: 'Yapay Zeka ve Veri Analizi', icon: 'fa-brain' },
            { id: 'operasyonel', name: 'Operasyonel Mükemmellik', icon: 'fa-chart-line' }
        ];

        this.init();
    }

    init() {
        this.createChatbotUI();
        this.attachEventListeners();
        this.setupNavigationWarning();
    }

    setupNavigationWarning() {
        // Warn user if they try to leave with incomplete form
        window.addEventListener('beforeunload', (e) => {
            if (this.state.formStarted && this.state.step !== 'complete') {
                e.preventDefault();
                e.returnValue = 'Formunuzu tamamlamadınız. Sayfadan çıkmak istediğinizden emin misiniz?';
                return e.returnValue;
            }
        });
    }

    createChatbotUI() {
        const chatbotHTML = `
            <!-- Chatbot Bubble Button -->
            <button class="chatbot-bubble" id="chatbot-bubble" aria-label="Sohbet Başlat">
                <i class="fas fa-comments"></i>
            </button>

            <!-- Chatbot Window -->
            <div class="chatbot-window" id="chatbot-window">
                <!-- Header -->
                <div class="chatbot-header">
                    <div class="chatbot-header-content">
                        <div class="chatbot-avatar">
                            <i class="fas fa-robot"></i>
                        </div>
                        <div class="chatbot-title">
                            <h3>Agile Asistan</h3>
                            <div class="chatbot-status">Çevrimiçi</div>
                        </div>
                    </div>
                    <button class="chatbot-close" id="chatbot-close" aria-label="Kapat">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <!-- Messages Area -->
                <div class="chatbot-messages" id="chatbot-messages"></div>

                <!-- User Input Area -->
                <div class="chatbot-user-input" id="chatbot-user-input">
                    <input type="text" id="user-input-field" placeholder="Mesajınızı yazın..." disabled>
                    <button id="send-btn" disabled>
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        `;

        // Insert chatbot into body
        const container = document.createElement('div');
        container.id = 'chatbot-container';
        container.innerHTML = chatbotHTML;
        document.body.appendChild(container);
    }

    attachEventListeners() {
        const bubble = document.getElementById('chatbot-bubble');
        const closeBtn = document.getElementById('chatbot-close');
        const window = document.getElementById('chatbot-window');
        const sendBtn = document.getElementById('send-btn');
        const inputField = document.getElementById('user-input-field');

        bubble.addEventListener('click', () => this.toggleChat());
        closeBtn.addEventListener('click', () => this.toggleChat());

        sendBtn.addEventListener('click', () => this.handleUserInput());
        inputField.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleUserInput();
            }
        });
    }

    toggleChat() {
        const bubble = document.getElementById('chatbot-bubble');
        const window = document.getElementById('chatbot-window');

        const isActive = window.classList.toggle('active');
        bubble.classList.toggle('active');

        if (isActive) {
            bubble.innerHTML = '<i class="fas fa-times"></i>';

            // Always start fresh
            const messagesDiv = document.getElementById('chatbot-messages');
            if (messagesDiv.children.length === 0) {
                setTimeout(() => this.startGreeting(), 300);
            }
        } else {
            bubble.innerHTML = '<i class="fas fa-comments"></i>';
        }
    }

    async startGreeting() {
        await this.addBotMessage('Merhaba! Agile Çözüm\'e hoş geldiniz. 👋');
        await this.delay(800);
        await this.addBotMessage('Size nasıl yardımcı olabilirim? Lütfen ilgilendiğiniz hizmeti seçin:');
        await this.delay(500);

        this.state.step = 'service-selection';
        this.showServiceOptions();
    }

    showServiceOptions() {
        const messagesDiv = document.getElementById('chatbot-messages');

        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'message bot';

        const optionsContent = document.createElement('div');
        optionsContent.className = 'message-content';

        const serviceOptions = document.createElement('div');
        serviceOptions.className = 'service-options';

        this.services.forEach(service => {
            const btn = document.createElement('button');
            btn.className = 'service-btn';
            btn.innerHTML = `<i class="fas ${service.icon}"></i> ${service.name}`;
            btn.onclick = () => this.selectService(service);
            serviceOptions.appendChild(btn);
        });

        optionsContent.appendChild(serviceOptions);
        optionsContainer.appendChild(optionsContent);
        messagesDiv.appendChild(optionsContainer);
        this.scrollToBottom();
    }

    async selectService(service) {
        this.state.selectedService = service;
        this.state.formStarted = true; // Mark form as started

        // Remove service options
        const serviceOptions = document.querySelector('.service-options');
        if (serviceOptions) {
            serviceOptions.parentElement.parentElement.remove();
        }

        // Add user's selection as message
        await this.addUserMessage(`${service.name}`);
        await this.delay(600);

        await this.addBotMessage(`Harika! ${service.name} hizmetimiz için size yardımcı olalım. 🎯`);
        await this.delay(800);
        await this.addBotMessage('Sizinle iletişime geçebilmemiz için birkaç bilgiye ihtiyacımız var.');
        await this.delay(600);

        // Start collecting info conversationally
        this.askForName();
    }

    async askForName() {
        await this.addBotMessage('Öncelikle, adınız ve soyadınız nedir?');
        this.state.step = 'collecting-name';
        this.enableUserInput();
    }

    async askForEmail() {
        await this.addBotMessage('Teşekkürler! E-posta adresinizi paylaşır mısınız?');
        this.state.step = 'collecting-email';
        this.enableUserInput();
    }

    async askForPhone() {
        await this.addBotMessage('Harika! Telefon numaranızı alabilir miyim? (05XX XXX XX XX)');
        this.state.step = 'collecting-phone';
        this.enableUserInput();
    }

    async askForMessage() {
        await this.addBotMessage('Son olarak, projeniz hakkında kısaca bilgi vermek ister misiniz? (Opsiyonel - Enter tuşuna basarak geçebilirsiniz)');
        this.state.step = 'collecting-message';
        this.enableUserInput(true); // Optional field
    }

    enableUserInput(optional = false) {
        const inputField = document.getElementById('user-input-field');
        const sendBtn = document.getElementById('send-btn');

        inputField.disabled = false;
        sendBtn.disabled = false;
        inputField.focus();
        this.state.awaitingUserInput = true;

        if (optional) {
            inputField.placeholder = 'Mesajınızı yazın veya Enter ile geçin...';
        } else {
            inputField.placeholder = 'Mesajınızı yazın...';
        }
    }

    disableUserInput() {
        const inputField = document.getElementById('user-input-field');
        const sendBtn = document.getElementById('send-btn');

        inputField.disabled = true;
        sendBtn.disabled = true;
        inputField.value = '';
        this.state.awaitingUserInput = false;
    }

    async handleUserInput() {
        const inputField = document.getElementById('user-input-field');
        const userText = inputField.value.trim();

        // For optional message, allow empty input
        if (!userText && this.state.step !== 'collecting-message') {
            return;
        }

        // Add user message
        if (userText) {
            await this.addUserMessage(userText);
        }

        this.disableUserInput();
        await this.delay(400);

        // Process based on current step
        switch (this.state.step) {
            case 'collecting-name':
                if (!userText || userText.length < 3) {
                    await this.addBotMessage('Lütfen geçerli bir ad ve soyad girin.');
                    this.askForName();
                    return;
                }
                this.state.userData.name = userText;
                this.askForEmail();
                break;

            case 'collecting-email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(userText)) {
                    await this.addBotMessage('Lütfen geçerli bir e-posta adresi girin.');
                    this.askForEmail();
                    return;
                }
                this.state.userData.email = userText;
                this.askForPhone();
                break;

            case 'collecting-phone':
                const phoneRegex = /^(\+90|0)?5\d{9}$/;
                if (!phoneRegex.test(userText.replace(/\s/g, ''))) {
                    await this.addBotMessage('Lütfen geçerli bir telefon numarası girin (05XX XXX XX XX).');
                    this.askForPhone();
                    return;
                }
                this.state.userData.phone = userText;
                this.askForMessage();
                break;

            case 'collecting-message':
                this.state.userData.message = userText || 'Belirtilmedi';
                this.completeForm();
                break;
        }
    }

    async completeForm() {
        this.state.step = 'complete';
        this.state.formStarted = false; // Form completed, no warning needed

        await this.delay(400);
        await this.addBotMessage('Mükemmel! Bilgileriniz tarafımıza ulaştı. ✅');
        await this.delay(800);
        await this.addBotMessage(`En kısa sürede ${this.state.userData.email} adresine ve ${this.state.userData.phone} numarasına dönüş yapacağız.`);
        await this.delay(800);
        await this.addBotMessage('Size yardımcı olabildiğimiz için mutluyuz! İyi günler. 😊');

        // Log form data (you can send to server here)
        // Send data to server
        const payload = {
            source: 'Agile Asistan (Chatbot)',
            adSoyad: this.state.userData.name,
            email: this.state.userData.email,
            telefon: this.state.userData.phone,
            hizmet: this.state.selectedService.name,
            aciklama: this.state.userData.message
        };

        // GA4 Event: chatbot_lead
        if (typeof gtag === 'function') {
            gtag('event', 'chatbot_lead', {
                'event_category': 'lead',
                'event_label': this.state.selectedService.name
            });
        }

        fetch('send-mail.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
            },
            body: new URLSearchParams(payload)
        })
            .then(response => response.json())
            .then(data => {
                console.log('Chatbot message sent:', data);
            })
            .catch(error => {
                console.error('Error sending chatbot message:', error);
            });

        // Show restart option
        await this.delay(1000);
        await this.showRestartOption();
    }

    async showRestartOption() {
        const messagesDiv = document.getElementById('chatbot-messages');

        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'message bot';

        const optionsContent = document.createElement('div');
        optionsContent.className = 'message-content';

        const restartBtn = document.createElement('button');
        restartBtn.className = 'service-btn';
        restartBtn.innerHTML = '<i class="fas fa-redo"></i> Yeni Sohbet Başlat';
        restartBtn.onclick = () => this.restartChat();

        optionsContent.appendChild(restartBtn);
        optionsContainer.appendChild(optionsContent);
        messagesDiv.appendChild(optionsContainer);
        this.scrollToBottom();
    }

    restartChat() {
        // Reset state
        this.state = {
            step: 'greeting',
            selectedService: null,
            userData: {
                name: '',
                email: '',
                phone: '',
                message: ''
            },
            formStarted: false,
            awaitingUserInput: false
        };

        // Clear messages
        const messagesDiv = document.getElementById('chatbot-messages');
        messagesDiv.innerHTML = '';

        // Disable input
        this.disableUserInput();

        // Start fresh
        setTimeout(() => this.startGreeting(), 500);
    }

    async addBotMessage(text) {
        // Show typing indicator
        this.showTypingIndicator();
        await this.delay(800);
        this.hideTypingIndicator();

        const messagesDiv = document.getElementById('chatbot-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot';

        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="message-bubble">${text}</div>
                <div class="message-time">${this.getCurrentTime()}</div>
            </div>
        `;

        messagesDiv.appendChild(messageDiv);
        this.scrollToBottom();
    }

    async addUserMessage(text) {
        const messagesDiv = document.getElementById('chatbot-messages');
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user';

        messageDiv.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-user"></i>
            </div>
            <div class="message-content">
                <div class="message-bubble">${text}</div>
                <div class="message-time">${this.getCurrentTime()}</div>
            </div>
        `;

        messagesDiv.appendChild(messageDiv);
        this.scrollToBottom();
    }

    showTypingIndicator() {
        const messagesDiv = document.getElementById('chatbot-messages');
        const indicator = document.createElement('div');
        indicator.className = 'message bot';
        indicator.id = 'typing-indicator';
        indicator.innerHTML = `
            <div class="message-avatar">
                <i class="fas fa-robot"></i>
            </div>
            <div class="message-content">
                <div class="typing-indicator">
                    <span class="typing-dot"></span>
                    <span class="typing-dot"></span>
                    <span class="typing-dot"></span>
                </div>
            </div>
        `;
        messagesDiv.appendChild(indicator);
        this.scrollToBottom();
    }

    hideTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) {
            indicator.remove();
        }
    }

    scrollToBottom() {
        const messagesDiv = document.getElementById('chatbot-messages');
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' });
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new AgileChatbot();
});
