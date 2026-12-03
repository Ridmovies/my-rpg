// Функция принимает два объекта (rect1 и rect2), у которых есть x, y и size
// Возвращает true (истина), если они пересекаются, и false (ложь), если не касаются
export function checkCollision(rect1, rect2) {
    return (
        rect1.x < rect2.x + rect2.size &&      // Левый край 1-го левее правого края 2-го
        rect1.x + rect1.size > rect2.x &&      // Правый край 1-го правее левого края 2-го
        rect1.y < rect2.y + rect2.size &&      // Верхний край 1-го выше нижнего края 2-го
        rect1.y + rect1.size > rect2.y         // Нижний край 1-го ниже верхнего края 2-го
    );
}
