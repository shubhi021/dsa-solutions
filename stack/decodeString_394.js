var decodeString = function (s) {
    let textstack = [];
    let countstack = [];

    let num = 0;
    let cur = '';

    for (const ch of s) {
        if (ch >= '0' && ch <= '9') {
            num = num * 10 + Number(ch);
        }
        else if (ch === '[') {
            textstack.push(cur);
            countstack.push(num);
            cur = '';
            num = 0;
        }
        else if (ch === ']') {
            const prevText = textstack.pop();
            const count = countstack.pop();
            cur = prevText + cur.repeat(count)
        }
        else {
            cur = cur + ch;
        }
    }
    return cur;
};
