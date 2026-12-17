var reorderList = function (head) {
    if (!head || !head.next) {
        return head;
    }

    let slow = head;
    let fast = head;
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    let prev = null;
    let cur = slow.next;
    slow.next = null;

    while (cur) {
        let newNode = cur.next;
        cur.next = prev;
        prev = cur;
        cur = newNode;
    }

    let first = head;
    let second = prev;

    while (second) {
        temp1 = first.next;
        temp2 = second.next;

        first.next = second;
        second.next = temp1;

        first = temp1;
        second = temp2;
    }
};
