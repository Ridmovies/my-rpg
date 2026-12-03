// Универсальная функция проверки столкновений для любых прямоугольников и квадратов
export function checkCollision(rect1, rect2) {
    // Если у объекта задана ширина (width) — берем её, если нет — берем квадратный размер (size)
    const w1 = rect1.width || rect1.size;
    const h1 = rect1.height || rect1.size;
    const w2 = rect2.width || rect2.size;
    const h2 = rect2.height || rect2.size;

    return (
        rect1.x < rect2.x + w2 &&      // Левый край 1-го левее правого края 2-го
        rect1.x + w1 > rect2.x &&      // Правый край 1-го правее левого края 2-го
        rect1.y < rect2.y + h2 &&      // Верхний край 1-го выше нижнего края 2-го
        rect1.y + h1 > rect2.y         // Нижний край 1-го ниже верхнего края 2-го
    );
}
