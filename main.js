// Canvas setup
const canvas = document.querySelector('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Random helper
function random(min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
}

// Ball class (normal balls)
class Ball {
  constructor(x, y, velX, velY, color, size) {
    this.x = x;
    this.y = y;
    this.velX = velX;
    this.velY = velY;
    this.color = color;
    this.size = size;
  }

  draw() {
    ctx.beginPath();
    ctx.fillStyle = this.color;
    ctx.arc(this.x, this.y, this.size, 0, 2 * Math.PI);
    ctx.fill();
  }

  update() {
    if (this.x + this.size >= canvas.width || this.x - this.size <= 0) {
      this.velX = -this.velX;
    }

    if (this.y + this.size >= canvas.height || this.y - this.size <= 0) {
      this.velY = -this.velY;
    }

    this.x += this.velX;
    this.y += this.velY;
  }
}

// Player ball class
class PlayerBall extends Ball {
  constructor(x, y, size, color) {
    super(x, y, 0, 0, color, size);

    // Movement flags
    this.controls = {
      left: false,
      right: false,
      up: false,
      down: false,
    };

    this.speed = 5;
    this.hits = 0;

    this.setControls();
  }

  setControls() {
    window.addEventListener('keydown', e => {
      if (e.key === 'a' || e.key === 'ArrowLeft') this.controls.left = true;
      if (e.key === 'd' || e.key === 'ArrowRight') this.controls.right = true;
      if (e.key === 'w' || e.key === 'ArrowUp') this.controls.up = true;
      if (e.key === 's' || e.key === 'ArrowDown') this.controls.down = true;
    });

    window.addEventListener('keyup', e => {
      if (e.key === 'a' || e.key === 'ArrowLeft') this.controls.left = false;
      if (e.key === 'd' || e.key === 'ArrowRight') this.controls.right = false;
      if (e.key === 'w' || e.key === 'ArrowUp') this.controls.up = false;
      if (e.key === 's' || e.key === 'ArrowDown') this.controls.down = false;
    });
  }

  move() {
    if (this.controls.left) this.x -= this.speed;
    if (this.controls.right) this.x += this.speed;
    if (this.controls.up) this.y -= this.speed;
    if (this.controls.down) this.y += this.speed;
  }

  checkCollision(balls) {
  balls.forEach(ball => {
    const dx = this.x - ball.x;
    const dy = this.y - ball.y;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < this.size + ball.size) {

      // If ball has not been counted as hit recently
      if (!ball.hitCooldown) {

        // Change player color
        this.color = ball.color;

        // Increase hit count by 1 only
        this.hits++;

        // Add cooldown to prevent repeated hits
        ball.hitCooldown = true;

        // Remove cooldown after 300 ms
        setTimeout(() => {
          ball.hitCooldown = false;
        }, 300);
      }
    }
  });
}

}

// Create 10 normal balls
let balls = [];
while (balls.length < 10) {
  let size = random(10, 20);
  let ball = new Ball(
    random(size, canvas.width - size),
    random(size, canvas.height - size),
    random(-5, 5),
    random(-5, 5),
    `rgb(${random(0,255)}, ${random(0,255)}, ${random(0,255)})`,
    size
  );
  balls.push(ball);
}

// Create player ball
let player = new PlayerBall(200, 200, 25, '#ffffff');

// Animation loop
function loop() {
  ctx.fillStyle = "rgba(0, 0, 0, 0.25)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  balls.forEach(ball => {
    ball.draw();
    ball.update();
  });

  player.move();
  player.draw();

  player.checkCollision(balls);

  // Display hits
  ctx.fillStyle = "white";
  ctx.font = "20px Arial";
  ctx.fillText("Hits: " + player.hits, 20, 30);

  requestAnimationFrame(loop);
}

loop();
