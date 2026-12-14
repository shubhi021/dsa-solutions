//3 pointer method (prev, current, next)
var reverseList = function (head) {
    let prev = null;
    let cur = head;

    while (cur != null) {
        newNode = cur.next;
        cur.next = prev;
        prev = cur;
        cur = newNode
    }
    return prev
};
