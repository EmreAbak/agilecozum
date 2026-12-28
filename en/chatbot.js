/**
 * Agile Çözüm Chatbot - English Version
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
            { id: 'training', name: 'Training', icon: 'fa-graduation-cap' },
            { id: 'digital-design', name: 'Digital Design & Brand Management', icon: 'fa-palette' },
            { id: 'ai-data', name: 'AI & Data Analytics', icon: 'fa-brain' },
            { id: 'operational', name: 'Operational Excellence', icon: 'fa-chart-line' }
        ];

        this.init();
    }

    init() {
        this.createChatbotUI();
        this.attachEventListeners();
        this.setupNavigationWarning();
    }

    setupNavigationWarning() {
        window.addEventListener('beforeunload', (e) => {
            if (this.state.formStarted && this.state.step !== 'complete') {
                e.preventDefault();
                e.returnValue = 'You have not completed the form. Are you sure you want to leave?';
                return e.returnValue;
            }
        });
    }

    createChatbotUI() {
        const chatbotHTML = `
            <!-- Chatbot Bubble Button -->
            <button class="chatbot-bubble" id="chatbot-bubble" aria-label="Start Chat">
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
                            <h3>Agile Assistant</h3>
                            <div class="chatbot-status">Online</div>
                        </div>
                    </div>
                    <button class="chatbot-close" id="chatbot-close" aria-label="Close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>

                <!-- Messages Area -->
                <div class="chatbot-messages" id="chatbot-messages"></div>

                <!-- User Input Area -->
                <div class="chatbot-user-input" id="chatbot-user-input">
                    <input type="text" id="user-input-field" placeholder="Type your message..." disabled>
                    <button id="send-btn" disabled>
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </div>
            </div>
        `;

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

            const messagesDiv = document.getElementById('chatbot-messages');
            if (messagesDiv.children.length === 0) {
                setTimeout(() => this.startGreeting(), 300);
            }
        } else {
            bubble.innerHTML = '<i class="fas fa-comments"></i>';
        }
    }

    async startGreeting() {
        await this.addBotMessage('Hello! Welcome to Agile Çözüm. 👋');
        await this.delay(800);
        await this.addBotMessage('How can I help you? Please select the service you are interested in:');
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
        this.state.formStarted = true;

        const serviceOptions = document.querySelector('.service-options');
        if (serviceOptions) {
            serviceOptions.parentElement.parentElement.remove();
        }

        await this.addUserMessage(`${service.name}`);
        await this.delay(600);

        await this.addBotMessage(`Great choice! We'll help you with our ${service.name} service. 🎯`);
        await this.delay(800);
        await this.addBotMessage('We need a few details to get in touch with you.');
        await this.delay(600);

        this.askForName();
    }

    async askForName() {
        await this.addBotMessage('First, what is your full name?');
        this.state.step = 'collecting-name';
        this.enableUserInput();
    }

    async askForEmail() {
        await this.addBotMessage('Thank you! Could you share your email address?');
        this.state.step = 'collecting-email';
        this.enableUserInput();
    }

    async askForPhone() {
        await this.addBotMessage('Great! Can I get your phone number? (e.g. +1 555 123 4567)');
        this.state.step = 'collecting-phone';
        this.enableUserInput();
    }

    async askForMessage() {
        await this.addBotMessage('Finally, would you like to briefly describe your project? (Optional — press Enter to skip)');
        this.state.step = 'collecting-message';
        this.enableUserInput(true);
    }

    enableUserInput(optional = false) {
        const inputField = document.getElementById('user-input-field');
        const sendBtn = document.getElementById('send-btn');

        inputField.disabled = false;
        sendBtn.disabled = false;
        inputField.focus();
        this.state.awaitingUserInput = true;

        if (optional) {
            inputField.placeholder = 'Type your message or press Enter to skip...';
        } else {
            inputField.placeholder = 'Type your message...';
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

        if (!userText && this.state.step !== 'collecting-message') {
            return;
        }

        if (userText) {
            await this.addUserMessage(userText);
        }

        this.disableUserInput();
        await this.delay(400);

        switch (this.state.step) {
            case 'collecting-name':
                if (!userText || userText.length < 3) {
                    await this.addBotMessage('Please enter a valid full name.');
                    this.askForName();
                    return;
                }
                this.state.userData.name = userText;
                this.askForEmail();
                break;

            case 'collecting-email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(userText)) {
                    await this.addBotMessage('Please enter a valid email address.');
                    this.askForEmail();
                    return;
                }
                this.state.userData.email = userText;
                this.askForPhone();
                break;

            case 'collecting-phone':
                if (!userText || userText.replace(/[\s\-\+\(\)]/g, '').length < 7) {
                    await this.addBotMessage('Please enter a valid phone number.');
                    this.askForPhone();
                    return;
                }
                this.state.userData.phone = userText;
                this.askForMessage();
                break;

            case 'collecting-message':
                this.state.userData.message = userText || 'Not specified';
                this.completeForm();
                break;
        }
    }

    async completeForm() {
        this.state.step = 'complete';
        this.state.formStarted = false;

        await this.delay(400);
        await this.addBotMessage('Perfect! Your information has been received. ✅');
        await this.delay(800);
        await this.addBotMessage(`We will get back to you at ${this.state.userData.email} and ${this.state.userData.phone} as soon as possible.`);
        await this.delay(800);
        await this.addBotMessage('We are happy to assist you! Have a great day. 😊');

        const payload = {
            source: 'Agile Assistant (Chatbot - EN)',
            adSoyad: this.state.userData.name,
            email: this.state.userData.email,
            telefon: this.state.userData.phone,
            hizmet: this.state.selectedService.name,
            aciklama: this.state.userData.message
        };

        if (typeof gtag === 'function') {
            gtag('event', 'chatbot_lead', {
                'event_category': 'lead',
                'event_label': this.state.selectedService.name
            });
        }

        fetch('../send-mail.php', {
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
        restartBtn.innerHTML = '<i class="fas fa-redo"></i> Start New Chat';
        restartBtn.onclick = () => this.restartChat();

        optionsContent.appendChild(restartBtn);
        optionsContainer.appendChild(optionsContent);
        messagesDiv.appendChild(optionsContainer);
        this.scrollToBottom();
    }

    restartChat() {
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

        const messagesDiv = document.getElementById('chatbot-messages');
        messagesDiv.innerHTML = '';

        this.disableUserInput();

        setTimeout(() => this.startGreeting(), 500);
    }

    async addBotMessage(text) {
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
        return now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Initialize chatbot when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new AgileChatbot();
});
