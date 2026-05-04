const cells = document.querySelectorAll("[data-cell]");
const statusText = document.querySelector(".status");
const resetButton = document.querySelector(".reset");
const winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

const findBotMove = () => {
    const emptyCells = board
        .map((value, index) => ({ value, index }))
        .filter((cell) => cell.value === "")
        .map((cell) => cell.index);

    const getWinningMove = (player) => {
        return emptyCells.find((index) => {
            const clone = [...board];
            clone[index] = player;
            return winningCombos.some((combo) => {
                const [a, b, c] = combo;
                return (
                    clone[a] !== "" &&
                    clone[a] === clone[b] &&
                    clone[b] === clone[c]
                );
            });
        });
    };

    const winMove = getWinningMove("O");
    if (winMove !== undefined) {
        return winMove;
    }

    const blockMove = getWinningMove("X");
    if (blockMove !== undefined) {
        return blockMove;
    }

    if (board[4] === "") {
        return 4;
    }

    const corners = [0, 2, 6, 8].filter((index) => board[index] === "");
    if (corners.length > 0) {
        return corners[Math.floor(Math.random() * corners.length)];
    }

    const sides = [1, 3, 5, 7].filter((index) => board[index] === "");
    return sides[Math.floor(Math.random() * sides.length)];
};

const botMove = () => {
    const botIndex = findBotMove();
    if (botIndex === undefined || !gameActive) {
        return;
    }

    board[botIndex] = "O";
    const cell = document.querySelector(`[data-cell="${botIndex}"]`);
    if (cell) {
        cell.textContent = "O";
    }

    if (checkWinner()) {
        updateStatus("O wins!");
        gameActive = false;
        return;
    }

    if (board.every((value) => value !== "")) {
        updateStatus("Draw!");
        gameActive = false;
        return;
    }

    currentPlayer = "X";
    updateStatus(`Current turn: ${currentPlayer}`);
};

const updateStatus = (message) => {
    statusText.textContent = message;
};

const checkWinner = () => {
    return winningCombos.some((combo) => {
        const [a, b, c] = combo;
        return (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        );
    });
};

const handleCellClick = (event) => {
    const cell = event.target;
    const index = Number(cell.dataset.cell);

    if (!gameActive || currentPlayer !== "X" || board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;

    if (checkWinner()) {
        updateStatus(`${currentPlayer} wins!`);
        gameActive = false;
        return;
    }

    if (board.every((value) => value !== "")) {
        updateStatus("Draw!");
        gameActive = false;
        return;
    }
    currentPlayer = "O";
    updateStatus("Bot is moving...");
    setTimeout(botMove, 200);
};

const resetGame = () => {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;
    cells.forEach((cell) => {
        cell.textContent = "";
    });
    updateStatus("Current turn: X");
};

cells.forEach((cell) => {
    cell.addEventListener("click", handleCellClick);
});

resetButton.addEventListener("click", resetGame);
  