import { player, updatePlayer, drawPlayer, resetPlayer } from './player.js';
import { enemies, updateEnemies, drawEnemies, resetEnemies } from './enemy.js';
import { keys, isAttackPressed, resetAttackPress } from './input.js';
import { triggerAttack, updateAttack, drawAttack } from './combat.js';
import { obstacles, drawObstacles } from './obstacles.js';
import { drawUI, hideGameOver, onRestartClick } from './ui.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Общая функция полного перезапуска игры
function restartGame() {
    resetPlayer();
    resetEnemies(canvas, player, obstacles);
    hideGameOver();
}

// Подключаем перезапуск к кнопке на экране поражения
onRestartClick(restartGame);

// Первый запуск
resetEnemies(canvas, player, obstacles);

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Перезапуск по клавише R после поражения
    if (player.hp <= 0 && keys.KeyR) {
        restartGame();
    }

    if (isAttackPressed && player.hp > 0) {
        triggerAttack();
        resetAttackPress();
    }

    updatePlayer(canvas, enemies, obstacles);
    updateEnemies(canvas, player, obstacles);
    updateAttack(player, enemies);

    drawObstacles(ctx);
    drawEnemies(ctx);
    drawPlayer(ctx);
    drawAttack(ctx);

    drawUI(ctx, canvas, player);

    requestAnimationFrame(gameLoop);
}

gameLoop();
