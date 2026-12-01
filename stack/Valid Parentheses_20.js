var isValid = function (s) {
    const pair = {
        ')': '(',
        ']': '[',
        '}': '{'
    }
    const stack = [];

    for (const ch of s) {
        if (ch in pair) {
            if (stack.pop() !== pair[ch]) return false;
        }
        else {
            stack.push(ch)
        }
    }
    return stack.length === 0;
};
