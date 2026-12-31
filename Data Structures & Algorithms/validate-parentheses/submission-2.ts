class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s: string): boolean {
        const stack = [];
        const map = {
            ']': '[',
            '}': '{',
            ')': '('
        };
        for (const char of s) {
            if (!map[char]) {
                stack.push(char);
                continue;
            }
            if (stack.length === 0 || stack.at(-1) !== map[char]) {
                return false;
            }
            stack.pop();
        }
        return stack.length === 0;
    }
}
