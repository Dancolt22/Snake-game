const gameBoard = document.querySelector("#gameBoard") //ask Mr malachi
const ctx = gameBoard.getContext("2d");
const scoreText = document.querySelector("#scoreText");
const resetBtn = document.querySelector("#resetBtn")
const gameWidth = gameBoard.width;
const gameHeight = gameBoard.height;
// === SOUND EFFECTS ===
const gameOverSound = new Audio('sounds/mixkit-arcade-retro-game-over-213.wav');
const gameStartSound = new Audio('sounds/mixkit-winning-a-coin-video-game-2069.wav');

const boardBackground = "white";
const snakeColor = "lightgreen";
const snakeBorder = "black";
const foodColor = "red";
const unitSize = 25;
let running = false;
let xVelocity = unitSize;
let yVelocity = 0;
let foodX;
let foodY;
let score = 0;
let snake = [
    {x:unitSize * 4, y:0},
    {x:unitSize * 3, y:0},
    {x:unitSize * 2, y:0},
    {x:unitSize, y:0},
    {x:0, y:0}
];

window.addEventListener("keydown", changeDirection); //read callbacks?
resetBtn.addEventListener("click", resetGame);


gameStart();


function gameStart(){
    gameStartSound.currentTime = 0;
    gameStartSound.play();
    running = true;
    scoreText.textContent = score;
    createFood();
    drawFood();
    nextTick();
};
function nextTick(){
    if(running){
        setTimeout(()=>{
            clearBoard();
            drawFood();
            moveSnake();
            drawSnake();
            checkGameOver();
            nextTick();
        }, 75);
    }
    else{
        displayGameOver();
    }
};
function clearBoard(){
    ctx.fillStyle = boardBackground;
    ctx.fillRect(0, 0, gameWidth, gameHeight);
};
function createFood(){
    function randomFood(min, max){
       const randNum = Math.round((Math.random() * (max - min) + min) / unitSize) * unitSize;
        return randNum;

    }
    foodX = randomFood(0, gameWidth - unitSize);
    foodY = randomFood(0, gameWidth - unitSize);


    // console.log(foodX);
};
function drawFood(){
    ctx.fillStyle = foodColor;
    ctx.fillRect(foodX, foodY, unitSize, unitSize);
};
function moveSnake(){
    const head = {x: snake[0].x + xVelocity,
                  y: snake[0].y + yVelocity};

    snake.unshift(head);
    //if food is eaten
    if(snake[0].x == foodX && snake[0].y == foodY){
        score+=1;
        scoreText.textContent = score;
        createFood();
    }
    else{
        snake.pop();
    }
};
function drawSnake(){
    ctx.fillStyle = snakeColor;
    ctx.strokeStyle = snakeBorder;
    snake.forEach(snakePart => {
        ctx.fillRect(snakePart.x, snakePart.y, unitSize, unitSize);
        ctx.strokeRect(snakePart.x, snakePart.y, unitSize, unitSize);

    })
};
function changeDirection(event){
    const keyPressed = event.keyCode;
    const LEFT = 37;
    const UP = 38;
    const RIGHT = 39;
    const DOWN = 40;

    const goingUP = (yVelocity == -unitSize);
    const goingDOWN = (yVelocity == unitSize);
    const goingRIGHT = (xVelocity == unitSize);
    const goingLEFT = (xVelocity == -unitSize);

    switch(true){
        case(keyPressed == LEFT && !goingRIGHT):
            xVelocity = -unitSize;
            yVelocity = 0;
            break;
        case(keyPressed == UP && !goingDOWN):
            xVelocity = 0;
            yVelocity = -unitSize;
            break;
        case(keyPressed == RIGHT && !goingLEFT):
            xVelocity = unitSize;
            yVelocity = 0;
            break;
        case(keyPressed == DOWN && !goingUP):
            xVelocity = 0;
            yVelocity = unitSize;
            break;
    }

};
function checkGameOver(){
    switch(true){
        case (snake[0].x < 0):
            running = false;
            break;
        case (snake[0].x >= gameWidth):
                running = false;
                break;    
        case (snake[0].y < 0):
                running = false;
                break;
        case (snake[0].y >= gameHeight):
                running = false;
                break;
    gameOverSound.currentTime = 0;
    gameOverSound.play();

    }

    for(let i = 1; i < snake.length; i+=1)
        if(snake[i].x == snake[0].x && snake[i].y == snake[0].y)
            running = false;
};
function displayGameOver(){
    ctx.font = "50px MV Boli";
    ctx.fillStyle = "black";
    ctx.textAlign = "center";
    ctx.fillText("GAME OVER:)", gameWidth / 2, gameHeight / 2);
    running = false;
};
function resetGame(){
    score = 0;
    xVelocity = unitSize;
    yVelocity = 0;
    snake = [
        {x:unitSize * 4, y:0},
        {x:unitSize * 3, y:0},
        {x:unitSize * 2, y:0},
        {x:unitSize, y:0},
        {x:0, y:0}
    ];
    gameStart();
     
};
function update() {
    const head = {x: snake[0].x + changeDirection.x, y: snake[0].y + changeDirection.y };

    head.x = (head.x + gameWidth) % gameWidth;
    head.y = (head.y + gameHeight) % gameHeight;

    snake.unshift(head);

    if (head.x === foodColor.x && head.y === foodColor.y){

        food = {
            x: Math.floor(Math.random() * gameWidth),
            y: Math.floor(Math.random() * gameHeight),
        };

    } else {
        snake.pop();
    }

    // render();

    // function render() {
    //     const canvas = document.getElementById("gameBoard");
    //     const ctx = canvas.getContext("2d");

    //     ctx.clearBoard(0, 0, gameBoard.width, gameBoard.height);

    //     ctx.fillStyle = "green";
    //     snake.forEach((segment) => {
    //         ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    //     });

    //     ctx.fillStyle = "red";
    //     ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);
    // }

    // document.addEventListener("keydown", (event) => {
    //     switch (event.key) {
    //         case "ArrowUp":
    //             if (changeDirection.y === 0) direction = { x: 0, y: -1};
    //             break;
    //         case "ArrowDown":
    //             if (changeDirection.y === 0) direction = { x: 0, y: 1};
    //             break;
    //         case "ArrowLeft":
    //             if (changeDirection.x === 0) direction = { x: -1, y: 0};
    //             break;
    //         case "ArrowRight":
    //             if (changeDirection.y === 0) direction = { x: 1, y: 0};
    //             break;
    //     }
    // });
}

// setInterval(update, 100);


