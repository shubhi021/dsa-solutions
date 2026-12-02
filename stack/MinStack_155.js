
var MinStack = function () {
    this.stack = [];
    this.mins = [];
};
MinStack.prototype.push = function (value) {
    this.stack.push(value)

    if (this.mins.length === 0) {
        this.mins.push(value)
    }
    else {
        const prevValue = this.mins[this.mins.length - 1]
        this.mins.push(Math.min(value, prevValue))
    }
};
MinStack.prototype.pop = function () {
    this.stack.pop();
    this.mins.pop();
};

MinStack.prototype.top = function () {
    return this.stack[this.stack.length - 1];
};
MinStack.prototype.getMin = function () {
    return this.mins[this.mins.length - 1]
};
