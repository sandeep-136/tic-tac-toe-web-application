let cells = document.querySelectorAll(".cell");
let statusText = document.getElementById("status");

let currentPlayer = "X";
let board = ["","","","","","","","",""];
let gameActive = true;

let winPatterns = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

cells.forEach(cell=>{
cell.addEventListener("click",handleClick);
});

function handleClick(e){

let index = e.target.dataset.index;

if(board[index]!=="" || !gameActive) return;

board[index] = currentPlayer;
e.target.innerText = currentPlayer;

checkWinner();

if(gameActive){
currentPlayer = currentPlayer==="X" ? "O":"X";
statusText.innerText = "Player "+currentPlayer+"'s Turn";
}

}

function checkWinner(){

for(let pattern of winPatterns){

let a = board[pattern[0]];
let b = board[pattern[1]];
let c = board[pattern[2]];

if(a && a===b && b===c){

statusText.innerText = "Player "+a+" Wins!";
gameActive = false;

pattern.forEach(i=>{
cells[i].classList.add("win");
});

return;

}

}

if(!board.includes("")){
statusText.innerText = "It's a Draw!";
gameActive = false;
}

}

function restartGame(){

board = ["","","","","","","","",""];

cells.forEach(cell=>{
cell.innerText="";
cell.classList.remove("win");
});

currentPlayer="X";
statusText.innerText="Player X's Turn";
gameActive=true;

}s