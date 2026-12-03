// Список (массив) всех препятствий на карте
export const obstacles = [
    {
        x: 200,          // Позиция слева
        y: 180,          // Позиция сверху
        width: 60,       // Ширина колонны
        height: 160,     // Высота колонны (вытянутый прямоугольник)
        color: '#555c66' // Каменно-серый цвет
    }
];

// Функция рисования всех препятствий на холсте
export function drawObstacles(ctx) {
    // Проходим циклом по каждому препятствию из списка obstacles
    for (const obs of obstacles) {
        // Рисуем само тело колонны
        ctx.fillStyle = obs.color;
        ctx.fillRect(obs.x, obs.y, obs.width, obs.height);

        // Добавим легкую темную обводку, чтобы колонна выглядела объемнее
        ctx.strokeStyle = '#333840';
        ctx.lineWidth = 3;
        ctx.strokeRect(obs.x, obs.y, obs.width, obs.height);
    }
}
