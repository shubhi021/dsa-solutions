
var shipWithinDays = function (weights, days) {
    let left = Math.max(...weights);
    let right = weights.reduce((sum, weight) => sum + weight, 0)

    while (left < right) {
        let currentWeight = 0;
        let minDays = 1;

        const mid = Math.floor((left + right) / 2)
        for (let i = 0; i < weights.length; i++) {
            if (currentWeight + weights[i] > mid) {
                minDays ++;
                currentWeight = 0;
            }
            currentWeight = currentWeight + weights[i]
        }
        if (minDays <= days) {
            right = mid;
        }
        else {
            left = mid + 1;
        }
    }
    return left;
};
