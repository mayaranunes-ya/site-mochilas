const assistant = document.querySelector('.store-assistant');

if (assistant) {
    const launcher = assistant.querySelector('.assistant-launcher');
    const panel = assistant.querySelector('.assistant-panel');
    const messages = assistant.querySelector('.assistant-messages');
    const form = assistant.querySelector('.assistant-form');
    const questionInput = assistant.querySelector('#assistant-question');
    const speech = assistant.querySelector('.assistant-speech');
    const categories = {
        mochilas: {
            label: 'Mochilas',
            keywords: ['mochila', 'mochilas', 'viagem', 'escola'],
            reply: 'Confira as mochilas disponíveis na vitrine. Fale com o Maia pelo WhatsApp para consultar cores, disponibilidade e valores.'
        },
        bones: {
            label: 'Bonés',
            keywords: ['bone', 'bones', 'boné', 'bonés', 'chapeu', 'chapéu'],
            reply: 'Confira os bonés disponíveis na vitrine. Fale com o Maia pelo WhatsApp para consultar cores, disponibilidade e valores.'
        },
        carteiras: {
            label: 'Carteiras',
            keywords: ['carteira', 'carteiras'],
            reply: 'Confira as carteiras disponíveis na vitrine. Fale com o Maia pelo WhatsApp para consultar disponibilidade e valores.'
        },
        bolsas: {
            label: 'Bolsas',
            keywords: ['bolsa', 'bolsas', 'necessaire', 'nécessaire'],
            reply: 'Confira as bolsas e os acessórios disponíveis na vitrine. Fale com o Maia pelo WhatsApp para consultar disponibilidade e valores.'
        },
        cintos: {
            label: 'Cintos',
            keywords: ['cinto', 'cintos'],
            reply: 'Ainda não há fotos de cintos na vitrine. Fale com o Maia pelo WhatsApp para consultar modelos e valores.'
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
        questionInput.focus();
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

    function findCategory(question) {
        const normalizedQuestion = question
            .toLocaleLowerCase('pt-BR')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '');

        return Object.entries(categories).find(([, category]) =>
            category.keywords.some((keyword) =>
                normalizedQuestion.includes(
                    keyword.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
                )
            )
        );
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

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        const question = questionInput.value.trim();

        if (!question) {
            questionInput.focus();
            return;
        }

        addMessage(question, 'user');
        questionInput.value = '';

        const match = findCategory(question);

        if (match) {
            const [categoryId, category] = match;
            addMessage(category.reply, 'bot', categoryId);
        } else {
            addMessage(
                'Posso ajudar com mochilas, bonés, carteiras, bolsas e cintos. Escolha uma categoria ou digite o nome de um produto. Para consultar disponibilidade e valores, fale com o Maia pelo WhatsApp. As vendas são presenciais.',
                'bot'
            );
        }

        questionInput.focus();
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
