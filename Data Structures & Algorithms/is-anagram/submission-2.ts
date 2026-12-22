class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        if (s.length !== t.length) {
            return false;
        }
        const arr = new Array(26).fill(0);
        for (let i = 0;i < s.length;i++) {
            const code = s.charCodeAt(i);
            arr[code - 97]++;
        }
        for (let i = 0;i < t.length;i++) {
            const code = t.charCodeAt(i);
            arr[code - 97]--;
        }
        for (let i = 0;i < arr.length;i++) {
            if (arr[i] > 0) {
                return false;
            }
        }
        return true;
    }
}
