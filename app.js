let boxes = document.querySelectorAll(".box");
let newbtn = document.querySelector("#new-btn");
let rstbtn = document.querySelector("#rst-btn");
let winner = document.querySelector("#msg");
let count = 0;
let turnO = true;

boxes.forEach((box,idx) => {
    box.addEventListener("click",() => {
        if(turnO){
            box.innerText = "O";
            turnO = false;
            box.disabled = true;
            box.style.color = "red";
        }else{
            box.innerText = "X";
            turnO = true;
            box.disabled = true;
            box.style.color = "white";
        }
        count++;
        checkWinner();
        checkCounter(count);
    })
});

 const checkCounter = (value) => {
    if(value == 9){
         newbtn.classList.remove("hide");
         winner.classList.remove("hide");
         winner.innerText = "Play a new game";
    }
 }

newbtn.addEventListener("click",() => {
    enableButtons();
    newbtn.classList.add("hide");
    winner.classList.add("hide");
    count = 0;
});

rstbtn.addEventListener("click",() => {
    enableButtons();
    newbtn.classList.add("hide");
    winner.classList.add("hide");
    count = 0;
});

const enableButtons = () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
}

const showWinner = (value)=> {
    newbtn.classList.remove("hide");
    winner.classList.remove("hide");
    winner.innerText = `Congratulations winner is ${value}`;
    disableButtons();
}

const disableButtons = () => {
    boxes.forEach((box) => {
        box.disabled = true;
    });
};


const winningPatterns = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[6,4,2]];

const checkWinner = () => {
    winningPatterns.forEach((arr) => {
      
        if(boxes[arr[0]].innerText != "" && boxes[arr[1]].innerText != "" && boxes[arr[2]].innerText != ""){
            if(boxes[arr[0]].innerText === boxes[arr[1]].innerText && boxes[arr[1]].innerText === boxes[arr[2]].innerText){
                showWinner(boxes[arr[0]].innerText);
            }
        }
    })
}