class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {
        let max = Number.MIN_SAFE_INTEGER;
        let l = 0;
        let r = heights.length - 1;
        while (l < r) {
            const area = Math.min(heights[l], heights[r]) * (r - l);
            max = Math.max(area, max);
            if (heights[l] < heights[r]) {
                l++
            } else {
                r--;
            }
        }
        return max;
    }
}
