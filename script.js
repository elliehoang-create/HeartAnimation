const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const heart = document.getElementById("heart");
const length = heart.getTotalLength();

const STATE = {

    HEART:0,

    EXPLODE:1

};

let currentState = STATE.HEART;

let heartbeat = 1;
let heartbeatTime = 0;
let explosion = false;
let explosionTimer = 0;

const mouse = {

    x: undefined,

    y: undefined,

    radius: 120

};
window.addEventListener("mousemove", function(event){

    mouse.x = event.clientX;

    mouse.y = event.clientY;

});

class Particle {

    constructor() {

        // Vị trí ngẫu nhiên
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;

        this.vx = 0;
        this.vy = 0;

        // Lấy một điểm trên trái tim
        const point = heart.getPointAtLength(
            Math.random() * length
        );
        const scale = 1.75;

        this.targetX = (point.x - 300) * scale + canvas.width / 2;
        this.targetY = (point.y - 300) * scale + canvas.height / 2 - 60;

        this.baseX = this.targetX;
        this.baseY = this.targetY;

        this.offset = Math.random() * Math.PI * 2;

        this.radius = Math.random() * 0.8 + 0.4;
        const colors = [

        "#ff1493",

        "#ff69b4",

        "#ff85c2",

        "#ff4fa3"

        ];

        this.color = colors[
        Math.floor(
        Math.random()*colors.length
        )
        ];
        this.alpha = 0.6 + Math.random() * 0.4;
        this.speed = 0.05;
        this.time = Math.random() * 100;
    }

    draw() {

        ctx.beginPath();

        ctx.arc(
            this.x,
            this.y,
            this.radius,
            0,
            Math.PI * 2
        );
        ctx.shadowBlur = 3;
        ctx.shadowColor = "rgb(255,20,147)";
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.globalAlpha = 1;
    }

   update() {

    if(currentState===STATE.EXPLODE){

    this.x+=this.vx;

    this.y+=this.vy;

    this.vx*=0.98;

    this.vy*=0.98;

}

    particles.forEach(function(p){

    const angle=Math.random()*Math.PI*2;

    const speed=Math.random()*8+3;

    p.vx=Math.cos(angle)*speed;

    p.vy=Math.sin(angle)*speed;

});

    this.time += this.speed;

    const dx = this.x - mouse.x;

    const dy = this.y - mouse.y;

    const distance = Math.sqrt(
    dx * dx +
    dy * dy
    );
    if (
    mouse.x !== undefined &&
    distance < mouse.radius
) {
    const angle = Math.atan2(dy, dx);

    this.x += Math.cos(angle) * 5;

    this.y += Math.sin(angle) * 5;

}

    const heartDx = this.baseX - canvas.width / 2;
    const heartDy = this.baseY - canvas.height / 2;

    this.targetX =
    canvas.width / 2 +
    heartDx * heartbeat +
    Math.sin(this.time + this.offset) * 2;

    this.targetY =
    canvas.height / 2 +
    heartDy * heartbeat +
    Math.cos(this.time + this.offset) * 2;
    this.x += (this.targetX - this.x) * 0.05;
    this.y += (this.targetY - this.y) * 0.05;

    this.draw();

    }
}
const particles = [];
for (let i = 0; i < 1800; i++) {

    particles.push(
        new Particle()
    );

}
function animate() {

    ctx.fillStyle = "rgba(0,0,0,0.12)";

    ctx.fillRect(
    0,
    0,
    canvas.width,
    canvas.height
    );

    heartbeatTime += 0.03;
    explosionTimer++;

    if(explosionTimer>400){

    currentState=STATE.EXPLODE;

    }

    if(explosionTimer>500){

    currentState=STATE.HEART;

    explosionTimer=0;

    }
    heartbeat = 1 + Math.sin(heartbeatTime) * 0.08;

    particles.forEach(function (particle) {

        particle.update();

    });

    requestAnimationFrame(animate);

}

animate();