const productCatalog = {
    mochilas: [
        {
            title: 'Mochila modelo 1',
            variants: [{
                name: 'Preta',
                color: '#252525',
                images: [
                    { file: 'mochila modelo 1 - preta - frente.jpg', angle: 'Frente' },
                    { file: 'mochila modelo 1 - preta - lado.jpg', angle: 'Lateral' }
                ]
            }]
        },
        {
            title: 'Mochila de viagem',
            variants: [{
                name: 'Preta',
                color: '#252525',
                images: [
                    { file: 'mochila de viagem-preta- frente.jpg', angle: 'Frente' },
                    { file: 'mochila de viagem-preta- atras.jpg', angle: 'Parte de trás' }
                ]
            }]
        },
        {
            title: 'Mochila modelo 9',
            variants: [
                {
                    name: 'Azul',
                    color: '#315bb8',
                    images: [
                        { file: 'mochila modelo 9 - azul - foto 1.jpg', angle: 'Frente' },
                        { file: 'mochila modelo 9 - azul - foto 2.jpg', angle: 'Lateral' },
                        { file: 'mochila modelo 9 - azul - foto 4.jpg', angle: 'Detalhe' },
                        { file: 'mochila modelo 9 - azul - foto 3.jpg', angle: 'Parte de trás' }
                    ]
                },
                {
                    name: 'Preta',
                    color: '#252525',
                    images: [
                        { file: 'mochila modelo 9 - preto - foto 1.jpg', angle: 'Frente' }
                    ]
                },
                {
                    name: 'Rosa-claro',
                    color: '#f2b8c5',
                    images: [
                        { file: 'mochila modelo 9 - rosa claro- foto 1.jpg', angle: 'Frente' },
                        { file: 'mochila modelo 9 - rosa claro- foto 2.jpg', angle: 'Lateral' },
                        { file: 'mochila modelo 9 - rosa claro- foto 4.jpg', angle: 'Detalhe' },
                        { file: 'mochila modelo 9 - rosa claro- foto 3.jpg', angle: 'Parte de trás' }
                    ]
                }
            ]
        },
        {
            title: 'Mochila modelo 55',
            variants: [
                {
                    name: 'Azul-escuro',
                    color: '#193b68',
                    images: [
                        { file: 'mochila modelo 55 -azul escuro- foto 1.jpg', angle: 'Frente' },
                        { file: 'mochila modelo 55 -azul escuro- foto 2.jpg', angle: 'Lateral' }
                    ]
                },
                {
                    name: 'Preta',
                    color: '#252525',
                    images: [
                        { file: 'mochila modelo 55 -preto- foto 1.jpg', angle: 'Frente' },
                        { file: 'mochila modelo 55 -preto- foto 2.jpg', angle: 'Lateral' },
                        { file: 'mochila modelo 55 -preto- foto 3.jpg', angle: 'Parte de trás' }
                    ]
                }
            ]
        }
    ],
    bones: [
        {
            title: 'Boné modelo 1',
            variants: [{
                name: 'Azul',
                color: '#2450b7',
                images: [{ file: 'bone modelo 1.jpg', angle: 'Frente' }]
            }]
        },
        {
            title: 'Boné modelo 2',
            variants: [{
                name: 'Marrom',
                color: '#59463a',
                images: [
                    { file: 'bone modelo 2 - frente.jpg', angle: 'Frente' },
                    { file: 'bone modelo 2.jpg', angle: 'Lateral' }
                ]
            }]
        },
        {
            title: 'Boné modelo 3',
            variants: [{
                name: 'Bege',
                color: '#d8cbb1',
                images: [
                    { file: 'bone modelo 3.jpg', angle: 'Frente' },
                    { file: 'bone modelo 3 lado.jpg', angle: 'Lateral' }
                ]
            }]
        },
        {
            title: 'Boné modelo 4',
            variants: [
                {
                    name: 'Amarelo e preto',
                    color: 'linear-gradient(135deg, #f4c51d 50%, #252525 50%)',
                    images: [{ file: 'bone modelo 4- amarelo com preto.jpg', angle: 'Outro ângulo' }]
                },
                {
                    name: 'Amarelo',
                    color: '#ffdc12',
                    images: [{ file: 'bone modelo 4- amarelo.jpg', angle: 'Frente' }]
                },
                {
                    name: 'Azul-claro',
                    color: '#89cce8',
                    images: [{ file: 'bone modelo 4- azul claro.jpg', angle: 'Frente' }]
                },
                {
                    name: 'Azul-escuro',
                    color: '#214cb7',
                    images: [{ file: 'bone modelo 4- azul escuro.jpg', angle: 'Frente' }]
                },
                {
                    name: 'Bege',
                    color: '#d8cbb1',
                    images: [
                        { file: 'bone modelo 4- bege - frente.jpg', angle: 'Frente' },
                        { file: 'bone modelo 4- bege- lado.jpg', angle: 'Lateral' }
                    ]
                },
                {
                    name: 'Preto',
                    color: '#252525',
                    images: [{ file: 'bone modelo 4- preto.jpg', angle: 'Frente' }]
                }
            ]
        },
        {
            title: 'Boné modelo simples',
            variants: [
                {
                    name: 'Branco',
                    color: '#ffffff',
                    images: [{ file: 'bone modelo simples - branco.jpg', angle: 'Parte de trás' }]
                },
                {
                    name: 'Rosa-bebê',
                    color: '#f2b4c6',
                    images: [{ file: 'bone modelo simples - rosa bebe.jpg', angle: 'Lateral' }]
                },
                {
                    name: 'Rosa-choque',
                    color: '#ed1680',
                    images: [{ file: 'bone modelo simples - rosa choque.jpg', angle: 'Frente' }]
                }
            ]
        }
    ],
    carteiras: [
        {
            title: 'Carteira modelo 1',
            variants: [{
                name: 'Preta',
                color: '#252525',
                images: [
                    { file: 'carteira modelo 1 - foto 1.jpg', angle: 'Frente' },
                    { file: 'carteira modelo 1 - foto 2.jpg', angle: 'Interior e detalhes' }
                ]
            }]
        }
    ]
};

function createElement(tagName, className, text) {
    const element = document.createElement(tagName);

    if (className) {
        element.className = className;
    }

    if (text) {
        element.textContent = text;
    }

    return element;
}

function createGallery(productTitle, images) {
    const gallery = createElement('div', 'product-gallery');
    const viewport = createElement('div', 'gallery-viewport');
    const track = createElement('div', 'gallery-track');
    const pagination = createElement('div', 'gallery-pagination');

    viewport.setAttribute('role', 'region');
    viewport.setAttribute('aria-label', `Fotos de ${productTitle}. Arraste para ver outros ângulos.`);

    images.forEach((image, index) => {
        const slide = createElement('figure', 'gallery-slide');
        const photo = document.createElement('img');
        const angle = createElement('figcaption', 'gallery-angle', image.angle);

        photo.src = encodeURI(`assets/${image.file}`);
        photo.alt = `${productTitle} — ${image.angle.toLowerCase()}`;
        photo.loading = 'lazy';
        photo.decoding = 'async';
        photo.draggable = false;
        slide.append(photo, angle);
        track.appendChild(slide);

        const dot = createElement('button', 'gallery-dot');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Ver foto ${index + 1}: ${image.angle.toLowerCase()}`);
        dot.setAttribute('aria-current', index === 0 ? 'true' : 'false');
        dot.addEventListener('click', () => {
            viewport.scrollTo({ left: index * viewport.clientWidth, behavior: 'smooth' });
        });
        pagination.appendChild(dot);
    });

    viewport.appendChild(track);
    gallery.append(viewport, pagination);

    if (images.length > 1) {
        const previous = createElement('button', 'gallery-arrow gallery-previous', '‹');
        const next = createElement('button', 'gallery-arrow gallery-next', '›');
        previous.type = 'button';
        next.type = 'button';
        previous.setAttribute('aria-label', 'Foto anterior');
        next.setAttribute('aria-label', 'Próxima foto');
        previous.addEventListener('click', () => {
            viewport.scrollBy({ left: -viewport.clientWidth, behavior: 'smooth' });
        });
        next.addEventListener('click', () => {
            viewport.scrollBy({ left: viewport.clientWidth, behavior: 'smooth' });
        });
        gallery.append(previous, next);

        const dots = Array.from(pagination.children);
        viewport.addEventListener('scroll', () => {
            const activeIndex = Math.min(
                images.length - 1,
                Math.round(viewport.scrollLeft / viewport.clientWidth)
            );
            dots.forEach((dot, index) => {
                dot.setAttribute('aria-current', index === activeIndex ? 'true' : 'false');
            });
        }, { passive: true });

        let pointerStart = 0;
        let initialScroll = 0;
        let dragging = false;

        viewport.addEventListener('pointerdown', (event) => {
            if (event.pointerType === 'mouse' && event.button !== 0) {
                return;
            }

            pointerStart = event.clientX;
            initialScroll = viewport.scrollLeft;
            dragging = true;
            viewport.classList.add('is-dragging');
            viewport.setPointerCapture(event.pointerId);
        });

        viewport.addEventListener('pointermove', (event) => {
            if (dragging) {
                viewport.scrollLeft = initialScroll - (event.clientX - pointerStart);
            }
        });

        const stopDragging = () => {
            dragging = false;
            viewport.classList.remove('is-dragging');
        };
        viewport.addEventListener('pointerup', stopDragging);
        viewport.addEventListener('pointercancel', stopDragging);
        viewport.addEventListener('lostpointercapture', stopDragging);
    }

    if (images.length < 2) {
        pagination.hidden = true;
    }

    return gallery;
}

function createColorSelector(product, gallery) {
    if (product.variants.length < 2) {
        return null;
    }

    const selector = createElement('div', 'color-selector');
    const label = createElement('p', 'color-label');
    const selectedColor = createElement('strong', '', product.variants[0].name);
    const swatches = createElement('div', 'color-swatches');

    label.append('Cor selecionada: ', selectedColor);
    selector.append(label, swatches);

    product.variants.forEach((variant, index) => {
        const swatch = createElement('button', 'color-swatch');
        swatch.type = 'button';
        swatch.style.setProperty('--swatch-color', variant.color);
        swatch.setAttribute('aria-label', `Selecionar cor ${variant.name}`);
        swatch.setAttribute('aria-pressed', index === 0 ? 'true' : 'false');
        swatch.title = variant.name;
        swatches.appendChild(swatch);

        swatch.addEventListener('click', () => {
            if (swatch.getAttribute('aria-pressed') === 'true') {
                return;
            }

            swatches.querySelectorAll('.color-swatch').forEach((button) => {
                button.setAttribute('aria-pressed', button === swatch ? 'true' : 'false');
            });
            selectedColor.textContent = variant.name;
            const replacement = createGallery(product.title, variant.images);
            gallery.replaceWith(replacement);
            gallery = replacement;
        });
    });

    return selector;
}

function renderProduct(product, categoryLabel) {
    const card = createElement('article', 'product-card');
    const initialVariant = product.variants[0];
    let gallery = createGallery(product.title, initialVariant.images);
    const tag = createElement('span', 'product-tag', categoryLabel);
    const title = createElement('h4', '', product.title);
    const description = createElement(
        'p',
        '',
        product.description || 'Fale com o Maia pelo WhatsApp para consultar disponibilidade e valores.'
    );
    const info = createElement('div', 'product-info');

    info.append(tag, title, description);
    card.appendChild(gallery);

    const colorSelector = createColorSelector(product, gallery);
    if (colorSelector) {
        card.appendChild(colorSelector);
    }

    card.appendChild(info);
    return card;
}

document.querySelectorAll('[data-catalog-category]').forEach((grid) => {
    const category = grid.dataset.catalogCategory;
    const products = productCatalog[category];

    if (!products) {
        return;
    }

    const label = category === 'bones'
        ? 'Boné'
        : category === 'carteiras'
            ? 'Carteira'
            : 'Mochila';

    products.forEach((product) => {
        grid.appendChild(renderProduct(product, label));
    });
});
