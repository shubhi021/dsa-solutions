'use strict';

var asteroidCollision = function (asteroids) {
    const stack = [];
    for (let cur of asteroids) {
        while (cur < 0 && stack.length > 0 && stack[stack.length - 1] > 0) {
            const top = stack[stack.length - 1];

            if (top < -cur) {
                stack.pop();
            }
            else {
                if (top === -cur) stack.pop();
                cur = 0;
            }
        }
        if (cur != 0) {
            stack.push(cur)
        }
    }
    return stack;
};
