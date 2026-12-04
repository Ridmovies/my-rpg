export const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
    KeyW: false,
    KeyA: false,
    KeyS: false,
    KeyD: false,
    KeyR: false
};

export let isAttackPressed = false;

export function resetAttackPress() {
    isAttackPressed = false;
}

window.addEventListener('keydown', (event) => {
    // Если игрок сейчас печатает ник в поле ввода — не реагируем на игровые кнопки (R, WASD, Пробел)!
    if (event.target.tagName === 'INPUT') return;

    if (event.code in keys) {
        keys[event.code] = true;
    }

    if (event.code === 'Space') {
        event.preventDefault();
        isAttackPressed = true;
    }
});

window.addEventListener('keyup', (event) => {
    if (event.code in keys) {
        keys[event.code] = false;
    }
});

window.addEventListener('mousedown', (event) => {
    // Если кликнули по кнопке или полю ввода в меню — не запускаем удар мечом
    if (event.target.tagName === 'BUTTON' || event.target.tagName === 'INPUT') return;

    if (event.button === 0) {
        isAttackPressed = true;
    }
});
