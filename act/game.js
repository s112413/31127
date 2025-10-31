const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// === 角色設定 ===
const player = {
  x: 100,
  y: 100,
  width: 32,
  height: 32,
  color: "#4af",
  speed: 3,
  vx: 0,
  vy: 0,
  jumpPower: -10,
  onGround: false
};

// === 重力與平台設定 ===
const gravity = 0.5;
const floorHeight = 550;

const platforms = [
  { x: 0, y: floorHeight, width: 800, height: 50, color: "#555" },
  { x: 200, y: 400, width: 150, height: 20, color: "#666" },
  { x: 500, y: 300, width: 120, height: 20, color: "#666" }
];

// === 鍵盤輸入 ===
const keys = {};
window.addEventListener("keydown", (e) => keys[e.key] = true);
window.addEventListener("keyup", (e) => keys[e.key] = false);

function update() {
  player.vx = 0;

  if (keys["ArrowLeft"]) player.vx = -player.speed;
  if (keys["ArrowRight"]) player.vx = player.speed;
  if (keys[" "] && player.onGround) {
    player.vy = player.jumpPower;
    player.onGround = false;
  }

  // 套用重力
  player.vy += gravity;
  player.x += player.vx;
  player.y += player.vy;

  // 碰撞偵測（平台）
  player.onGround = false;
  for (const p of platforms) {
    if (
      player.x < p.x + p.width &&
      player.x + player.width > p.x &&
      player.y + player.height > p.y &&
      player.y + player.height < p.y + p.height
    ) {
      // 腳踩到平台
      player.y = p.y - player.height;
      player.vy = 0;
      player.onGround = true;
    }
  }

  // 邊界限制
  if (player.x < 0) player.x = 0;
  if (player.x + player.width > canvas.width) player.x = canvas.width - player.width;
  if (player.y > canvas.height) player.y = canvas.height - player.height;
}

function draw() {
  ctx.fillStyle = "#111";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // 繪製平台
  for (const p of platforms) {
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x, p.y, p.width, p.height);
  }

  // 繪製角色
  ctx.fillStyle = player.color;
  ctx.fillRect(player.x, player.y, player.width, player.height);
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();