import { checkCollision } from './collision.js';

export const attackBox = {
    x: 0,
    y: 0,
    size: 30,
    color: '#f1c40f',
    activeTimer: 0,
    damage: 35,
    knockbackForce: 12,
    hitEnemies: []
};

export function triggerAttack() {
    if (attackBox.activeTimer > 0) return;

    attackBox.activeTimer = 10;
    attackBox.hitEnemies = [];
}

export function updateAttack(player, enemies) {
    if (attackBox.activeTimer <= 0) return;

    attackBox.activeTimer--;

    const playerCenterX = player.x + player.size / 2;
    const playerCenterY = player.y + player.size / 2;
    const reach = (player.size + attackBox.size) / 2;

    const attackCenterX = playerCenterX + player.dirX * reach;
    const attackCenterY = playerCenterY + player.dirY * reach;

    attackBox.x = attackCenterX - attackBox.size / 2;
    attackBox.y = attackCenterY - attackBox.size / 2;

    for (const enemy of enemies) {
        if (enemy.hp > 0 && !attackBox.hitEnemies.includes(enemy) && checkCollision(attackBox, enemy)) {
            enemy.hp -= attackBox.damage;
            attackBox.hitEnemies.push(enemy);

            // Учитываем тяжесть врага (knockbackResist)
            const resist = enemy.knockbackResist || 1;
            enemy.knockbackX = player.dirX * attackBox.knockbackForce * resist;
            enemy.knockbackY = player.dirY * attackBox.knockbackForce * resist;

            if (enemy.hp < 0) {
                enemy.hp = 0;
            }
        }
    }
}

export function drawAttack(ctx) {
    if (attackBox.activeTimer > 0) {
        ctx.fillStyle = attackBox.color;
        ctx.fillRect(attackBox.x, attackBox.y, attackBox.size, attackBox.size);
    }
}
