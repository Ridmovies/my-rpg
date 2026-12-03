import { keys } from './input.js';
import { checkCollision } from './collision.js';

export const player = {
    x: 380,
    y: 280,
    size: 40,
    color: '#d9381e',
    speed: 4,
    dirX: 1,
    dirY: 0,
    hp: 100,
    maxHp: 100,
    knockbackX: 0,
    knockbackY: 0,
    invulnTimer: 0,
    score: 0             // Счетчик очков героя
};

export function resetPlayer() {
    player.x = 380;
    player.y = 280;
    player.hp = player.maxHp;
    player.knockbackX = 0;
    player.knockbackY = 0;
    player.invulnTimer = 0;
    player.score = 0;    // Обнуляем очки при старте новой игры
}


// Теперь принимаем список enemies вместо одного enemy
export function updatePlayer(canvas, enemies, obstacles) {
    if (player.hp <= 0) return;

    if (player.invulnTimer > 0) {
        player.invulnTimer--;
    }

    // 1. Обработка отбрасывания героя
    if (Math.abs(player.knockbackX) > 0.1 || Math.abs(player.knockbackY) > 0.1) {
        const prevX = player.x;
        const prevY = player.y;

        player.x += player.knockbackX;
        if (checkListCollision(player, obstacles)) player.x = prevX;

        player.y += player.knockbackY;
        if (checkListCollision(player, obstacles)) player.y = prevY;

        clampPlayerToCanvas(canvas);

        player.knockbackX *= 0.8;
        player.knockbackY *= 0.8;
        return;
    }

    // 2. Обычное движение от клавиш
    const prevX = player.x;
    const prevY = player.y;

    let moveX = 0;
    let moveY = 0;

    if (keys.KeyA || keys.ArrowLeft) moveX = -1;
    if (keys.KeyD || keys.ArrowRight) moveX = 1;
    if (keys.KeyW || keys.ArrowUp) moveY = -1;
    if (keys.KeyS || keys.ArrowDown) moveY = 1;

    if (moveX !== 0 || moveY !== 0) {
        player.dirX = moveX;
        player.dirY = moveY;
    }

    // Шаг по X (проверяем столкновение со всеми врагами и колоннами)
    player.x += moveX * player.speed;
    if (checkListCollision(player, enemies) || checkListCollision(player, obstacles)) {
        player.x = prevX;
    }

    // Шаг по Y
    player.y += moveY * player.speed;
    if (checkListCollision(player, enemies) || checkListCollision(player, obstacles)) {
        player.y = prevY;
    }

    clampPlayerToCanvas(canvas);
}

// Универсальная проверка столкновения героя с любым списком объектов (врагами или колоннами)
function checkListCollision(playerObj, list) {
    for (const item of list) {
        if (checkCollision(playerObj, item)) return true;
    }
    return false;
}

function clampPlayerToCanvas(canvas) {
    if (player.x < 0) player.x = 0;
    if (player.y < 0) player.y = 0;
    if (player.x + player.size > canvas.width) player.x = canvas.width - player.size;
    if (player.y + player.size > canvas.height) player.y = canvas.height - player.size;
}

export function drawPlayer(ctx) {
    if (player.hp <= 0) return;

    if (player.invulnTimer > 0 && Math.floor(player.invulnTimer / 4) % 2 === 0) {
        ctx.fillStyle = '#ffffff';
    } else {
        ctx.fillStyle = player.color;
    }
    ctx.fillRect(player.x, player.y, player.size, player.size);

    ctx.fillStyle = '#ffffff';
    const eyeSize = 6;
    const centerX = player.x + (player.size - eyeSize) / 2;
    const centerY = player.y + (player.size - eyeSize) / 2;
    const eyeX = centerX + player.dirX * 13;
    const eyeY = centerY + player.dirY * 13;

    ctx.fillRect(eyeX, eyeY, eyeSize, eyeSize);
}
