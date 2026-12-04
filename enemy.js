import { checkCollision } from './collision.js';
import { createFastEnemy } from './enemies/fastEnemy.js';
import { createTankEnemy } from './enemies/tankEnemy.js';
import { createBomberEnemy } from './enemies/bomberEnemy.js';

export const enemies = [];

let spawnTimer = 0;
// 👇 ВОТ ЭТА ЦИФРА: 60 кадров = 1 секунда (180 = 3 секунды, 600 = 10 секунд)
const SPAWN_INTERVAL = 180;

export function spawnEnemy(canvas, player, obstacles) {
    const roll = Math.random();
    let newEnemy;

    if (roll < 0.5) {
        newEnemy = createFastEnemy(0, 0);
    } else if (roll < 0.75) {
        newEnemy = createTankEnemy(0, 0);
    } else {
        newEnemy = createBomberEnemy(0, 0);
    }

    let validPosition = false;
    let attempts = 0;

    while (!validPosition && attempts < 60) {
        attempts++;
        newEnemy.x = Math.floor(Math.random() * (canvas.width - newEnemy.size));
        newEnemy.y = Math.floor(Math.random() * (canvas.height - newEnemy.size));

        const distToPlayer = Math.hypot(player.x - newEnemy.x, player.y - newEnemy.y);
        const tooCloseToPlayer = distToPlayer < 180;

        const hitPlayer = checkCollision(newEnemy, player);
        const hitObstacle = checkObstacleCollision(newEnemy, obstacles);
        // Проверяем, не столкнулся ли при спавне с кем-то из врагов
        const hitOtherEnemy = getCollidedEnemy(newEnemy, enemies) !== null;

        if (!tooCloseToPlayer && !hitPlayer && !hitObstacle && !hitOtherEnemy) {
            validPosition = true;
        }
    }

    enemies.push(newEnemy);
}

export function resetEnemies(canvas, player, obstacles) {
    enemies.length = 0;
    spawnTimer = 0;
    enemies.push(createFastEnemy(550, 280));
}

export function updateEnemies(canvas, player, obstacles) {
    if (player.hp <= 0) return;

    // Таймер появления нового врага
    spawnTimer++;
    if (spawnTimer >= SPAWN_INTERVAL) {
        spawnEnemy(canvas, player, obstacles);
        spawnTimer = 0;
    }

    for (let i = enemies.length - 1; i >= 0; i--) {
        const enemy = enemies[i];
        // На случай, если этот враг уже был взорван другим подрывником в этом же кадре
        if (!enemy) continue;

        // Если врага убил игрок — начисляем очки и удаляем
        if (enemy.hp <= 0) {
            player.score += enemy.reward;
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
            let collidedEnemy = null; // Сюда запишем другого врага, если столкнулись с ним

            // Шаг по X
            enemy.x += dirX * enemy.speed;
            if (checkCollision(enemy, player)) {
                enemy.x = prevX;
                hitPlayer = true;
            } else if (checkObstacleCollision(enemy, obstacles)) {
                enemy.x = prevX;
            } else {
                const other = getCollidedEnemy(enemy, enemies);
                if (other) {
                    enemy.x = prevX;
                    collidedEnemy = other;
                }
            }

            // Шаг по Y
            enemy.y += dirY * enemy.speed;
            if (checkCollision(enemy, player)) {
                enemy.y = prevY;
                hitPlayer = true;
            } else if (checkObstacleCollision(enemy, obstacles)) {
                enemy.y = prevY;
            } else {
                const other = getCollidedEnemy(enemy, enemies);
                if (other) {
                    enemy.y = prevY;
                    collidedEnemy = other;
                }
            }

            // 1. ЕСЛИ СТОЛКНУЛИСЬ С ДРУГИМ ВРАГОМ (взрыв подрывника о других мобов!)
            if (collidedEnemy) {
                // Если текущий враг — подрывник, ИЛИ тот, в кого врезались — подрывник:
                if (enemy.type === 'bomber' || collidedEnemy.type === 'bomber') {
                    // Находим точный индекс второго врага в списке
                    const otherIndex = enemies.indexOf(collidedEnemy);
                    
                    // Удаляем обоих (сначала того, у кого индекс больше, чтобы не сбить нумерацию!)
                    if (otherIndex > i) {
                        enemies.splice(otherIndex, 1);
                        enemies.splice(i, 1);
                    } else if (otherIndex !== -1) {
                        enemies.splice(i, 1);
                        enemies.splice(otherIndex, 1);
                        i--; // Корректируем счетчик цикла после удаления двух элементов
                    }
                    continue; // Переходим к следующему врагу
                }
            }

            // 2. ЕСЛИ ВРАГ ДОШЕЛ ДО ИГРОКА:
            if (hitPlayer) {
                if (enemy.type === 'bomber') {
                    player.hp = 0;          // Мгновенная гибель игрока (100% урон)
                    enemies.splice(i, 1);   // Подрывник исчезает
                    continue;
                }

                if (player.invulnTimer === 0) {
                    player.hp -= enemy.damage;
                    if (player.hp < 0) player.hp = 0;

                    player.invulnTimer = 30;
                    player.knockbackX = dirX * 12;
                    player.knockbackY = dirY * 12;

                    const resist = enemy.knockbackResist || 1;
                    enemy.knockbackX = -dirX * 6 * resist;
                    enemy.knockbackY = -dirY * 6 * resist;
                }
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

// Возвращает объект другого врага, с которым произошло столкновение (или null, если никого не задели)
function getCollidedEnemy(currentEnemy, allEnemies) {
    for (const other of allEnemies) {
        if (other !== currentEnemy && checkCollision(currentEnemy, other)) {
            return other;
        }
    }
    return null;
}

export function drawEnemies(ctx) {
    for (const enemy of enemies) {
        ctx.fillStyle = enemy.color;
        ctx.fillRect(enemy.x, enemy.y, enemy.size, enemy.size);

        if (enemy.type === 'tank') {
            ctx.strokeStyle = '#1a5276';
            ctx.lineWidth = 3;
            ctx.strokeRect(enemy.x, enemy.y, enemy.size, enemy.size);
        }

        if (enemy.type === 'bomber') {
            ctx.fillStyle = Math.floor(Date.now() / 150) % 2 === 0 ? '#ff0000' : '#ffff00';
            ctx.fillRect(enemy.x + 9, enemy.y + 9, 12, 12);
        }

        ctx.fillStyle = '#550000';
        ctx.fillRect(enemy.x, enemy.y - 10, enemy.size, 6);

        const healthWidth = (enemy.hp / enemy.maxHp) * enemy.size;
        ctx.fillStyle = '#2ecc71';
        ctx.fillRect(enemy.x, enemy.y - 10, healthWidth, 6);
    }
}
