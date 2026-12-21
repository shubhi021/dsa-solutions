
var minDepth = function (root) {
    if (root === null) {
        return 0;
    }
    let left = minDepth(root.left);
    let right = minDepth(root.right);

    if (left === 0) {
        return 1 + right;
    }
    if (right === 0) {
        return 1 + left;
    }

    return 1 + Math.min(left, right);
};
