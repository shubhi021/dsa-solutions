var removeNthFromEnd = function (head, n) {
    let newNode = new ListNode(0);
    newNode.next = head;

    let fast = newNode;
    let slow = newNode;

    for (i = 0; i <= n; i++) {
        fast = fast.next;
    }
    while (fast) {
        slow = slow.next;
        fast = fast.next;
    }
    slow.next = slow.next.next;
    return newNode.next

};
