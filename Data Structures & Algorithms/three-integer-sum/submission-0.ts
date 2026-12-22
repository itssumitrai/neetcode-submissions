class Solution {
    twoSum(nums: number[], targetIndex): number[][] {
        const res: number[][] = [];
        const target = -1 * nums[targetIndex];
        const map = new Map<number, number>();
        nums.forEach((num, i) => {
            if (map.has(num)) {
                res.push([map.get(num), i]);
            } else {
                map.set(target - num, i);
            }
        });
        return res;
    }

    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        const res: number[][] = [];
        const set = new Set<string>();
        nums.forEach((num, i) => {
            const resArr = this.twoSum(nums, i);
            resArr.forEach(([a, b]) => {
                if (a === i || b === i ) {
                    return;
                }
                const arr = [nums[i], nums[a], nums[b]];
                arr.sort((a,b ) => a - b);
                set.add(`${arr[0]}.${arr[1]}.${arr[2]}`);
            })
        });
        set.forEach((str) => {
            const arr = str.split('.');
            res.push([parseInt(arr[0], 10), parseInt(arr[1], 10), parseInt(arr[2], 10)]);
        })

        return res;
    }
}
