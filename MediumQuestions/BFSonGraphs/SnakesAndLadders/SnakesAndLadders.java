// 909. Snakes and Ladders

package MediumQuestions.BFSonGraphs.SnakesAndLadders;

import java.util.LinkedList;
import java.util.Queue;

public class SnakesAndLadders {
    public int snakesAndLadders(int[][] board) {
        int n = board.length;
        boolean[] visited = new boolean[n * n + 1];

        Queue<Integer> queue = new LinkedList<>();
        queue.offer(1);
        visited[1] = true;

        int moves = 0;

        while(!queue.isEmpty()){
            int size = queue.size();

            for(int i = 0; i < size; i++){
                int current = queue.poll();

                if(current == n * n) return moves;

                for(int dice = 1; dice <= 6 && current + dice <= n * n; dice++){
                    int next = current + dice;

                    int[] position = getPosition(next, n);
                    int r = position[0];
                    int c = position[1];

                    if(board[r][c] != -1){
                        next = board[r][c];
                    }

                    if(!visited[next]){
                        visited[next] = true;
                        queue.offer(next);
                    }
                }
            }
            moves++;
        }
        return -1;
    }

    private int[] getPosition(int square, int n){
        int rowFromBottom = (square - 1) / n;
        int col = (square - 1) % n;

        int row = n - 1 - rowFromBottom;

        if(rowFromBottom % 2 == 1) col = n - 1 - col;

        return new int[]{row, col};
    }
}
