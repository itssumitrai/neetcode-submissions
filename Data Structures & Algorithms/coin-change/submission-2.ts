class Solution {
    cache = new Map();

    /**
     * @param {number[]} coins
     * @param {number} amount
     * @return {number}
     */
    coinChange(coins: number[], amount: number): number {
        if (amount === 0) {
            return 0;
        }
        if (this.cache.has(amount)) {
            return this.cache.get(amount);
        }

        const res = [];
        for (let i = 0;i < coins.length;i++) {
            const n = amount - coins[i];
            if (n >= 0) {
                const ans = this.coinChange(coins, n);
                if (ans >= 0) {
                    res.push(1 + ans);
                }
            }
        }

        const ans = res.length === 0 ? -1 : Math.min(...res);
        this.cache.set(amount, Math.min(ans, this.cache.get(amount) ?? Infinity));
        return ans;
    }
}
