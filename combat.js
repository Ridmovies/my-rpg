import { checkCollision } from './collision.js';

export const attackBox = {
    x: 0,
    y: 0,
    size: 30,
    color: '#f1c40f',
    activeTimer: 0,
    damage: 35,
    hasHit: false
};

export function triggerAttack() {
    if (attackBox.activeTimer > 0) return;

    attackBox.activeTimer = 10;
    attackBox.hasHit = false;
}

export function updateAttack(player, enemy) {
    if (attackBox.activeTimer <= 0) return;

    attackBox.activeTimer--;

    // Находим центр героя
    const playerCenterX = player.x + player.size / 2;
    const playerCenterY = player.y + player.size / 2;

    // Расстояние, на которое выдвигается кубик удара от центра героя
    const reach = (player.size + attackBox.size) / 2;

    // Вычисляем центр кубика удара с учетом направления взгляда (включая диагонали)
    const attackCenterX = playerCenterX + player.dirX * reach;
    const attackCenterY = playerCenterY + player.dirY * reach;

    // Переводим координаты центра в левый верхний угол квадрата (для отрисовки и коллизии)
    attackBox.x = attackCenterX - attackBox.size / 2;
    attackBox.y = attackCenterY - attackBox.size / 2;

    // Проверяем попадание по врагу
    if (enemy.isAlive && !attackBox.hasHit && checkCollision(attackBox, enemy)) {
        enemy.hp -= attackBox.damage;
        attackBox.hasHit = true;

        if (enemy.hp <= 0) {
            enemy.hp = 0;
            enemy.isAlive = false;
        }
    }
}

export function drawAttack(ctx) {
    if (attackBox.activeTimer > 0) {
        ctx.fillStyle = attackBox.color;
        ctx.fillRect(attackBox.x, attackBox.y, attackBox.size, attackBox.size);
    }
}
