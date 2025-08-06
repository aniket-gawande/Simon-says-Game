let gameSeq=[];
let userSeq=[];
let started=false;
let level=0
let h2=document.querySelector("h2");
let btns=["red","yellow","green","purple"]
document.addEventListener("keypress",function(){
    if(started==false){
        console.log("Game is started");
        started=true;

        levelUp();
    }
});
function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash")
    },200);
}
function userFlash(btn){
    btn.classList.add("userFlash");
    setTimeout(function(){
        btn.classList.remove("userFlash")
    },200);
}
function levelUp(){
    userSeq=[]
    level++;
    h2.innerText=`Level ${level}`;
    //random button
    let ranIdx=Math.floor(Math.random()*3)
    let rancolor=btns[ranIdx];
    let ranBtn=document.querySelector(`.${rancolor}`)
    gameSeq.push(rancolor)
    console.log(gameSeq )
    btnFlash(ranBtn)
    
}

function checkAns(idx){   
    if(userSeq[idx]==gameSeq[idx]){
        if(userSeq.length==gameSeq.length){
           setTimeout(levelUp,800);
        }
    }else{
        h2.innerHTML=`Game is over ! Your score was <b> ${level} </br>press any key to start `;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white"
        },150)
        reset()
    }
}
function reset(){
    started=false;
    gameSeq=[]
    userSeq=[]
    level=0;
}
function btnPress(){
    let btn=this;
    btnFlash(btn);
    let usercolor=btn.getAttribute("id");
    userSeq.push(usercolor);
    checkAns(userSeq.length -1)
}
let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}

