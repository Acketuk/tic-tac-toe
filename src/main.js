const cells = Array.from(document.querySelectorAll('.cell'));
const winnerTag = document.getElementById('winner');

winnerTag.textContent = "";

const TIC = 'X';
const TAC = 'O';

let move = TIC;

const board = Array(9).fill("");

cells.forEach((node, i) => {

    node.addEventListener('mouseenter', () => {
        if(board[i]) return;

        node.style.opacity = '95%';
        node.style.transform = "scale(0.95)";
    })
    node.addEventListener('click', (e) => {
        if(board[i]) return;

        e.preventDefault();

        

        node.textContent = move;
        board[i] = move;

        if(checkWinner(board)){
            winnerTag.innerText = `Winner - ${checkWinner(board)}`;
            return;
        }
        else if(board.every(pos => pos)){   // no empty cells but checkWinner returned null ? -> Draw 
            winnerTag.textContent = "Draw";
            return;
        }

        if(move === TIC) move = TAC;
        else move = TIC;

        
    } )


    node.addEventListener('mouseleave', () => {

        node.style.opacity = '100%';
        node.style.transform = "scale(1)";
    })
    
})

document.querySelector('button').addEventListener('click', (e) => {
    e.preventDefault();

   board.fill("");
   cells.forEach((node) => {
    node.textContent = "";
   })

   winnerTag.textContent = "";
})


const WIN_LINES = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6],
];

function checkWinner(board) {
  for (const [a,b,c] of WIN_LINES) {
   if(board[a] && board[a] === board[b] && board[a] === board[c])
    return board[a];
  }
  return null;
}
