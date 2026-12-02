
var MyQueue = function () {
    this.instack = [];
    this.outstack = [];
};

MyQueue.prototype.push = function (x) {
    this.instack.push(x)
};
MyQueue.prototype.pop = function () {
    this.fill()
    return this.outstack.pop();
};

MyQueue.prototype.peek = function () {
    this.fill()
    return this.outstack[this.outstack.length - 1]
};

/**
 * @return {boolean}
 */
MyQueue.prototype.empty = function () {
    return this.instack.length === 0 && this.outstack.length === 0
};

MyQueue.prototype.fill = function () {
    if (this.outstack.length === 0) {
        while (this.instack.length > 0) {
            this.outstack.push(this.instack.pop())
        }
    }
};
