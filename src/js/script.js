const canvas = document.getElementById("fogos");
const ctx = canvas.getContext("2d");

canvas.width = innerWidth;
canvas.height = innerHeight;

window.onresize = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
};

const gravidade = 0.05;
let fogos = [];
let particulas = [];

/* ================= CLASSES ================= */
class Fogo {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height;
        this.velY = Math.random() * -5 - 7;
        this.cor = `hsl(${Math.random() * 360},100%,60%)`;
    }

    update() {
        this.y += this.velY;
        this.velY += gravidade * 0.3;

        if (this.velY >= 0) {
            this.explodir();
            return false;
        }
        return true;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = this.cor;
        ctx.fill();
    }

    explodir() {
        for (let i = 0; i < 80; i++) {
            particulas.push(new Particula(this.x, this.y, this.cor));
        }
    }
}

class Particula {
    constructor(x, y, cor) {
        this.x = x;
        this.y = y;
        this.velX = (Math.random() - 0.5) * 8;
        this.velY = (Math.random() - 0.5) * 8;
        this.life = 100;
        this.cor = cor;
    }

    update() {
        this.velY += gravidade;
        this.x += this.velX;
        this.y += this.velY;
        this.life--;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = this.cor;
        ctx.globalAlpha = this.life / 100;
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

/* ================= LOOP ================= */
function animarFogos() {
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (Math.random() < 0.05) fogos.push(new Fogo());

    fogos = fogos.filter(fogo => {
        fogo.draw();
        return fogo.update();
    });

    particulas = particulas.filter(p => {
        p.draw();
        p.update();
        return p.life > 0;
    });

    requestAnimationFrame(animarFogos);
}

animarFogos();
