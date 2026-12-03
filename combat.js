import { checkCollision } from './collision.js';

export const attackBox = {
    x: 0,
    y: 0,
    size: 30,
    color: '#f1c40f',
    activeTimer: 0,
    damage: 35,
    knockbackForce: 12,
    hitEnemies: [] // Список врагов, которых уже задел текущий взмах
};

export function triggerAttack() {
    if (attackBox.activeTimer > 0) return;

    attackBox.activeTimer = 10;
    attackBox.hitEnemies = []; // Очищаем список попаданий для нового удара
}

// Теперь функция принимает целый массив врагов (enemies)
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

    // Проверяем столкновение кубика удара с каждым врагом из списка
    for (const enemy of enemies) {
        // Если враг жив, мы его еще не били этим взмахом и кубик удара его задел:
        if (enemy.hp > 0 && !attackBox.hitEnemies.includes(enemy) && checkCollision(attackBox, enemy)) {
            enemy.hp -= attackBox.damage;
            attackBox.hitEnemies.push(enemy); // Запоминаем, что этому врагу урон уже нанесен

            // Отбрасываем врага от удара
            enemy.knockbackX = player.dirX * attackBox.knockbackForce;
            enemy.knockbackY = player.dirY * attackBox.knockbackForce;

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
