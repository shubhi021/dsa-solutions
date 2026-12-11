var minEatingSpeed = function (piles, h) {
    let left = 1;
    let right = Math.max(...piles)

    while (left < right) {

        let totalHrs = 0
        let mid = Math.floor((left + right) / 2)
        for (let i = 0; i < piles.length; i++) {
            totalHrs += Math.ceil(piles[i] / mid)
        }

        if (totalHrs <= h) {
            right = mid
        }
        else {
            left = mid + 1;
        }

    }
    return left
};
