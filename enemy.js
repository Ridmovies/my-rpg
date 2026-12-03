import { checkCollision } from './collision.js';

// Теперь здесь хранится список (массив) всех активных врагов на арене
export const enemies = [];

// Таймер появления нового врага (60 кадров = 1 секунда, значит 600 кадров = 10 секунд)
let spawnTimer = 0;
const SPAWN_INTERVAL = 600;

// Функция создания одного нового врага в свободном месте
export function spawnEnemy(canvas, player, obstacles) {
    const newEnemy = {
        x: 550,
        y: 280,
        size: 40,
        color: '#8e44ad',
        hp: 100,
        maxHp: 100,
        speed: 2,
        aggroRange: 450,
        knockbackX: 0,
        knockbackY: 0,
        damage: 15,
        reward: 10       // Сколько очков дают за победу над этим мобом
    };

    // Ищем свободную точку на поле (чтобы не заспавниться в игроке, колонне или другом враге)
    let validPosition = false;
    let attempts = 0; // Защита от бесконечного цикла, если вся арена заполнена

    while (!validPosition && attempts < 50) {
        attempts++;
        newEnemy.x = Math.floor(Math.random() * (canvas.width - newEnemy.size));
        newEnemy.y = Math.floor(Math.random() * (canvas.height - newEnemy.size));

        // Проверяем героя и колонны
        const hitPlayer = checkCollision(newEnemy, player);
        const hitObstacle = checkObstacleCollision(newEnemy, obstacles);
        const hitOtherEnemy = checkOtherEnemiesCollision(newEnemy, enemies);

        if (!hitPlayer && !hitObstacle && !hitOtherEnemy) {
            validPosition = true;
        }
    }

    // Добавляем нового врага в общий список
    enemies.push(newEnemy);
}

// Сброс всех врагов при старте или рестарте (на клавишу R)
export function resetEnemies(canvas, player, obstacles) {
    enemies.length = 0; // Полностью очищаем список врагов
    spawnTimer = 0;     // Сбрасываем таймер
    // Сразу спавним первого врага, чтобы не ждать 10 секунд в начале игры
    spawnEnemy(canvas, player, obstacles);
}

// Обновление всех врагов и таймера спавна (вызывается каждый кадр)
export function updateEnemies(canvas, player, obstacles) {
    if (player.hp <= 0) return;

    // 1. ТАЙМЕР ПОЯВЛЕНИЯ НОВОГО ВРАГА КАЖДЫЕ 10 СЕКУНД
    spawnTimer++;
    if (spawnTimer >= SPAWN_INTERVAL) {
        spawnEnemy(canvas, player, obstacles);
        spawnTimer = 0; // Обнуляем таймер для следующих 10 секунд
    }

    // 2. ОБНОВЛЯЕМ КАЖДОГО ВРАГА ИЗ СПИСКА
    // Идем с конца списка (i--), чтобы можно было безопасно удалить побежденного врага
    for (let i = enemies.length - 1; i >= 0; i--) {
        const enemy = enemies[i];

        // Если здоровье врага упало до 0 — начисляем очки и удаляем его из списка
        if (enemy.hp <= 0) {
            player.score += enemy.reward; // Прибавляем очки герою!
            enemies.splice(i, 1);
            continue;
        }

        // Обработка отбрасывания (knockback)
        if (Math.abs(enemy.knockbackX) > 0.1 || Math.abs(enemy.knockbackY) > 0.1) {
            const prevX = enemy.x;
            const prevY = enemy.y;

            enemy.x += enemy.knockbackX;
            if (checkObstacleCollision(enemy, obstacles)) enemy.x = prevX;

            enemy.y += enemy.knockbackY;
            if (checkObstacleCollision(enemy, obstacles)) enemy.y = prevY;

            if (enemy.x < 0) enemy.x = 0;
            if (enemy.y < 0) enemy.y = 0;
            if (enemy.x + enemy.size > canvas.width) enemy.x = canvas.width - enemy.size;
            if (enemy.y + enemy.size > canvas.height) enemy.y = canvas.height - enemy.size;

            enemy.knockbackX *= 0.8;
            enemy.knockbackY *= 0.8;
            continue;
        }

        // Преследование героя
        const dx = player.x - enemy.x;
        const dy = player.y - enemy.y;
        const distance = Math.hypot(dx, dy);

        if (distance < enemy.aggroRange && distance > 0) {
            const dirX = dx / distance;
            const dirY = dy / distance;

            const prevX = enemy.x;
            const prevY = enemy.y;
            let hitPlayer = false;

            // Шаг по X (проверяем игрока, колонны и других врагов)
            enemy.x += dirX * enemy.speed;
            if (checkCollision(enemy, player)) {
                enemy.x = prevX;
                hitPlayer = true;
            } else if (checkObstacleCollision(enemy, obstacles) || checkOtherEnemiesCollision(enemy, enemies)) {
                enemy.x = prevX;
            }

            // Шаг по Y
            enemy.y += dirY * enemy.speed;
            if (checkCollision(enemy, player)) {
                enemy.y = prevY;
                hitPlayer = true;
            } else if (checkObstacleCollision(enemy, obstacles) || checkOtherEnemiesCollision(enemy, enemies)) {
                enemy.y = prevY;
            }

            // Нанесение урона герою при столкновении
            if (hitPlayer && player.invulnTimer === 0) {
                player.hp -= enemy.damage;
                if (player.hp < 0) player.hp = 0;

                player.invulnTimer = 30;
                player.knockbackX = dirX * 12;
                player.knockbackY = dirY * 12;

                enemy.knockbackX = -dirX * 6;
                enemy.knockbackY = -dirY * 6;
            }
        }
    }
}

function checkObstacleCollision(enemyObj, obstacles) {
    for (const obs of obstacles) {
        if (checkCollision(enemyObj, obs)) return true;
    }
    return false;
}

// Проверяем, не сталкивается ли враг с другими врагами из списка
function checkOtherEnemiesCollision(currentEnemy, allEnemies) {
    for (const other of allEnemies) {
        // Не проверяем врага самого с собой!
        if (other !== currentEnemy && checkCollision(currentEnemy, other)) {
            return true;
        }
    }
    return false;
}

// Рисуем всех живых врагов из списка
export function drawEnemies(ctx) {
    for (const enemy of enemies) {
        ctx.fillStyle = enemy.color;
        ctx.fillRect(enemy.x, enemy.y, enemy.size, enemy.size);

        ctx.fillStyle = '#550000';
        ctx.fillRect(enemy.x, enemy.y - 10, enemy.size, 6);

        const healthWidth = (enemy.hp / enemy.maxHp) * enemy.size;
        ctx.fillStyle = '#2ecc71';
        ctx.fillRect(enemy.x, enemy.y - 10, healthWidth, 6);
    }
}
