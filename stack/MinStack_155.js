
var MinStack = function () {
    this.stack = [];
    this.mins = [];
};

/** 
 * @param {number} value
 * @return {void}
 */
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

/**
 * @return {void}
 */
MinStack.prototype.pop = function () {
    this.stack.pop();
    this.mins.pop();
};

/**
 * @return {number}
 */
MinStack.prototype.top = function () {
    return this.stack[this.stack.length - 1];
};

/**
 * @return {number}
 */
MinStack.prototype.getMin = function () {
    return this.mins[this.mins.length - 1]
};
