class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs: string[]): string[][] {
        const res: string[][] = [];
        const map = new Map<string, number>();
        strs.forEach((str) => {
            const arr = new Array(26).fill(0);
            for (let i = 0;i < str.length;i++) {
                const index = str.charCodeAt(i) - 97;
                arr[index]++;
            }
            const key = arr.join(':');
            if (map.has(key)) {
                res[map.get(key)].push(str);
            } else {
                const temp: string[] = [];
                temp.push(str);
                res.push(temp);
                map.set(key, res.length - 1);
            }
        })
        return res;
    }
}
