class ModalSystem {
    constructor() {
        this.currentModal = 0;
        this.isTyping = false;
        this.typingSpeed = GameConfig.gameplay.typingSpeed || 50;
        this.modalTexts = GameConfig.modalTexts || {};
        this.typingIntervalId = null; // controla intervalos de digitação

        // 🆕 Registro para evitar modais duplicados
        this.shownModals = new Set();

        this.init();
    }

    async init() {
        // Botões
        const continueBtn = document.getElementById('continueBtn');
        if (continueBtn) continueBtn.addEventListener('click', this.onContinueClick.bind(this));

        const closeBtn2 = document.getElementById('closeBtn2');
        const closeBtn3 = document.getElementById('closeBtn3');
        const closeBtn4 = document.getElementById('closeBtn4');
        if (closeBtn2) closeBtn2.addEventListener('click', () => this.closeModal());
        if (closeBtn3) closeBtn3.addEventListener('click', () => this.closeModal());
        if (closeBtn4) closeBtn4.addEventListener('click', () => this.closeModal());

        // Carregar imagens dos modais
        await this.loadImages();
    }

    async loadImages() {
        try {
            const placaExists = await checkFileExists(GameConfig.images.placaInicial);
            if (placaExists) {
                const modalImage1 = document.getElementById('modalImage1');
                if (modalImage1) {
                    modalImage1.innerHTML = `<img src="${GameConfig.images.placaInicial}" alt="Imagem especial" class="modal-image">`;
                }
            }
        } catch (e) {
            console.warn('Erro ao verificar imagem placa inicial', e);
        }

        try {
            const estrelasExists = await checkFileExists(GameConfig.images.estrelasEspecial);
            if (estrelasExists) {
                const modalImage3 = document.getElementById('modalImage3');
                if (modalImage3) {
                    modalImage3.innerHTML = `<img src="${GameConfig.images.estrelasEspecial}" alt="Imagem especial" class="modal-image">`;
                }
            }
        } catch (e) {
            console.warn('Erro ao verificar imagem estrelas', e);
        }
    }

    showModal(modalNumber) {
        const modal = document.getElementById(`modal${modalNumber}`);
        const textElement = document.getElementById(`modalText${modalNumber}`);

        if (!modal || !textElement) return;

        // 🚫 Evita abrir duas vezes o mesmo modal
        if (this.shownModals.has(modalNumber)) return;

        // Parar digitação anterior
        this._stopTyping();

        // Resetar conteúdo e exibir
        textElement.textContent = '';
        modal.style.display = 'flex';
        this.currentModal = modalNumber;

        // ✅ Marca como exibido
        this.shownModals.add(modalNumber);

        const text = this.modalTexts[modalNumber] || '';
        this.typeText(textElement, text);
    }

    typeText(element, text) {
        this._stopTyping();
        const chars = Array.from(text); // suporta acentos/emoji
        let index = 0;
        this.isTyping = true;
        element.innerHTML = '';

        this.typingIntervalId = setInterval(() => {
            if (index >= chars.length) {
                this._stopTyping();
                return;
            }
            const ch = chars[index++];
            if (ch === '\n') {
                element.appendChild(document.createElement('br'));
            } else {
                element.appendChild(document.createTextNode(ch));
            }

            // auto-scroll
            const parent = element.parentElement;
            if (parent && parent.scrollHeight > parent.clientHeight) {
                parent.scrollTop = parent.scrollHeight;
            }
        }, this.typingSpeed);
    }

    _stopTyping() {
        if (this.typingIntervalId) {
            clearInterval(this.typingIntervalId);
            this.typingIntervalId = null;
        }
        this.isTyping = false;
    }

    onContinueClick() {
        this.closeModal();
        this.startBackgroundMusic();
        if (window.game) {
            window.game.onModalClosed(1);
        }
    }

    closeModal() {
        this._stopTyping();
        const modal = document.getElementById(`modal${this.currentModal}`);
        if (modal) modal.style.display = 'none';

        if (window.game) {
            window.game.onModalClosed(this.currentModal);
        }
        this.currentModal = 0;
    }

    async startBackgroundMusic() {
        try {
            const musicExists = await checkFileExists(GameConfig.audio.backgroundMusic);
            if (musicExists) {
                const audio = new Audio(GameConfig.audio.backgroundMusic);
                audio.loop = GameConfig.audio.loop;
                audio.volume = GameConfig.audio.volume;

                const playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise.catch(err => {
                        console.log('Erro ao tocar música:', err);
                    });
                }

                window.backgroundAudio = audio;
            } else {
                console.log('Arquivo de música não encontrado:', GameConfig.audio.backgroundMusic);
            }
        } catch (error) {
            console.log('Erro ao carregar música:', error);
        }
    }

    addImageToModal(modalNumber, imagePath) {
        const imageContainer = document.getElementById(`modalImage${modalNumber}`);
        if (imageContainer && imagePath) {
            imageContainer.innerHTML = `<img src="${imagePath}" alt="Imagem especial" class="modal-image">`;
        }
    }
}

// Instanciar
let modalSystem;
document.addEventListener('DOMContentLoaded', () => {
    modalSystem = new ModalSystem();
});
