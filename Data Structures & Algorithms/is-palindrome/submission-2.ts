class Solution {
    isAlphaNumeric(s: string, i): boolean {
        if (s[i] >= 'A' && s[i] <= 'Z' || s[i] >= 'a' && s[i] <= 'z' || s[i] >= '0' && s[i] <= '9') {
            return true;
        }
        return false;
    }
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s: string): boolean {
        
        let l = 0;
        let r = s.length - 1;
        while (l < r) {
            while (l < r && !this.isAlphaNumeric(s, l)) {
                l++;
            }
            while (l < r && !this.isAlphaNumeric(s, r)) {
                r--;
            }
            if (s[l].toLowerCase() !== s[r].toLowerCase()) {
                return false;
            }
            l++;
            r--;
        }

        return true;
    }
}
