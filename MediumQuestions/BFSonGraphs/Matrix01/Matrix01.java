// 542. 01 Matrix

package MediumQuestions.BFSonGraphs.Matrix01;

import java.util.LinkedList;
import java.util.Queue;

public class Matrix01 {
    public int[][] updateMatrix(int[][] mat) {
        int rows = mat.length;
        int cols = mat[0].length;

        Queue<int[]> queue = new LinkedList<>();

        int[][] directions = {
            {1, 0}, {-1, 0}, {0, 1}, {0, -1}
        };

        // Add all zero cells as starting points
        for (int i = 0; i < rows; i++) {
            for (int j = 0; j < cols; j++) {
                if (mat[i][j] == 0) {
                    queue.offer(new int[]{i, j});
                } else {
                    mat[i][j] = -1;
                }
            }
        }

        // Multi-source BFS
        while (!queue.isEmpty()) {
            int[] current = queue.poll();

            for (int[] dir : directions) {
                int nr = current[0] + dir[0];
                int nc = current[1] + dir[1];

                if (nr >= 0 && nc >= 0 &&
                    nr < rows && nc < cols &&
                    mat[nr][nc] == -1) {

                    mat[nr][nc] = mat[current[0]][current[1]] + 1;
                    queue.offer(new int[]{nr, nc});
                }
            }
        }

        return mat;
    }
}
