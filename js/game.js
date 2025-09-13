class Game {
    constructor() {
        this.scene = null;
        this.camera = null;
        this.renderer = null;
        this.player = {
            position: new THREE.Vector3(0, 1, 0),
            velocity: new THREE.Vector3(0, 0, 0),
            speed: 0.1
        };
        
        this.stairs = [];
        this.stairCount = 0;
        this.stairHeight = 0.2;
        this.stairDepth = 2;
        this.stairWidth = 4;
        
        this.backgrounds = [];
        this.currentBackground = 0;
        
        // Controle de progressão
        this.modalTriggers = [
            { position: 5, triggered: false, modal: 1 },
            { position: 20, triggered: false, modal: 2 },
            { position: 40, triggered: false, modal: 3 },
            { position: 60, triggered: false, modal: 4 }
        ];
        
        this.gameStarted = false;
        this.loadingProgress = 0;

        // Variáveis para controle de câmera
        this.isDragging = false;
        this.previousMouseX = 0;
        this.previousMouseY = 0;
        this.cameraYaw = 0; // Rotação horizontal
        this.cameraPitch = 0; // Rotação vertical
        this.cameraSensitivity = 0.002; // Sensibilidade da câmera
        
        this.init();
    }
    
    async init() {
        this.showLoading();
        await this.setupScene();
        await this.createWorld();
        this.setupControls();
        this.hideLoading();
        this.startGame();
    }
    
    showLoading() {
        const loadingScreen = document.getElementById("loadingScreen");
        loadingScreen.style.display = "flex";
        
        // Simular carregamento
        let progress = 0;
        const loadingInterval = setInterval(() => {
            progress += Math.random() * 10;
            if (progress >= 100) {
                progress = 100;
                clearInterval(loadingInterval);
            }
            
            const progressBar = document.getElementById("loadingProgress");
            progressBar.style.width = progress + "%";
        }, 100);
    }
    
    hideLoading() {
        setTimeout(() => {
            const loadingScreen = document.getElementById("loadingScreen");
            loadingScreen.style.display = "none";
        }, 1000);
    }
    
    async setupScene() {
        // Criar cena
        this.scene = new THREE.Scene();
        this.scene.fog = new THREE.Fog(GameConfig.visual.fogColor, GameConfig.visual.fogNear, GameConfig.visual.fogFar);
        
        // Configurar câmera
        this.camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        this.camera.position.copy(this.player.position);
        this.camera.position.y += 1.5; // Altura dos olhos
        
        // Configurar renderer
        this.renderer = new THREE.WebGLRenderer({
            canvas: document.getElementById("gameCanvas"),
            antialias: true
        });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setClearColor(GameConfig.visual.backgroundColors.initial);
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        
        // Iluminação
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
        this.scene.add(ambientLight);
        
        const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
        directionalLight.position.set(10, 20, 5);
        directionalLight.castShadow = true;
        directionalLight.shadow.mapSize.width = 2048;
        directionalLight.shadow.mapSize.height = 2048;
        this.scene.add(directionalLight);
        
        // Redimensionamento responsivo
        window.addEventListener("resize", this.onWindowResize.bind(this));
    }
    
    async createWorld() {
        // Criar plataforma inicial
        this.createStartingPlatform();
        
        // Criar placa inicial
        this.createSign();
        
        // Criar escadaria inicial
        this.generateStairs(50);
        
        // Criar barreiras invisíveis
        this.createInvisibleBarriers();
        
        // Configurar backgrounds
        this.setupBackgrounds();
    }
    
    createStartingPlatform() {
        const platformGeometry = new THREE.BoxGeometry(8, 0.2, 8);
        const platformMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
        const platform = new THREE.Mesh(platformGeometry, platformMaterial);
        platform.position.set(0, 0, 0);
        platform.receiveShadow = true;
        this.scene.add(platform);
    }
    
    createSign() {
        // Poste da placa
        const postGeometry = new THREE.CylinderGeometry(0.1, 0.1, 2);
        const postMaterial = new THREE.MeshLambertMaterial({ color: 0x8B4513 });
        const post = new THREE.Mesh(postGeometry, postMaterial);
        post.position.set(0, 1, -3);
        this.scene.add(post);
        
        // Placa
        const signGeometry = new THREE.BoxGeometry(3, 1, 0.1);
        const signMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
        const sign = new THREE.Mesh(signGeometry, signMaterial);
        sign.position.set(0, 2, -3);
        this.scene.add(sign);
        
        // Texto da placa (simulado com geometria)
        // Apenas um placeholder visual, o texto real é no modal
        const textGeometry = new THREE.BoxGeometry(2.8, 0.8, 0.05);
        const textMaterial = new THREE.MeshLambertMaterial({ color: 0x333333 });
        const textMesh = new THREE.Mesh(textGeometry, textMaterial);
        textMesh.position.set(0, 2, -2.95);
        this.scene.add(textMesh);
    }
    
    generateStairs(count) {
        for (let i = 0; i < count; i++) {
            this.createStair(i);
        }
    }
    
    createStair(index) {
        const stairGeometry = new THREE.BoxGeometry(this.stairWidth, this.stairHeight, this.stairDepth);
        const stairMaterial = new THREE.MeshLambertMaterial({ color: 0xffffff });
        const stair = new THREE.Mesh(stairGeometry, stairMaterial);
        
        const x = 0;
        const y = (index + 1) * this.stairHeight;
        const z = -4 - (index * this.stairDepth);
        
        stair.position.set(x, y, z);
        stair.receiveShadow = true;
        stair.castShadow = true;
        
        this.scene.add(stair);
        this.stairs.push(stair);
        this.stairCount++;
    }
    
    createInvisibleBarriers() {
        const barrierMaterial = new THREE.MeshBasicMaterial({ 
            transparent: true, 
            opacity: 0 
        });
        
        // Barreiras laterais
        for (let i = 0; i < 100; i++) {
            const z = -4 - (i * this.stairDepth);
            
            // Barreira esquerda
            const leftBarrierGeometry = new THREE.BoxGeometry(0.1, 5, this.stairDepth);
            const leftBarrier = new THREE.Mesh(leftBarrierGeometry, barrierMaterial);
            leftBarrier.position.set(-3, 2.5, z);
            this.scene.add(leftBarrier);
            
            // Barreira direita
            const rightBarrierGeometry = new THREE.BoxGeometry(0.1, 5, this.stairDepth);
            const rightBarrier = new THREE.Mesh(rightBarrierGeometry, barrierMaterial);
            rightBarrier.position.set(3, 2.5, z);
            this.scene.add(rightBarrier);
        }
    }
    
    setupBackgrounds() {
        // Carregar texturas de fundo se existirem
        const loader = new THREE.TextureLoader();

        // Céu com Nuvens (inicial)
        loadImageWithFallback(GameConfig.backgrounds.ceuNuvens, GameConfig.visual.backgroundColors.initial).then(texture => {
            if (texture) this.backgrounds[0] = texture;
            else this.backgrounds[0] = new THREE.Color(GameConfig.visual.backgroundColors.initial);
            this.scene.background = this.backgrounds[0];
        });

        // Campo de Rosas
        loadImageWithFallback(GameConfig.backgrounds.campoRosas, GameConfig.visual.backgroundColors.roses).then(texture => {
            if (texture) this.backgrounds[1] = texture;
            else this.backgrounds[1] = new THREE.Color(GameConfig.visual.backgroundColors.roses);
        });

        // Céu Estrelado
        loadImageWithFallback(GameConfig.backgrounds.ceuEstrelas, GameConfig.visual.backgroundColors.stars).then(texture => {
            if (texture) this.backgrounds[2] = texture;
            else this.backgrounds[2] = new THREE.Color(GameConfig.visual.backgroundColors.stars);
        });

        // Final
        loadImageWithFallback(GameConfig.backgrounds.final, GameConfig.visual.backgroundColors.final).then(texture => {
            if (texture) this.backgrounds[3] = texture;
            else this.backgrounds[3] = new THREE.Color(GameConfig.visual.backgroundColors.final);
        });
    }
    
    changeBackground(backgroundIndex) {
        if (this.backgrounds[backgroundIndex]) {
            this.scene.background = this.backgrounds[backgroundIndex];
        } else {
            // Fallback para cor se a textura não carregou
            switch(backgroundIndex) {
                case 0: this.scene.background = new THREE.Color(GameConfig.visual.backgroundColors.initial); break;
                case 1: this.scene.background = new THREE.Color(GameConfig.visual.backgroundColors.roses); break;
                case 2: this.scene.background = new THREE.Color(GameConfig.visual.backgroundColors.stars); break;
                case 3: this.scene.background = new THREE.Color(GameConfig.visual.backgroundColors.final); break;
            }
        }
        this.currentBackground = backgroundIndex;
    }
    
    setupControls() {
        const canvas = document.getElementById("gameCanvas");

        // Mouse events
        canvas.addEventListener("mousedown", this.onPointerDown.bind(this));
        window.addEventListener("mousemove", this.onPointerMove.bind(this));
        window.addEventListener("mouseup", this.onPointerUp.bind(this));

        // Touch events
        canvas.addEventListener("touchstart", this.onPointerDown.bind(this), { passive: false });
        window.addEventListener("touchmove", this.onPointerMove.bind(this), { passive: false });
        window.addEventListener("touchend", this.onPointerUp.bind(this));
    }

    onPointerDown(event) {
        if (event.target.id === "joystickKnob" || event.target.id === "joystickBase") return; // Ignorar joystick
        this.isDragging = true;
        this.previousMouseX = event.clientX || event.touches[0].clientX;
        this.previousMouseY = event.clientY || event.touches[0].clientY;
    }

    onPointerMove(event) {
        if (!this.isDragging) return;

        const currentX = event.clientX || event.touches[0].clientX;
        const currentY = event.clientY || event.touches[0].clientY;

        const deltaX = currentX - this.previousMouseX;
        const deltaY = currentY - this.previousMouseY;

        this.cameraYaw -= deltaX * this.cameraSensitivity;
        this.cameraPitch -= deltaY * this.cameraSensitivity;

        // Limitar a rotação vertical (para não virar de cabeça para baixo)
        this.cameraPitch = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, this.cameraPitch));

        this.previousMouseX = currentX;
        this.previousMouseY = currentY;
    }

    onPointerUp() {
        this.isDragging = false;
    }
    
    startGame() {
        this.gameStarted = true;
        this.animate();
        
        // Mostrar primeiro modal após um pequeno delay
        setTimeout(() => {
            if (modalSystem) {
                modalSystem.showModal(1);
            }
        }, 2000);
    }
    
    update() {
        if (!this.gameStarted) return;
        
        // Atualizar movimento do jogador com joystick
        if (virtualJoystick) {
            const input = virtualJoystick.getInput();
            
            if (Math.abs(input.x) > 0.1 || Math.abs(input.y) > 0.1) {
                // Mover na direção da câmera
                const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(this.camera.quaternion);
                const right = new THREE.Vector3(1, 0, 0).applyQuaternion(this.camera.quaternion);

                forward.y = 0; // Manter movimento horizontal
                right.y = 0;
                forward.normalize();
                right.normalize();

                const moveVector = new THREE.Vector3();
                moveVector.addScaledVector(forward, input.y);
                moveVector.addScaledVector(right, input.x);
                moveVector.normalize();

                const newPosition = this.player.position.clone().addScaledVector(moveVector, this.player.speed);
                
                if (this.checkCollision(newPosition)) {
                    this.player.position.copy(newPosition);
                }
            }
        }

        // Atualizar posição da câmera para seguir o jogador
        this.camera.position.x = this.player.position.x;
        this.camera.position.z = this.player.position.z;

        // Aplicar rotação da câmera
        const quaternion = new THREE.Quaternion();
        quaternion.setFromEuler(new THREE.Euler(this.cameraPitch, this.cameraYaw, 0, 'YXZ'));
        this.camera.quaternion.copy(quaternion);

        // Ajustar altura da câmera baseada na posição nas escadas
        const stairIndex = Math.floor((-this.player.position.z + 4) / this.stairDepth);
        if (stairIndex >= 0) {
            this.player.position.y = (stairIndex + 1) * this.stairHeight + 0.1;
            this.camera.position.y = this.player.position.y + 1.5;
        }

        // Verificar se precisa gerar mais escadas
        if (this.player.position.z < -this.stairCount * this.stairDepth + 20) {
            this.generateStairs(20);
        }
        
        // Verificar triggers de modais
        this.checkModalTriggers();
    }
    
    checkCollision(position) {
        // Verificar se está dentro dos limites da escadaria
        if (position.x < -2.5 || position.x > 2.5) {
            return false; // Colidiu com barreira lateral
        }
        
        // Verificar se está em uma escada válida
        const stairIndex = Math.floor((-position.z + 4) / this.stairDepth);
        if (stairIndex < 0 || stairIndex >= this.stairCount) {
            return false; // Fora da área das escadas
        }
        
        return true;
    }
    
    checkModalTriggers() {
        const currentStair = Math.floor((-this.player.position.z + 4) / this.stairDepth);
        
        this.modalTriggers.forEach(trigger => {
            if (!trigger.triggered && currentStair >= trigger.position) {
                trigger.triggered = true;
                
                if (modalSystem) {
                    modalSystem.showModal(trigger.modal);
                }
                
                // Mudar background baseado no modal
                if (trigger.modal === 2) {
                    this.changeBackground(1); // Campo de rosas
                } else if (trigger.modal === 3) {
                    this.changeBackground(2); // Estrelas
                } else if (trigger.modal === 4) {
                    this.changeBackground(3); // Final
                }
            }
        });
    }
    
    onModalClosed(modalNumber) {
        // Callback chamado quando um modal é fechado
        console.log(`Modal ${modalNumber} fechado`);
    }
    
    animate() {
        requestAnimationFrame(this.animate.bind(this));
        this.update();
        this.renderer.render(this.scene, this.camera);
    }
    
    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
}

// Inicializar o jogo quando a página carregar
let game;
window.addEventListener("load", () => {
    game = new Game();
    window.game = game; // Tornar acessível globalmente
});

