// Ключ, под которым таблица рекордов будет храниться в памяти браузера (localStorage)
const STORAGE_KEY = 'my_rpg_top_scores';

// Получаем список рекордов из памяти браузера
export function getHighScores() {
    const data = localStorage.getItem(STORAGE_KEY);
    // Если рекордов еще нет — возвращаем пустой массив []
    return data ? JSON.parse(data) : [];
}

// Сохраняем новый результат (ник и очки) в Топ-5
export function saveHighScore(nickname, score) {
    // Если игрок оставил поле пустым — запишем его как "Безымянный"
    const cleanName = nickname.trim() || 'Безымянный';
    const scores = getHighScores();

    // Добавляем новую запись
    scores.push({ name: cleanName, score: score });

    // Сортируем от большего счета к меньшему
    scores.sort((a, b) => b.score - a.score);

    // Оставляем только 5 лучших результатов
    const top5 = scores.slice(0, 5);

    // Записываем обновленный список обратно в память браузера
    localStorage.setItem(STORAGE_KEY, JSON.stringify(top5));
    return top5;
}

// Отрисовываем список Топ-5 внутри HTML-списка <ol id="leaderboard-list">
export function renderLeaderboard(listElement) {
    const scores = getHighScores();
    listElement.innerHTML = ''; // Очищаем старый список перед обновлением

    if (scores.length === 0) {
        listElement.innerHTML = '<li style="list-style:none; color:#777;">Пока нет рекордов</li>';
        return;
    }

    for (const item of scores) {
        const li = document.createElement('li');
        li.textContent = `${item.name} — ${item.score} очков`;
        listElement.appendChild(li);
    }
}
