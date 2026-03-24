const BOARD_SIZE = 15;
let board = [];
let currentPlayer = 1; // 1: 黑子, 2: 白子
let gameOver = false;
let lastMoveElement = null;

const boardElement = document.getElementById('board');
const statusElement = document.getElementById('status');
const restartBtn = document.getElementById('restart-btn');

const PLAYER_NAME = {
    1: '黑子',
    2: '白子'
};

// 棋盤星位 (天元與四角星位)
const STAR_POINTS = [
    [3, 3], [11, 3], [7, 7], [3, 11], [11, 11]
];

function initGame() {
    boardElement.innerHTML = '';
    board = [];
    currentPlayer = 1;
    gameOver = false;
    lastMoveElement = null;

    updateStatusUI();

    for (let y = 0; y < BOARD_SIZE; y++) {
        const row = [];
        for (let x = 0; x < BOARD_SIZE; x++) {
            row.push(0);

            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.x = x;
            cell.dataset.y = y;

            // 判斷是否為星位
            if (STAR_POINTS.some(([px, py]) => px === x && py === y)) {
                const star = document.createElement('div');
                star.classList.add('star-point');
                cell.appendChild(star);
            }

            const piece = document.createElement('div');
            piece.classList.add('piece');
            cell.appendChild(piece);

            cell.addEventListener('click', () => handleCellClick(x, y));
            boardElement.appendChild(cell);
        }
        board.push(row);
    }
}

function handleCellClick(x, y) {
    // 遊戲結束或該位置已有棋子，則不動作
    if (gameOver || board[y][x] !== 0) return;

    // 落子
    board[y][x] = currentPlayer;
    const cell = document.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
    cell.classList.add('has-piece');
    
    const piece = cell.querySelector('.piece');
    piece.classList.add(currentPlayer === 1 ? 'black' : 'white');
    
    // 更新最新落子標記
    if (lastMoveElement) {
        lastMoveElement.classList.remove('last-move');
    }
    piece.classList.add('last-move');
    lastMoveElement = piece;

    // 檢查是否獲勝
    if (checkWin(x, y, currentPlayer)) {
        gameOver = true;
        updateStatusWin();
        return;
    }

    // 檢查是否平手 (棋盤全滿)
    if (checkDraw()) {
        gameOver = true;
        updateStatusDraw();
        return;
    }

    // 切換玩家
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateStatusUI();
}

function updateStatusUI() {
    statusElement.innerHTML = `當前輪到：<span class="player-turn ${currentPlayer === 1 ? 'black-text' : 'white-text'}">${PLAYER_NAME[currentPlayer]}</span>`;
    
    boardElement.className = 'board';
    if (!gameOver) {
        boardElement.classList.add(currentPlayer === 1 ? 'turn-black' : 'turn-white');
    }
}

function updateStatusWin() {
    statusElement.innerHTML = `遊戲結束，<span class="player-turn win-text">${PLAYER_NAME[currentPlayer]}獲勝！</span>`;
    boardElement.className = 'board';
}

function updateStatusDraw() {
    statusElement.innerHTML = `<span class="player-turn">遊戲結束，平手！</span>`;
    boardElement.className = 'board';
}

function checkWin(x, y, player) {
    // 檢查四個方向：水平、垂直、左上到右下(↘)、右上到左下(↗)
    const directions = [
        [1, 0],   // 橫向
        [0, 1],   // 縱向
        [1, 1],   // ↘
        [1, -1]   // ↗
    ];

    for (const [dx, dy] of directions) {
        let count = 1;

        // 往前檢查
        let nx = x + dx;
        let ny = y + dy;
        while (nx >= 0 && nx < BOARD_SIZE && ny >= 0 && ny < BOARD_SIZE && board[ny][nx] === player) {
            count++;
            nx += dx;
            ny += dy;
        }

        // 往後檢查
        nx = x - dx;
        ny = y - dy;
        while (nx >= 0 && nx < BOARD_SIZE && ny >= 0 && ny < BOARD_SIZE && board[ny][nx] === player) {
            count++;
            nx -= dx;
            ny -= dy;
        }

        // 連成五子即勝利
        if (count >= 5) {
            return true;
        }
    }

    return false;
}

function checkDraw() {
    for (let y = 0; y < BOARD_SIZE; y++) {
        for (let x = 0; x < BOARD_SIZE; x++) {
            if (board[y][x] === 0) return false;
        }
    }
    return true;
}

restartBtn.addEventListener('click', initGame);

// 初始化遊戲
initGame();
