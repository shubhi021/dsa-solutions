
var evalRPN = function (tokens) {
    let opr = new Set(['+', '-', '*', '/']);
    let stack = [];

    for (const token of tokens) {
        if (!opr.has(token)) {
            stack.push(Number(token));
            continue;
        }

        let b = stack.pop();
        let a = stack.pop();

        if (token === '+') stack.push(a + b);
        else if (token === '-') stack.push(a - b);
        else if (token === '*') stack.push(a * b);
        else stack.push(Math.trunc(a / b))

    }
    return stack[0]
};
