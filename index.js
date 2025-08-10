//переменные для начала игры
let start = document.getElementById("first-stage-btn");

//переменные для этапа 1
let firstStage = document.getElementById("first-stage");
let input = document.getElementById("first-stage-input");
let answer = document.getElementById("first-stage-ans");
let quest = document.getElementById("first-stage-quest");

//переменные для этапа 2
let secondStage = document.getElementById("second-stage");
let img1 = document.getElementById("second-stage-img1");
let img2 = document.getElementById("second-stage-img2");
let secondText = document.getElementById("second-stage-text");

//переменные для этапа 3
let thirdStage = document.getElementById("third-stage");
let catImg = document.getElementById("third-stage-img");
let catsLove = document.getElementById("love-cat");
let catsFeed = document.getElementById("feed-cat");
let msg = document.getElementById("third-stage-msg");

//переменные для этапа 4
let fourthStage = document.getElementById("fourth-stage");
let bananaImg = document.getElementById("banana-img");
let carrotImg= document.getElementById("carrot-img");
let appleImg = document.getElementById("apple-img");
let tomatoImg = document.getElementById("tomato-img");
let watermelonImg = document.getElementById("watermelon-img");
let fourthText =  document.getElementById("fourth-stage-text");
let btnFourth = document.getElementById("fourth-button");

//переменные для этапа 5
let fifthStage = document.getElementById("fifth-stage");
let greenBtn = document.getElementById("green-btn");
let green2Btn = document.getElementById("green2-btn");
let redBtn = document.getElementById("red-btn");
let red2Btn = document.getElementById("red2-btn");
let yellowBtn = document.getElementById("yellow-btn");
let yellow2Btn = document.getElementById("yellow2-btn");
let fifthText = document.getElementById("fifth-stage-text");

//начало этапа 1

const startGame = () => {
    firstStage.classList.remove("hide");
    firstStage.classList.add("first-stage-visible");
};

start.addEventListener("click", startGame);

let checkAns = () => {
    if (input.value == 22){
        quest.textContent = "Так держать! Переход на следующий этап..."
        setTimeout(() =>{
            input.value = ''
            quest.textContent = ''
            firstStage.classList.remove("first-stage-visible");
            firstStage.classList.add("hide");
            secondStage.classList.remove("hide");
            secondStage.classList.add("second-stage-visible");
    },2000);
    }else{
        quest.textContent = "Пока неправильно, попробуй еще раз"
    }
};

answer.addEventListener("click",checkAns);

//начало этапа 2

const trueClick = () =>{
    secondText.textContent = "Правильно! Следующий этап...";
    setTimeout(() =>{
        secondText.textContent = '';
        secondStage.classList.remove("second-stage-visible");
        secondStage.classList.add("hide");
        thirdStage.classList.remove("hide");
        thirdStage.classList.add("third-stage-visible");
    },2000);
};

const falseClick = () =>{
    secondText.textContent = "Неправильно!";
    setTimeout(() =>{
        secondText.textContent = '';
        secondStage.classList.remove("second-stage-visible");
        secondStage.classList.add("hide");
        firstStage.classList.remove("hide");
        firstStage.classList.add("first-stage-visible");
    },2000);
};

img2.addEventListener("click",falseClick);
img1.addEventListener("click",trueClick);

//начало этапа 3

let loveCat = 0;

catsLove.textContent = loveCat;

let getLove = () =>{
    loveCat += 10;
    catsLove.textContent = loveCat;
    if (loveCat == 100){
        msg.textContent = "Котенок счастлив! Следующий этап..."
        setTimeout(() =>{
            loveCat = 0;
            catsLove.textContent = loveCat;
            msg.textContent = '';
            thirdStage.classList.remove("third-stage-visible");
            thirdStage.classList.add("hide");
            fourthStage.classList.remove("hide");
            fourthStage.classList.add("fourth-stage-visible");
        },2000);
    }
};

catImg.addEventListener("click", getLove);


//начало этапа 4



const fourthTrueClick = () =>{
    document.getElementById("apple-img").src="green.jpg";
    fourthText.textContent = "Верно!";
    setTimeout(() =>{
        fourthStage.classList.remove("fourth-stage-visible");
        fourthStage.classList.add("hide");
        fifthStage.classList.remove("hide");
        fifthStage.classList.add("fifth-stage-visible");
    },4000);
};

const fourthTrueClick2 = () =>{
    document.getElementById("banana-img").src="green.jpg";
    fourthText.textContent = "Верно!";
    setTimeout(() =>{
        fourthStage.classList.remove("fourth-stage-visible");
        fourthStage.classList.add("hide");
        fifthStage.classList.remove("hide");
        fifthStage.classList.add("fifth-stage-visible");
    },4000);
};

const fourthFalseClick = () =>{
    document.getElementById("carrot-img").src="red.jpeg";
    fourthText.textContent = "Это овощ";
    setTimeout(() =>{
        fourthText.textContent = '';
        fourthStage.classList.remove("fourth-stage-visible");
        fourthStage.classList.add("hide");
        firstStage.classList.remove("hide");
        firstStage.classList.add("first-stage-visible");
    },1000);
};

const fourthFalseClick2 = () =>{
    document.getElementById("tomato-img").src="red.jpeg";
    fourthText.textContent = "Это овощ";
    setTimeout(() =>{
        fourthText.textContent = '';
        fourthStage.classList.remove("fourth-stage-visible");
        fourthStage.classList.add("hide");
        firstStage.classList.remove("hide");
        firstStage.classList.add("first-stage-visible");
    },1000);
};

const fourthFalseClick3 = () =>{
    document.getElementById("watermelon-img").src="red.jpeg";
    fourthText.textContent = "Это ягода";
    setTimeout(() =>{
        fourthText.textContent = '';
        fourthStage.classList.remove("fourth-stage-visible");
        fourthStage.classList.add("hide");
        firstStage.classList.remove("hide");
        firstStage.classList.add("first-stage-visible");
    },1000);
};


carrotImg.addEventListener("click",fourthFalseClick);
watermelonImg.addEventListener("click",fourthFalseClick3);
tomatoImg.addEventListener("click",fourthFalseClick2);
bananaImg.addEventListener("click",fourthTrueClick2);
appleImg.addEventListener("click",fourthTrueClick);


// начало этапа 5
const compareGreen = () => {
    greenBtn.classList.add("find-green-btn");
    clickAns.classList.remove("hide");
    clickAns.classList.add("next-btn");
};

const compareGreen2 = () =>{
    
    green2Btn.classList.add("find-green-btn");
    clickAns.classList.remove("hide");
    clickAns.classList.add("next-btn");
};

const compareRed = () => {
    redBtn.classList.add("find-red-btn");
    clickAns.classList.remove("hide");
    clickAns.classList.add("next-btn");
};

const compareRed2 = () =>{
    red2Btn.classList.add("find-red-btn");
    clickAns.classList.remove("hide");
    clickAns.classList.add("next-btn");
};

const compareYellow = () => {
    yellowBtn.classList.add("find-yellow-btn");
    clickAns.classList.remove("hide");
    clickAns.classList.add("next-btn");
};

const compareYellow2 = () =>{
    yellow2Btn.classList.add("find-yellow-btn");
    clickAns.classList.remove("hide");
    clickAns.classList.add("next-btn");
};

greenBtn.addEventListener("click",compareGreen);
green2Btn.addEventListener("click",compareGreen2);

redBtn.addEventListener("click",compareRed);
red2Btn.addEventListener("click",compareRed2);

yellowBtn.addEventListener("click",compareYellow);
yellow2Btn.addEventListener("click",compareYellow2);

fifthText.textContent = "Это был последний этап!";







