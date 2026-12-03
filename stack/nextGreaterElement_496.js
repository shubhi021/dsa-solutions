
var nextGreaterElement = function (nums1, nums2) {
    let map = new Map();
    let stack = [];

    for (const cur of nums2) {
        while (stack.length > 0 && stack[stack.length - 1] < cur) {
            map.set(stack.pop(), cur)
        }
        stack.push(cur)
    }
    return nums1.map((x) => map.get(x) ?? -1)
};
