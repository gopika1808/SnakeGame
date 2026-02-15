const gameBoard = document.getElementById('gameBoard');
const context = gameBoard.getContext('2d');
const scoreText = document.getElementById('scoreVal');

const WIDTH = gameBoard.width;
const HEIGHT = gameBoard.height;
const UNIT = 25;

let foodX;
let foodY;
let xVel = UNIT;
let yVel = 0;
let score = 0;
let active = true;
let started = false;

let snake = [
    {x: UNIT*3, y: 0},
    {x: UNIT*2, y: 0},
    {x: UNIT, y: 0},
    {x: 0, y: 0}
];

window.addEventListener('keydown', keyPress);

startGame();

function startGame(){
    clearBoard();
    createFood();
    drawFood();
    drawSnake();
}

function clearBoard(){
    context.fillStyle = '#212121';
    context.fillRect(0, 0, WIDTH, HEIGHT);
}

function createFood(){
    foodX = Math.floor(Math.random() * WIDTH / UNIT) * UNIT;
    foodY = Math.floor(Math.random() * HEIGHT / UNIT) * UNIT;
}

function drawFood(){
    context.fillStyle = 'red';
    context.fillRect(foodX, foodY, UNIT, UNIT);
}

function drawSnake(){
    context.fillStyle = 'aqua';
    context.strokeStyle = '#212121';
    snake.forEach(part => {
        context.fillRect(part.x, part.y, UNIT, UNIT);
        context.strokeRect(part.x, part.y, UNIT, UNIT);
    });
}

function moveSnake(){
    const head = {x: snake[0].x + xVel, y: snake[0].y + yVel};
    snake.unshift(head);
    if(snake[0].x === foodX && snake[0].y === foodY){
        score++;
        scoreText.textContent = score;
        createFood();
    } else {
        snake.pop();
    }
}

function nextTick(){
    if(active){
        setTimeout(() => {
            clearBoard();
            drawFood();
            moveSnake();
            drawSnake();
            checkGameOver();
            nextTick();
        }, 200);
    } else {
        clearBoard();
        context.fillStyle = 'white';
        context.font = 'bold 50px serif';
        context.textAlign = 'center';
        context.fillText('Game Over!!', WIDTH / 2, HEIGHT / 2);
    }
}

function keyPress(event){
    if(!started){
        started = true;
        nextTick();
    }

    const LEFT = 37;
    const UP = 38;
    const RIGHT = 39;
    const DOWN = 40;

    switch(event.keyCode){
        case LEFT:
            if(xVel === 0){ xVel = -UNIT; yVel = 0; }
            break;
        case RIGHT:
            if(xVel === 0){ xVel = UNIT; yVel = 0; }
            break;
        case UP:
            if(yVel === 0){ xVel = 0; yVel = -UNIT; }
            break;
        case DOWN:
            if(yVel === 0){ xVel = 0; yVel = UNIT; }
            break;
        case 32: 
            active = !active;
            if(active && started){
                nextTick();
            }
            break;
    }
}

function checkGameOver(){
    if(
        snake[0].x < 0 || snake[0].x >= WIDTH ||
        snake[0].y < 0 || snake[0].y >= HEIGHT
    ){
        active = false;
    }
    for(let i = 1; i < snake.length; i++){
        if(snake[0].x === snake[i].x && snake[0].y === snake[i].y){
            active = false;
        }
    }
}
