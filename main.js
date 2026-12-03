import { player, updatePlayer, drawPlayer, resetPlayer } from './player.js';
// Импортируем массив врагов и функции работы со списком
import { enemies, updateEnemies, drawEnemies, resetEnemies } from './enemy.js';
import { keys, isAttackPressed, resetAttackPress } from './input.js';
import { triggerAttack, updateAttack, drawAttack } from './combat.js';
import { obstacles, drawObstacles } from './obstacles.js';
import { drawUI } from './ui.js';

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Создаем первого врага при самом запуске игры
resetEnemies(canvas, player, obstacles);

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Если герой погиб и нажата R — сбрасываем игрока и список врагов
    if (player.hp <= 0 && keys.KeyR) {
        resetPlayer();
        resetEnemies(canvas, player, obstacles);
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
