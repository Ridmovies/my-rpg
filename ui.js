const hpFillElement = document.getElementById('hp-fill');
const hpTextElement = document.getElementById('hp-text');
const scoreTextElement = document.getElementById('score-text');

export function drawUI(ctx, canvas, player) {
    // 1. Обновляем полоску HP слева
    const hpPercent = (player.hp / player.maxHp) * 100;
    hpFillElement.style.width = `${hpPercent}%`;
    hpTextElement.textContent = `HP: ${player.hp} / ${player.maxHp}`;

    // 2. Обновляем счетчик очков справа
    scoreTextElement.textContent = player.score;

    // 3. Экран "Вы погибли" (заодно покажем на нем итоговый счет!)
    if (player.hp <= 0) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#e74c3c';
        ctx.font = 'bold 48px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('ВЫ ПОГИБЛИ', canvas.width / 2, canvas.height / 2 - 30);

        ctx.fillStyle = '#f1c40f';
        ctx.font = 'bold 24px sans-serif';
        ctx.fillText(`Итоговый счет: ${player.score}`, canvas.width / 2, canvas.height / 2 + 10);

        ctx.fillStyle = '#ffffff';
        ctx.font = '18px sans-serif';
        ctx.fillText('Нажмите R, чтобы начать заново', canvas.width / 2, canvas.height / 2 + 45);

        ctx.textAlign = 'left';
    }
}
