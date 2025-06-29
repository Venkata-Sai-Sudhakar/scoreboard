let homeStoreEl=document.getElementById("score-1")
let homeScore=0
let scorePlusOne=document.getElementById("by-one")
function one(){
    homeScore+=1
    homeStoreEl.innerText=homeScore

}
let scorePlustwo=document.getElementById("by-two")
function two(){
    homeScore+=2
    homeStoreEl.innerText=homeScore

}
let scorePlusthree=document.getElementById("by-three")
function three(){
    homeScore+=3
    homeStoreEl.innerText=homeScore

}

let homeStorageEl=document.getElementById("score-2")
let scoreboard=0
let incrementbyone=document.getElementById("with-1")
function ab(){
    scoreboard+=1
    homeStorageEl.innerText=scoreboard
}
let incrementbytwo=document.getElementById("with-2")
function bc(){
    scoreboard+=2
    homeStorageEl.innerText=scoreboard
}
let incrementbythree=document.getElementById("with-3")
function cd(){
    scoreboard+=3
    homeStorageEl.innerText=scoreboard
}

let newone = document.getElementById("new");
function fresh() {
    homeScore=0
    scoreboard=0
    homeStoreEl.innerText=homeScore
    homeStorageEl.innerText=scoreboard
    
}