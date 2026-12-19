const assistant = document.querySelector('.store-assistant');

if (assistant) {
    const launcher = assistant.querySelector('.assistant-launcher');
    const panel = assistant.querySelector('.assistant-panel');
    const messages = assistant.querySelector('.assistant-messages');
    const speech = assistant.querySelector('.assistant-speech');
    const categories = {
        mochilas: {
            label: 'Mochilas',
            reply: 'Confira as mochilas disponíveis na vitrine. Fale com o Maia pelo WhatsApp para consultar cores, disponibilidade e valores.'
        },
        bones: {
            label: 'Bonés e viseiras',
            reply: 'Confira os bonés e as viseiras disponíveis na vitrine. Fale com o Maia pelo WhatsApp para consultar cores, disponibilidade e valores.'
        },
        carteiras: {
            label: 'Carteiras',
            reply: 'Confira as carteiras disponíveis na vitrine. Fale com o Maia pelo WhatsApp para consultar disponibilidade e valores.'
        },
        bolsas: {
            label: 'Bolsas',
            reply: 'Confira as bolsas e os acessórios disponíveis na vitrine. Fale com o Maia pelo WhatsApp para consultar disponibilidade e valores.'
        },
        cintos: {
            label: 'Cintos',
            reply: 'Confira os cintos disponíveis na vitrine. Fale com o Maia pelo WhatsApp para consultar disponibilidade e valores.'
        }
    };

    function scrollMessagesToBottom() {
        messages.scrollTop = messages.scrollHeight;
    }

    function addMessage(text, sender, categoryId) {
        const message = document.createElement('div');
        message.className = `assistant-message assistant-message-${sender}`;
        message.textContent = text;
        messages.appendChild(message);

        if (categoryId && categories[categoryId]) {
            const link = document.createElement('a');
            link.className = 'assistant-message-link';
            link.href = `#${categoryId}`;
            link.textContent = `Ver ${categories[categoryId].label.toLowerCase()}`;
            message.appendChild(document.createElement('br'));
            message.appendChild(link);
        }

        scrollMessagesToBottom();
    }

    function openAssistant() {
        panel.hidden = false;
        panel.setAttribute('aria-hidden', 'false');
        launcher.setAttribute('aria-expanded', 'true');
        speech.hidden = true;
        assistant.querySelector('.assistant-quick-links button').focus();
        scrollMessagesToBottom();
    }

    function closeAssistant(restoreFocus) {
        panel.hidden = true;
        panel.setAttribute('aria-hidden', 'true');
        launcher.setAttribute('aria-expanded', 'false');

        if (restoreFocus) {
            launcher.focus();
        }
    }

    function respondToCategory(categoryId) {
        const category = categories[categoryId];

        if (!category) {
            return;
        }

        addMessage(`Quero ver ${category.label.toLowerCase()}.`, 'user');
        addMessage(category.reply, 'bot', categoryId);
    }

    launcher.addEventListener('click', () => {
        if (panel.hidden) {
            openAssistant();
        } else {
            closeAssistant(false);
        }
    });

    assistant.querySelector('.assistant-close').addEventListener('click', () => {
        closeAssistant(true);
    });

    assistant.querySelector('.assistant-speech-close').addEventListener('click', () => {
        speech.hidden = true;
    });

    assistant.querySelector('.assistant-quick-links').addEventListener('click', (event) => {
        const button = event.target.closest('button[data-category]');

        if (button) {
            respondToCategory(button.dataset.category);
        }
    });

    messages.addEventListener('click', (event) => {
        if (event.target.closest('.assistant-message-link')) {
            closeAssistant(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !panel.hidden) {
            closeAssistant(true);
        }
    });

    document.addEventListener('pointerdown', (event) => {
        if (!panel.hidden && !assistant.contains(event.target)) {
            closeAssistant(false);
        }
    });
}
