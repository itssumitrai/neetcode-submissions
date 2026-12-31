class Solution {
    visited = new Set();
    dfs(grid: string[][], i, j) {
        const stack: Array<[number, number]> = [];
        stack.push([i, j]);
        while (stack.length > 0) {
            const [i, j] = stack.pop();
            if (grid[i][j] === '0' || this.visited.has(`${i}.${j}`)) {
                continue;
            }
            this.visited.add(`${i}.${j}`);
            // top
            if (i > 0) {
                stack.push([i - 1, j]);
            }
            // left
            if (j > 0 ) {
                stack.push([i, j - 1]);
            }
            // right
            if (j < grid[0].length - 1) {
                stack.push([i, j + 1]);
            }
            // bottom
            if (i < grid.length - 1) {
                stack.push([i + 1, j]);
            }
        }
    }

    /**
     * @param {character[][]} grid
     * @return {number}
     */
    numIslands(grid: string[][]): number {
        let count = 0;
        const m = grid.length;
        const n = grid[0].length;
        for (let i = 0;i < m;i++) { 
            for (let j = 0;j < n;j++) {
                if (grid[i][j] === '1' && !this.visited.has(`${i}.${j}`)) {
                    // do dfs here and count
                    this.dfs(grid, i, j);
                    count++;
                }
            }
        }
        return count;
    }
}
