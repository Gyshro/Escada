class VirtualJoystick {
    constructor() {
        this.container = document.getElementById('joystickContainer');
        this.base = document.getElementById('joystickBase');
        this.knob = document.getElementById('joystickKnob');
        
        this.isActive = false;
        this.centerX = 0;
        this.centerY = 0;
        this.maxDistance = 35; // Máxima distância do centro
        
        this.deltaX = 0;
        this.deltaY = 0;
        
        this.init();
    }
    
    init() {
        // Touch events para mobile
        this.container.addEventListener('touchstart', this.onTouchStart.bind(this), { passive: false });
        this.container.addEventListener('touchmove', this.onTouchMove.bind(this), { passive: false });
        this.container.addEventListener('touchend', this.onTouchEnd.bind(this), { passive: false });
        
        // Mouse events para desktop (para testes)
        this.container.addEventListener('mousedown', this.onMouseDown.bind(this));
        document.addEventListener('mousemove', this.onMouseMove.bind(this));
        document.addEventListener('mouseup', this.onMouseUp.bind(this));
        
        // Calcular centro do joystick
        this.updateCenter();
        
        // Atualizar centro quando a tela rotacionar
        window.addEventListener('resize', this.updateCenter.bind(this));
        window.addEventListener('orientationchange', () => {
            setTimeout(this.updateCenter.bind(this), 100);
        });
    }
    
    updateCenter() {
        const rect = this.base.getBoundingClientRect();
        this.centerX = rect.left + rect.width / 2;
        this.centerY = rect.top + rect.height / 2;
    }
    
    onTouchStart(event) {
        event.preventDefault();
        this.isActive = true;
        this.updateCenter();
        
        const touch = event.touches[0];
        this.updateKnobPosition(touch.clientX, touch.clientY);
    }
    
    onTouchMove(event) {
        event.preventDefault();
        if (!this.isActive) return;
        
        const touch = event.touches[0];
        this.updateKnobPosition(touch.clientX, touch.clientY);
    }
    
    onTouchEnd(event) {
        event.preventDefault();
        this.isActive = false;
        this.resetKnob();
    }
    
    onMouseDown(event) {
        event.preventDefault();
        this.isActive = true;
        this.updateCenter();
        this.updateKnobPosition(event.clientX, event.clientY);
    }
    
    onMouseMove(event) {
        if (!this.isActive) return;
        this.updateKnobPosition(event.clientX, event.clientY);
    }
    
    onMouseUp(event) {
        this.isActive = false;
        this.resetKnob();
    }
    
    updateKnobPosition(clientX, clientY) {
        const deltaX = clientX - this.centerX;
        const deltaY = clientY - this.centerY;
        
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        
        if (distance <= this.maxDistance) {
            this.knob.style.transform = `translate(${deltaX - 25}px, ${deltaY - 25}px)`;
            this.deltaX = deltaX / this.maxDistance;
            this.deltaY = deltaY / this.maxDistance;
        } else {
            const angle = Math.atan2(deltaY, deltaX);
            const limitedX = Math.cos(angle) * this.maxDistance;
            const limitedY = Math.sin(angle) * this.maxDistance;
            
            this.knob.style.transform = `translate(${limitedX - 25}px, ${limitedY - 25}px)`;
            this.deltaX = limitedX / this.maxDistance;
            this.deltaY = limitedY / this.maxDistance;
        }
    }
    
    resetKnob() {
        this.knob.style.transform = 'translate(-50%, -50%)';
        this.deltaX = 0;
        this.deltaY = 0;
    }
    
    getInput() {
        return {
            x: this.deltaX,
            y: -this.deltaY // ✅ Agora cima = frente
        };
    }
}

// Instanciar o joystick quando o DOM estiver carregado
let virtualJoystick;
document.addEventListener('DOMContentLoaded', () => {
    virtualJoystick = new VirtualJoystick();
});
