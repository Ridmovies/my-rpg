import { keys } from './input.js';
import { checkCollision } from './collision.js';

export const player = {
    x: 380,
    y: 280,
    size: 40,
    color: '#d9381e',
    speed: 4,
    // Вектор взгляда по осям X и Y:
    // dirX: -1 (влево), 0 (прямо), 1 (вправо)
    // dirY: -1 (вверх), 0 (прямо), 1 (вниз)
    dirX: 1,
    dirY: 0
};

export function updatePlayer(canvas, enemy) {
    const prevX = player.x;
    const prevY = player.y;

    // 1. Определяем, куда игрок хочет пойти прямо сейчас (по X и по Y)
    let moveX = 0;
    let moveY = 0;

    if (keys.KeyA || keys.ArrowLeft) moveX = -1;
    if (keys.KeyD || keys.ArrowRight) moveX = 1;
    if (keys.KeyW || keys.ArrowUp) moveY = -1;
    if (keys.KeyS || keys.ArrowDown) moveY = 1;

    // 2. Если игрок нажал хотя бы одну клавишу движения — обновляем направление взгляда
    // (а если отпустил все клавиши — герой продолжает смотреть туда, куда шел последним)
    if (moveX !== 0 || moveY !== 0) {
        player.dirX = moveX;
        player.dirY = moveY;
    }

    // 3. Двигаемся по горизонтали и проверяем столкновение с врагом
    player.x += moveX * player.speed;
    if (enemy.isAlive && checkCollision(player, enemy)) {
        player.x = prevX;
    }

    // 4. Двигаемся по вертикали и проверяем столкновение с врагом
    player.y += moveY * player.speed;
    if (enemy.isAlive && checkCollision(player, enemy)) {
        player.y = prevY;
    }

    // 5. Не даем выйти за рамки поля
    if (player.x < 0) player.x = 0;
    if (player.y < 0) player.y = 0;
    if (player.x + player.size > canvas.width) player.x = canvas.width - player.size;
    if (player.y + player.size > canvas.height) player.y = canvas.height - player.size;
}

export function drawPlayer(ctx) {
    ctx.fillStyle = player.color;
    ctx.fillRect(player.x, player.y, player.size, player.size);

    // Рисуем белую точку-индикатор взгляда во всех 8 направлениях (включая углы!)
    ctx.fillStyle = '#ffffff';
    const eyeSize = 6;
    // Вычисляем центр героя
    const centerX = player.x + (player.size - eyeSize) / 2;
    const centerY = player.y + (player.size - eyeSize) / 2;
    // Сдвигаем точку от центра на 13 пикселей в сторону взгляда (dirX и dirY)
    const eyeX = centerX + player.dirX * 13;
    const eyeY = centerY + player.dirY * 13;

    ctx.fillRect(eyeX, eyeY, eyeSize, eyeSize);
}
