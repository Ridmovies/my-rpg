export const keys = {
    ArrowUp: false,
    ArrowDown: false,
    ArrowLeft: false,
    ArrowRight: false,
    KeyW: false,
    KeyA: false,
    KeyS: false,
    KeyD: false,
    KeyR: false // Клавиша для перезапуска игры после поражения
};

export let isAttackPressed = false;

export function resetAttackPress() {
    isAttackPressed = false;
}

window.addEventListener('keydown', (event) => {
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
    if (event.button === 0) {
        isAttackPressed = true;
    }
});
