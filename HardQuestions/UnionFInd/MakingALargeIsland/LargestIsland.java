// 827. Making A Large Island

package HardQuestions.UnionFInd.MakingALargeIsland;

import java.util.HashSet;
import java.util.Set;

public class LargestIsland {
    private int[] parent;
    private int[] size;

    public int largestIsland(int[][] grid) {
        int n = grid.length;

        parent = new int[n * n];
        size = new int[n * n];

        for (int i = 0; i < n * n; i++) {
            parent[i] = i;
            size[i] = 1;
        }

        int[][] directions = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

        // Connect all adjacent land cells.
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 0) continue;

                for (int[] dir : directions) {
                    int nr = r + dir[0];
                    int nc = c + dir[1];

                    if (nr >= 0 && nc >= 0 && nr < n && nc < n
                            && grid[nr][nc] == 1) {
                        union(r * n + c, nr * n + nc);
                    }
                }
            }
        }

        int maxIsland = 0;
        boolean hasZero = false;

        // Try converting each zero into land.
        for (int r = 0; r < n; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 1) {
                    maxIsland = Math.max(maxIsland, size[find(r * n + c)]);
                    continue;
                }

                hasZero = true;
                Set<Integer> uniqueRoots = new HashSet<>();
                int currentSize = 1;

                for (int[] dir : directions) {
                    int nr = r + dir[0];
                    int nc = c + dir[1];

                    if (nr >= 0 && nc >= 0 && nr < n && nc < n
                            && grid[nr][nc] == 1) {
                        int root = find(nr * n + nc);

                        if (uniqueRoots.add(root)) {
                            currentSize += size[root];
                        }
                    }
                }

                maxIsland = Math.max(maxIsland, currentSize);
            }
        }

        return hasZero ? maxIsland : n * n;
    }

    private int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }

    private void union(int a, int b) {
        int rootA = find(a);
        int rootB = find(b);

        if (rootA == rootB) return;

        if (size[rootA] < size[rootB]) {
            int temp = rootA;
            rootA = rootB;
            rootB = temp;
        }

        parent[rootB] = rootA;
        size[rootA] += size[rootB];
    }
}
