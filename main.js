import { player, updatePlayer, drawPlayer } from './player.js';
import { enemy, drawEnemy } from './enemy.js';
import { isAttackPressed, resetAttackPress } from './input.js';
import { triggerAttack, updateAttack, drawAttack } from './combat.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

function gameLoop() {
    // 1. Очищаем холст
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // 2. Проверяем, нажал ли игрок левую кнопку мыши для атаки
    if (isAttackPressed) {
        triggerAttack();
        resetAttackPress(); // Сразу сбрасываем нажатие, чтобы клик сработал один раз
    }

    // 3. Обновляем героя и активную атаку
    updatePlayer(canvas, enemy);
    updateAttack(player, enemy);

    // 4. Рисуем все объекты по порядку
    drawEnemy(ctx);
    drawPlayer(ctx);
    drawAttack(ctx);

    // 5. Запускаем следующий кадр
    requestAnimationFrame(gameLoop);
}

gameLoop();
