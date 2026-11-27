// Pure Canvas Confetti & Soft Rose Petal / Heart Particle System
class RomanticEffects {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.canvas.style.position = 'fixed';
        this.canvas.style.top = '0';
        this.canvas.style.left = '0';
        this.canvas.style.width = '100vw';
        this.canvas.style.height = '100vh';
        this.canvas.style.pointerEvents = 'none';
        this.canvas.style.zIndex = '5'; // Below modal, above body
        document.body.appendChild(this.canvas);

        this.particles = [];
        this.floatingHearts = [];
        this.resize();
        window.addEventListener('resize', () => this.resize());

        this.initFloatingHearts();
        this.animate = this.animate.bind(this);
        requestAnimationFrame(this.animate);
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    // Ambient floating soft petals and hearts
    initFloatingHearts() {
        const count = Math.min(26, Math.floor(window.innerWidth / 45));
        for (let i = 0; i < count; i++) {
            this.floatingHearts.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                size: Math.random() * 15 + 10,
                speedY: Math.random() * 0.5 + 0.25,
                speedX: Math.sin(Math.random() * Math.PI) * 0.35,
                opacity: Math.random() * 0.45 + 0.2,
                hue: Math.random() * 25 + 340, // Rose & pink hues
                angle: Math.random() * 360,
                angularSpeed: (Math.random() - 0.5) * 0.7
            });
        }
    }

    drawHeart(ctx, x, y, size, color, alpha, angle = 0) {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate((angle * Math.PI) / 180);
        ctx.beginPath();
        const topCurveHeight = size * 0.3;
        ctx.moveTo(0, topCurveHeight);
        ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
        ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, size * 0.95, 0, size);
        ctx.bezierCurveTo(0, size * 0.95, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
        ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.globalAlpha = alpha;
        ctx.shadowColor = 'rgba(255, 77, 109, 0.3)';
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.restore();
    }

    // Grand explosion of hearts & pastel sparkles
    burst(x = window.innerWidth / 2, y = window.innerHeight / 2, count = 75) {
        const colors = [
            '#ff3366', '#ff4d6d', '#ff758f', '#ff85a1',
            '#f72585', '#ffd166', '#ffb3c6', '#ffffff'
        ];

        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * 9 + 3.5;
            const isHeart = Math.random() > 0.35;

            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * velocity,
                vy: Math.sin(angle) * velocity - (Math.random() * 4 + 2),
                size: isHeart ? Math.random() * 16 + 10 : Math.random() * 8 + 4,
                isHeart: isHeart,
                color: colors[Math.floor(Math.random() * colors.length)],
                alpha: 1,
                decay: Math.random() * 0.015 + 0.008,
                angle: Math.random() * 360,
                spin: (Math.random() - 0.5) * 12,
                gravity: 0.22
            });
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // 1. Ambient floating hearts
        for (let heart of this.floatingHearts) {
            heart.y -= heart.speedY;
            heart.x += Math.sin(heart.y * 0.012) * 0.6;
            heart.angle += heart.angularSpeed;

            if (heart.y < -35) {
                heart.y = window.innerHeight + 35;
                heart.x = Math.random() * window.innerWidth;
            }

            this.drawHeart(
                this.ctx,
                heart.x,
                heart.y,
                heart.size,
                `hsl(${heart.hue}, 90%, 68%)`,
                heart.opacity,
                heart.angle
            );
        }

        // 2. Burst particles
        for (let i = this.particles.length - 1; i >= 0; i--) {
            const p = this.particles[i];
            p.x += p.vx;
            p.y += p.vy;
            p.vy += p.gravity;
            p.vx *= 0.98;
            p.alpha -= p.decay;
            p.angle += p.spin;

            if (p.alpha <= 0 || p.y > window.innerHeight + 50) {
                this.particles.splice(i, 1);
                continue;
            }

            if (p.isHeart) {
                this.drawHeart(this.ctx, p.x, p.y, p.size, p.color, p.alpha, p.angle);
            } else {
                this.ctx.save();
                this.ctx.translate(p.x, p.y);
                this.ctx.rotate((p.angle * Math.PI) / 180);
                this.ctx.fillStyle = p.color;
                this.ctx.globalAlpha = p.alpha;
                this.ctx.shadowColor = p.color;
                this.ctx.shadowBlur = 6;
                this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
                this.ctx.restore();
            }
        }

        requestAnimationFrame(this.animate);
    }
}
