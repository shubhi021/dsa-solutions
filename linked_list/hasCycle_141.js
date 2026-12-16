var hasCycle = function (head) {
    let slowNode = head;
    let fastNode = head;
    while (slowNode != null && fastNode != null && fastNode.next != null) {
        slowNode = slowNode.next;
        fastNode = fastNode.next.next;
        if (slowNode === fastNode) {
            return true;
        }
    }
    return false;
};
