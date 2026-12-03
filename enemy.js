export const enemy = {
    x: 550,
    y: 280,
    size: 40,
    color: '#8e44ad',
    hp: 100,         // Текущее здоровье врага
    maxHp: 100,      // Максимальное здоровье
    isAlive: true    // Жив ли враг (когда станет false, он исчезнет)
};

export function drawEnemy(ctx) {
    // Если враг побежден — ничего не рисуем
    if (!enemy.isAlive) return;

    // 1. Рисуем самого врага
    ctx.fillStyle = enemy.color;
    ctx.fillRect(enemy.x, enemy.y, enemy.size, enemy.size);

    // 2. Рисуем фон полоски здоровья над врагом (темно-красный)
    ctx.fillStyle = '#550000';
    ctx.fillRect(enemy.x, enemy.y - 10, enemy.size, 6);

    // 3. Рисуем само оставшееся здоровье (ярко-зеленое)
    const healthWidth = (enemy.hp / enemy.maxHp) * enemy.size;
    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(enemy.x, enemy.y - 10, healthWidth, 6);
}
