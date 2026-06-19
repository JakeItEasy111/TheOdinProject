
function createCell() {
    let symbol = ''; 

    const getSymbol = () => symbol;
    const setSymbol = (newSymbol) => {
        symbol = newSymbol;
    }

    return {
        getSymbol,
        setSymbol
    }
}

// No default syntax for 2D arrays in JS
function createGameboard(size) {

    const board = [];

    for (let i = 0; i < size; i++) {
        board[i] = [];
        for (let j = 0; j < size; j++) {
            board[i].push(createCell());
        }
    }

    getBoard = () => board;

    const getSize = () => size;

    const printBoard = () => {
        for (let i = 0; i < size; i++) {
            let row = '';
            for (let j = 0; j < size; j++) {
                row += board[i][j].getSymbol() || ' ';
            }
            console.log(row);
        }

        
    };

    return {
        getSize,
        getBoard,
        printBoard
    };
}

function createPlayer(player_name, player_symbol) {
    const name = player_name;
    const symbol = player_symbol;

    return {
        name,
        symbol
    };
}

function GameController() {
    let gameOver = false;
    let currentPlayerWon = false; 

    const players = [
        createPlayer('Player 1', 'X'),
        createPlayer('Player 2', 'O')
    ];
    let currentPlayer = players[0];

    const gameboard = createGameboard(3);

    const isGameOver = () => gameOver;
    
    const hasCurrentPlayerWon = () => currentPlayerWon;

    const getGameboard = () => gameboard;

    const getCurrentPlayer = () => currentPlayer;

    const _switchPlayer = () => {
        currentPlayer = currentPlayer === players[0] ? players[1] : players[0];
    }
    
    const playRound = (row, col) => {
        if (gameOver) return;

        if (!_makeMove(row, col)) return;
        _checkWin(row, col);
        if (!gameOver) _switchPlayer();
        gameboard.printBoard(); 
        return; 
    };

    const _makeMove = (row, col) => {

        const cell = gameboard.getBoard()[row][col];
        if (cell.getSymbol() != '') return false;

        cell.setSymbol(currentPlayer.symbol);
        return true;
    };

    const _checkWin = (row, col) => {

        const rowWin = gameboard.getBoard()[row].every((cell) => cell.getSymbol() === currentPlayer.symbol);

        const colWin = gameboard.getBoard().every((row) => row[col].getSymbol() === currentPlayer.symbol);

        const backDiagWin = () => {
            currentPlayerWon = true;
            for (let i = 0; i < gameboard.getSize(); i++) {
                if (gameboard.getBoard()[i][i].getSymbol() !== currentPlayer.symbol) {
                    currentPlayerWon = false;
                    break;
                }
            }
            return currentPlayerWon;
        }

        const forwardDiagWin = () => {
            currentPlayerWon = true;
            for (let i = 0; i < gameboard.getSize(); i++) {
                if (gameboard.getBoard()[i][gameboard.getSize() - 1 - i].getSymbol() !== currentPlayer.symbol) {
                    currentPlayerWon = false;
                    break;
                }
            }
            return currentPlayerWon;
        }

        if (rowWin || colWin || backDiagWin() || forwardDiagWin()) {
            gameOver = true;
            currentPlayerWon = true;
        }

        console.log(`Game Over: ${gameOver}, Current Player Won: ${currentPlayerWon}`);
        return currentPlayerWon; 
    };

    return {
        isGameOver,
        hasCurrentPlayerWon,
        getGameboard,
        getCurrentPlayer,
        playRound
        };
}

const displayController = (() => {
    let game = GameController();

    const playerDisplay = document.querySelector('.player-display');
    const resetButton = document.querySelector('#reset-button');
    const cells = document.querySelectorAll('.cell');

    let currentPlayer = game.getCurrentPlayer();
    
    const _updateScreen = () => {
        board = game.getGameboard();
        for (let i = 0; i < board.getSize(); i++) {
            for (let j = 0; j < board.getSize(); j++) {
                let cell = cells[i * board.getSize() + j];
                cell.textContent = board.getBoard()[i][j].getSymbol();
            }
        }

        if (game.isGameOver() && game.hasCurrentPlayerWon()) {
            createWinDialog();
        } else {
            currentPlayer = game.getCurrentPlayer();
            playerDisplay.textContent = `${currentPlayer.name}'s Turn`;
        }
    }

    const cellHandler = (e) => {
        if (game.isGameOver()) return;

        let cell = e.currentTarget;

        // --- DEBUG LOGS ---
        console.log("The element being looked at:", cell);
        console.log("The dataset object found:", cell ? cell.dataset : "No element found");
        // ------------------

        let row = parseInt(cell.dataset.row, 10);
        let col = parseInt(cell.dataset.col, 10);
        game.playRound(row, col);
        _updateScreen();
    }

    const resetButtonHandler = (e) => {
        game = GameController();
        currentPlayer = game.getCurrentPlayer();
        _updateScreen();
    }

    const createWinDialog = () => {
        const dialog = document.createElement('dialog');
        dialog.classList.add('win-dialog');
        dialog.textContent = `${currentPlayer.name} wins!`;
        const closeButton = document.createElement('button');
        closeButton.textContent = 'Close';
        dialog.appendChild(closeButton);

        document.body.appendChild(dialog);
        closeButton.addEventListener('click', destroyWinDialog);
        dialog.showModal();
    }

    const destroyWinDialog = () => {
        const dialog = document.querySelector('.win-dialog');
        if (dialog) {
            dialog.close();
            document.body.removeChild(dialog);
        }
    }

    for (cell of cells) {
        cell.addEventListener('click', cellHandler);
    }
    resetButton.addEventListener('click', resetButtonHandler);

})();