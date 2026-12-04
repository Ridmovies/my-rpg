import { saveHighScore, renderLeaderboard } from './leaderboard.js';

const hpFillElement = document.getElementById('hp-fill');
const hpTextElement = document.getElementById('hp-text');
const scoreTextElement = document.getElementById('score-text');

// Элементы окна поражения и рекордов
const gameOverScreen = document.getElementById('game-over-screen');
const finalScoreText = document.getElementById('final-score-text');
const saveScoreForm = document.getElementById('save-score-form');
const nicknameInput = document.getElementById('nickname-input');
const saveScoreBtn = document.getElementById('save-score-btn');
const leaderboardList = document.getElementById('leaderboard-list');
const restartBtn = document.getElementById('restart-btn');

let isGameOverShown = false; // Флаг, чтобы окно открылось ровно один раз при гибели
let currentScoreToSave = 0;

// Обработчик нажатия кнопки «Сохранить»
saveScoreBtn.addEventListener('click', () => {
    saveHighScore(nicknameInput.value, currentScoreToSave);
    renderLeaderboard(leaderboardList);
    saveScoreForm.classList.add('hidden'); // Прячем форму после сохранения, чтобы не сохранить дважды
});

// Также разрешаем сохранить рекорд нажатием Enter в поле ввода ника
nicknameInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        saveScoreBtn.click();
    }
});

// Функция для подключения кнопки «Играть заново» из main.js
export function onRestartClick(callback) {
    restartBtn.addEventListener('click', callback);
}

// Функция скрытия окна поражения при начале новой игры
export function hideGameOver() {
    isGameOverShown = false;
    gameOverScreen.classList.add('hidden');
}

export function drawUI(ctx, canvas, player) {
    // 1. Обновляем полоску HP и текущий счет
    const hpPercent = (player.hp / player.maxHp) * 100;
    hpFillElement.style.width = `${hpPercent}%`;
    hpTextElement.textContent = `HP: ${player.hp} / ${player.maxHp}`;
    scoreTextElement.textContent = player.score;

    // 2. Если герой погиб — показываем HTML-окно с вводом ника и Топ-5 рекордов
    if (player.hp <= 0 && !isGameOverShown) {
        isGameOverShown = true;
        currentScoreToSave = player.score;

        finalScoreText.textContent = player.score;
        saveScoreForm.classList.remove('hidden'); // Показываем форму ввода ника
        renderLeaderboard(leaderboardList);       // Загружаем актуальный Топ-5
        gameOverScreen.classList.remove('hidden');
    }
}
