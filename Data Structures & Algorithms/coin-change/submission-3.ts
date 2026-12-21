class Solution {
    cache = new Map();

    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins: number[], amount: number): number {
        const dp: number[] = new Array(amount + 1).fill(Number.MAX_SAFE_INTEGER);
        dp[0] = 0;
        for (let i = 1;i < amount + 1;i++) {
            for (const coin of coins) {
                if (i - coin >= 0) {

                  dp[i] = Math.min(dp[i], 1 + dp[i - coin]);
                }
            } 
        }
        if (dp[amount] < Number.MAX_SAFE_INTEGER) {
            return dp[amount];
        }
        return -1;
    }
}
