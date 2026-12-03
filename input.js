export const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
    KeyW: false,
    KeyA: false,
    KeyS: false,
    KeyD: false
};

// Флаг для атаки (срабатывает и от клика мыши, и от нажатия Пробела)
export let isAttackPressed = false;

export function resetAttackPress() {
    isAttackPressed = false;
}

window.addEventListener('keydown', (event) => {
    // Отслеживаем клавиши движения
    if (event.code in keys) {
        keys[event.code] = true;
    }

    // Если нажали Пробел ('Space') — запускаем атаку
    if (event.code === 'Space') {
        // Отменяем стандартное действие браузера (чтобы пробел случайно не прокрутил страницу)
        event.preventDefault();
        isAttackPressed = true;
    }
});

window.addEventListener('keyup', (event) => {
    if (event.code in keys) {
        keys[event.code] = false;
    }
});

// Левый клик мыши тоже запускает атаку
window.addEventListener('mousedown', (event) => {
    if (event.button === 0) {
        isAttackPressed = true;
    }
});
