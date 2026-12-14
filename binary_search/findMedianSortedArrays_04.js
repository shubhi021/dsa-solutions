
var findMedianSortedArrays = function (nums1, nums2) {
    if (nums1.length > nums2.length) {
        return findMedianSortedArrays(nums2, nums1)
    }

    let m = nums1.length;
    let n = nums2.length;

    let left = 0;
    let right = m;

    while (left <= right) {
        let mid1 = Math.floor((left + right) / 2);
        let mid2 = Math.floor((m + n + 1) / 2) - mid1;

        let l1 = mid1 === 0 ? -Infinity : nums1[mid1 - 1];
        let r1 = mid1 === m ? Infinity : nums1[mid1];

        let l2 = mid2 === 0 ? -Infinity : nums2[mid2 - 1];
        let r2 = mid2 === n ? Infinity : nums2[mid2];

        if (l1 <= r2 && l2 <= r1) {
            if ((m + n) % 2 !== 0) {
                return Math.max(l1, l2)
            }
            return (Math.max(l1, l2) + Math.min(r1, r2)) / 2;

        }
        else if (l1 > r2) {
            right = mid1 - 1;
        }
        else {
            left = mid1 + 1;
        }
    }
};
