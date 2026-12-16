var isPalindrome = function (head) {
    if (!head || !head.next) {
        return true;
    }
    let fast = head;
    let slow = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }

    let prev = null;
    let cur = slow;
    while (cur != null) {
        let newNode = cur.next;
        cur.next = prev;
        prev = cur;
        cur = newNode;
    }
    let first = head;
    let second = prev;

    while (second) {
        if (first.val !== second.val) {
            return false;
        }
        first = first.next;
        second = second.next;
    }
    return true;
};
