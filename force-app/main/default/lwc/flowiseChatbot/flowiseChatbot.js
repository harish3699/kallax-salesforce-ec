import { LightningElement, api, track } from 'lwc';

export default class FlowiseChatbot extends LightningElement {
    @api chatflowId   = '08a01629-18df-4413-b468-c9c87731ed2a';
    @api apiHost      = 'https://unrelated-dedicator-muskiness.ngrok-free.dev';
    @api botTitle     = 'KALLAX AI Assistant';
    @api welcomeMsg   = 'Hi! Ask me anything about KALLAX — assembly, dimensions, inserts, or troubleshooting.';
    @api primaryColor = '#0058A3';

    @track isOpen      = false;
    @track messages    = [];
    @track inputValue  = '';
    @track isLoading   = false;
    _msgId = 0;

    get showWelcome() {
        return this.messages.length === 0;
    }

    toggleChat() {
        this.isOpen = !this.isOpen;
    }

    handleInput(e) {
        this.inputValue = e.target.value;
    }

    handleKeyDown(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            this.sendMessage();
        }
    }

    async sendMessage() {
        const text = (this.inputValue || '').trim();
        if (!text || this.isLoading) return;

        this.inputValue = '';
        this._addMessage(text, 'user');
        this.isLoading = true;

        try {
            const res = await fetch(
                `${this.apiHost}/api/v1/prediction/${this.chatflowId}`,
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ question: text })
                }
            );
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            this._addMessage(data.text || data.answer || 'No response received.', 'bot');
        } catch (err) {
            this._addMessage('Sorry — could not reach the AI. Please try again.', 'bot');
        } finally {
            this.isLoading = false;
            this._scrollToBottom();
        }
    }

    _addMessage(text, role) {
        this.messages = [
            ...this.messages,
            { id: ++this._msgId, text, cssClass: `msg-row ${role}` }
        ];
        this._scrollToBottom();
    }

    _scrollToBottom() {
        // eslint-disable-next-line @lwc/lwc/no-async-operation
        setTimeout(() => {
            const el = this.template.querySelector('[data-id="chatBody"]');
            if (el) el.scrollTop = el.scrollHeight;
        }, 60);
    }
}
