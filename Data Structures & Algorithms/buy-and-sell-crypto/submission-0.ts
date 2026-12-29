class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        let l = 0;
        let max = 0;
        
        for (let i = 0;i < prices.length;i++) {
            max = Math.max(max, prices[i] - prices[l])
            if (prices[l] >= prices[i]) {
                l = i;
            }
        }
        return max;
    }
}
