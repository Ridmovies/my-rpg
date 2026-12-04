// Функция создает и возвращает объект обычного врага
export function createFastEnemy(x, y) {
    return {
        type: 'fast',       // Тип врага
        x: x,
        y: y,
        size: 40,           // Стандартный размер
        color: '#8e44ad',   // Фиолетовый цвет
        hp: 100,            // 100 здоровья (3 удара)
        maxHp: 100,
        speed: 2,           // Обычная скорость
        aggroRange: 450,    // Радиус обзора
        knockbackX: 0,
        knockbackY: 0,
        knockbackResist: 1, // Обычное отбрасывание (множитель 1.0)
        damage: 15,         // Стандартный урон
        reward: 10          // Награда 10 очков
    };
}
