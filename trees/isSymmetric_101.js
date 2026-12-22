
var isSymmetric = function (root) {
    function recursive(p, q) {
        if (!p && !q) {
            return true;
        }
        if (!p || !q) {
            return false;
        }
        if (p.val != q.val) {
            return false
        }
        return (
            recursive(p.left, q.right) &&
            recursive(p.right, q.left)
        )
    }
    return recursive(root.left, root.right)
};
