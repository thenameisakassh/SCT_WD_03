class TicTacToe {
    constructor() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameMode = 'pvp'; // 'pvp' or 'pvc'
        this.gameActive = true;
        this.winningCombinations = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
            [0, 4, 8], [2, 4, 6] // Diagonals
        ];
        
        this.initializeGame();
    }

    initializeGame() {
        // DOM elements
        this.cells = document.querySelectorAll('.cell');
        this.statusDisplay = document.getElementById('status');
        this.resetButton = document.getElementById('reset');
        this.pvpButton = document.getElementById('pvp');
        this.pvcButton = document.getElementById('pvc');

        // Event listeners
        this.cells.forEach(cell => {
            cell.addEventListener('click', () => this.handleCellClick(cell));
        });

        this.resetButton.addEventListener('click', () => this.resetGame());
        this.pvpButton.addEventListener('click', () => this.setGameMode('pvp'));
        this.pvcButton.addEventListener('click', () => this.setGameMode('pvc'));
    }

    setGameMode(mode) {
        this.gameMode = mode;
        this.pvpButton.classList.toggle('active', mode === 'pvp');
        this.pvcButton.classList.toggle('active', mode === 'pvc');
        this.resetGame();
    }

    handleCellClick(cell) {
        const index = cell.getAttribute('data-index');

        if (this.board[index] === '' && this.gameActive) {
            this.makeMove(index);

            if (this.gameMode === 'pvc' && this.gameActive && this.currentPlayer === 'O') {
                // Add a small delay before computer moves
                setTimeout(() => this.computerMove(), 500);
            }
        }
    }

    makeMove(index) {
        this.board[index] = this.currentPlayer;
        this.cells[index].textContent = this.currentPlayer;
        
        if (this.checkWin()) {
            this.gameActive = false;
            this.statusDisplay.textContent = `Player ${this.currentPlayer} wins!`;
            this.highlightWinningCombination();
        } else if (this.checkDraw()) {
            this.gameActive = false;
            this.statusDisplay.textContent = "Game ended in a draw!";
        } else {
            this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
            this.statusDisplay.textContent = `Player ${this.currentPlayer}'s turn`;
        }
    }

    computerMove() {
        if (!this.gameActive) return;

        // Try to win
        const winningMove = this.findBestMove('O');
        if (winningMove !== -1) {
            this.makeMove(winningMove);
            return;
        }

        // Block player's winning move
        const blockingMove = this.findBestMove('X');
        if (blockingMove !== -1) {
            this.makeMove(blockingMove);
            return;
        }

        // Take center if available
        if (this.board[4] === '') {
            this.makeMove(4);
            return;
        }

        // Take any available corner
        const corners = [0, 2, 6, 8];
        const availableCorners = corners.filter(i => this.board[i] === '');
        if (availableCorners.length > 0) {
            const randomCorner = availableCorners[Math.floor(Math.random() * availableCorners.length)];
            this.makeMove(randomCorner);
            return;
        }

        // Take any available side
        const sides = [1, 3, 5, 7];
        const availableSides = sides.filter(i => this.board[i] === '');
        if (availableSides.length > 0) {
            const randomSide = availableSides[Math.floor(Math.random() * availableSides.length)];
            this.makeMove(randomSide);
        }
    }

    findBestMove(player) {
        // Check if any move leads to a win
        for (let i = 0; i < 9; i++) {
            if (this.board[i] === '') {
                this.board[i] = player;
                if (this.checkWin()) {
                    this.board[i] = ''; // Reset the move
                    return i;
                }
                this.board[i] = ''; // Reset the move
            }
        }
        return -1;
    }

    checkWin() {
        return this.winningCombinations.some(combination => {
            const [a, b, c] = combination;
            return this.board[a] !== '' &&
                   this.board[a] === this.board[b] &&
                   this.board[a] === this.board[c];
        });
    }

    highlightWinningCombination() {
        this.winningCombinations.forEach(combination => {
            const [a, b, c] = combination;
            if (this.board[a] !== '' &&
                this.board[a] === this.board[b] &&
                this.board[a] === this.board[c]) {
                this.cells[a].classList.add('winner');
                this.cells[b].classList.add('winner');
                this.cells[c].classList.add('winner');
            }
        });
    }

    checkDraw() {
        return this.board.every(cell => cell !== '');
    }

    resetGame() {
        this.board = Array(9).fill('');
        this.currentPlayer = 'X';
        this.gameActive = true;
        this.statusDisplay.textContent = "Player X's turn";
        
        this.cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('winner');
        });
    }
}

// Initialize the game when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new TicTacToe();
});