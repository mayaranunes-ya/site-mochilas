const productCatalog = {
    mochilas: [
        {
            title: 'Mochila modelo 1',
            description: 'Disponível nas cores azul-escuro e preta.',
            variants: [
                {
                    name: 'Azul-escuro',
                    color: '#193b68',
                    images: [
                        { file: 'mochila modelo 1 -azul escuro- foto 1.jpg', angle: 'Frente' },
                        { file: 'mochila modelo 1 -azul escuro- foto 2.jpg', angle: 'Lateral' }
                    ]
                },
                {
                    name: 'Preta',
                    color: '#252525',
                    images: [
                        { file: 'mochila modelo 1 - preta - frente.jpg', angle: 'Frente' },
                        { file: 'mochila modelo 1 - preta - lado.jpg', angle: 'Lateral' }
                    ]
                }
            ]
        },
        {
            title: 'Mochila feminina modelo 46',
            description: 'Confira a frente, o verso, os detalhes e o estojo deste modelo.',
            variants: [{
                name: 'Preta',
                color: '#252525',
                images: [
                    { file: 'mochila- modelo 46- preta feminina- frente.jpg', angle: 'Frente' },
                    { file: 'mochila- modelo 46- preta feminina-lateral.jpg', angle: 'Lateral' },
                    { file: 'mochila- modelo 46- preta feminina- parte de traz.jpg', angle: 'Parte de trás' },
                    { file: 'mochila- modelo 46- preta feminina-detalhe das costas.jpg', angle: 'Detalhe das costas' },
                    { file: 'mochila- modelo 46- preta feminina-estojo.jpg', angle: 'Estojo' },
                    { file: 'mochila- modelo 46- preta feminina-estojo frente.jpg', angle: 'Estojo — frente' },
                    { file: 'mochila- modelo 46- preta feminina-estojo lado.jpg', angle: 'Estojo — lateral' }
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
        },
        {
            title: 'Viseira feminina',
            description: 'Disponível nas cores preta, azul, off-white, rosa-bebê e rosa-choque.',
            categoryLabel: 'Viseira',
            variants: [
                {
                    name: 'Preta',
                    color: '#252525',
                    images: [
                        { file: 'VISEIRA FEMININA - PRETO- FRENTE.jpg', angle: 'Frente' },
                        { file: 'VISEIRA FEMININA - PRETO- LADO.jpg', angle: 'Lateral' }
                    ]
                },
                {
                    name: 'Azul',
                    color: '#2450b7',
                    images: [
                        { file: 'VISEIRA FEMININA - AZUL- FRENTE.jpg', angle: 'Frente' },
                        { file: 'VISEIRA FEMININA - AZUL- LADO.jpg', angle: 'Lateral' }
                    ]
                },
                {
                    name: 'Off-white',
                    color: '#eee4d0',
                    images: [
                        { file: 'VISEIRA FEMININA - OFF WHATE- FRENTE.jpg', angle: 'Frente' },
                        { file: 'VISEIRA FEMININA - OFF WHATE- LADO.jpg', angle: 'Lateral' }
                    ]
                },
                {
                    name: 'Rosa-bebê',
                    color: '#f2b4c6',
                    images: [
                        { file: 'VISEIRA FEMININA - ROSA BEBE- FRENTE.jpg', angle: 'Frente' },
                        { file: 'VISEIRA FEMININA - ROSA BEBE- LADO.jpg', angle: 'Lateral' }
                    ]
                },
                {
                    name: 'Rosa-choque',
                    color: '#ed1680',
                    images: [
                        { file: 'VISEIRA FEMININA - ROSA CHOQUE- FRENTE.jpg', angle: 'Frente' },
                        { file: 'VISEIRA FEMININA - ROSA CHOQUE- LADO.jpg', angle: 'Lateral' }
                    ]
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
    ],
    cintos: [
        {
            title: 'Cinto modelo simples',
            imageFit: 'contain',
            variants: [{
                name: 'Preto',
                color: '#252525',
                images: [{ file: 'CINTO- MODELO SIMPLES.jpg', angle: 'Frente' }]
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

const productLightbox = document.querySelector('#product-lightbox');
const lightboxImage = document.querySelector('#product-lightbox-image');
const lightboxCaption = document.querySelector('#product-lightbox-caption');
const lightboxPrevious = document.querySelector('.product-lightbox-previous');
const lightboxNext = document.querySelector('.product-lightbox-next');
let lightboxImages = [];
let lightboxIndex = 0;

function updateProductLightbox() {
    const image = lightboxImages[lightboxIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = `${image.alt} (${lightboxIndex + 1} de ${lightboxImages.length})`;
    const hasMultipleImages = lightboxImages.length > 1;
    lightboxPrevious.hidden = !hasMultipleImages;
    lightboxNext.hidden = !hasMultipleImages;
}

function openProductLightbox(images, index) {
    lightboxImages = images;
    lightboxIndex = index;
    updateProductLightbox();
    productLightbox.showModal();
}

function changeProductLightboxImage(direction) {
    if (lightboxImages.length < 2) {
        return;
    }

    lightboxIndex = (lightboxIndex + direction + lightboxImages.length) % lightboxImages.length;
    updateProductLightbox();
}

function openSingleProductPhoto(button) {
    const image = button.querySelector('img');
    openProductLightbox([{
        src: image.currentSrc || image.src,
        alt: image.alt
    }], 0);
}

document.addEventListener('click', (event) => {
    const zoomButton = event.target.closest('.product-image-zoom');
    if (zoomButton) {
        openSingleProductPhoto(zoomButton);
    }
});

lightboxPrevious.addEventListener('click', () => {
    changeProductLightboxImage(-1);
});

lightboxNext.addEventListener('click', () => {
    changeProductLightboxImage(1);
});

productLightbox.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        event.preventDefault();
        productLightbox.close();
    } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        changeProductLightboxImage(-1);
    } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        changeProductLightboxImage(1);
    }
});

let lightboxPointerStart = null;
productLightbox.addEventListener('pointerdown', (event) => {
    if (lightboxImages.length > 1) {
        lightboxPointerStart = event.target === lightboxImage ? event.clientX : null;
    }
});

productLightbox.addEventListener('pointerup', (event) => {
    if (lightboxPointerStart === null) {
        return;
    }

    const distance = event.clientX - lightboxPointerStart;
    lightboxPointerStart = null;

    if (Math.abs(distance) > 45) {
        changeProductLightboxImage(distance < 0 ? 1 : -1);
    }
});

productLightbox.addEventListener('pointercancel', () => {
    lightboxPointerStart = null;
});

document.querySelector('.product-lightbox-close').addEventListener('click', () => {
    productLightbox.close();
});

productLightbox.addEventListener('click', (event) => {
    if (event.target === productLightbox) {
        productLightbox.close();
    }
});

function createGallery(productTitle, images) {
    const gallery = createElement('div', 'product-gallery');
    const viewport = createElement('div', 'gallery-viewport');
    const track = createElement('div', 'gallery-track');
    const pagination = createElement('div', 'gallery-pagination');
    const zoomImages = images.map((image) => ({
        src: encodeURI(`assets/${image.file}`),
        alt: `${productTitle} — ${image.angle.toLowerCase()}`
    }));

    viewport.setAttribute('role', 'region');
    viewport.setAttribute('aria-label', `Fotos de ${productTitle}. Arraste para ver outros ângulos.`);

    images.forEach((image, index) => {
        const slide = createElement('figure', 'gallery-slide');
        const zoomButton = createElement('button', 'gallery-image-zoom');
        const photo = document.createElement('img');
        const angle = createElement('figcaption', 'gallery-angle', image.angle);

        zoomButton.type = 'button';
        zoomButton.setAttribute(
            'aria-label',
            `Ampliar foto: ${productTitle} — ${image.angle.toLowerCase()}`
        );
        photo.src = zoomImages[index].src;
        photo.alt = zoomImages[index].alt;
        photo.loading = 'lazy';
        photo.decoding = 'async';
        photo.draggable = false;
        zoomButton.appendChild(photo);
        slide.append(zoomButton, angle);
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

    let dragMoved = false;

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
            dragMoved = false;
            viewport.classList.add('is-dragging');
            viewport.setPointerCapture(event.pointerId);
        });

        viewport.addEventListener('pointermove', (event) => {
            if (dragging) {
                if (Math.abs(event.clientX - pointerStart) > 5) {
                    dragMoved = true;
                }
                viewport.scrollLeft = initialScroll - (event.clientX - pointerStart);
            }
        });

        const stopDragging = () => {
            dragging = false;
            viewport.classList.remove('is-dragging');
            if (dragMoved) {
                window.setTimeout(() => {
                    dragMoved = false;
                }, 0);
            }
        };
        viewport.addEventListener('pointerup', stopDragging);
        viewport.addEventListener('pointercancel', stopDragging);
        viewport.addEventListener('lostpointercapture', stopDragging);
    }

    viewport.addEventListener('click', (event) => {
        if (dragMoved) {
            event.preventDefault();
            event.stopPropagation();
            dragMoved = false;
            return;
        }

        const activeIndex = Math.min(
            images.length - 1,
            Math.round(viewport.scrollLeft / viewport.clientWidth)
        );
        openProductLightbox(zoomImages, activeIndex);
    });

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
    if (product.imageFit === 'contain') {
        card.classList.add('product-card--contain-images');
    }

    const initialVariant = product.variants[0];
    let gallery = createGallery(product.title, initialVariant.images);
    const tag = createElement('span', 'product-tag', product.categoryLabel || categoryLabel);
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
            : category === 'cintos'
                ? 'Cinto'
                : 'Mochila';

    products.forEach((product) => {
        grid.appendChild(renderProduct(product, label));
    });
});
