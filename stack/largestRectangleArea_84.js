
var largestRectangleArea = function (heights) {
    let stack = [];
    let best = 0;
    for (let i = 0; i <= heights.length; i++) {
        const cur = i === heights.length ? 0 : heights[i];

        while (stack.length > 0 && heights[stack[stack.length - 1]] > cur) {
            const height = heights[stack.pop()];
            const left = stack.length === 0 ? -1 : stack[stack.length - 1];
            const width = i - left - 1;
            best = Math.max(best, height * width);
        }
        stack.push(i)
    }
    return best;
};
