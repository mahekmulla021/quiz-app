const quiz = [
{q:"Which language runs in browser?", a:["Java","C","Python","JavaScript"], c:3},
{q:"2 + 2 = ?", a:["3","4","5","6"], c:1},
{q:"HTML stands for?", a:[
"Hyper Trainer Marking Language",
"Hyper Text Markup Language",
"Hyper Text Marketing",
"None"], c:1}
];

let index=0;
let score=0;
let time=10;
let timer;

function startTimer(){
    clearInterval(timer);
    time=10;
    document.getElementById("timer").innerText="Time: "+time;

    timer=setInterval(()=>{
        time--;
        document.getElementById("timer").innerText="Time: "+time;

        if(time===0){
            nextQuestion();
        }
    },1000);
}

function loadQuestion(){

    if(index >= quiz.length){
        document.getElementById("questionBox").innerHTML="Quiz Finished!";
        document.getElementById("options").innerHTML="";
        document.getElementById("timer").innerHTML="";
        document.getElementById("score").innerText="Score: "+score;
        return;
    }

    document.getElementById("questionBox").innerText=quiz[index].q;

    let optionsHTML="";
    quiz[index].a.forEach((opt,i)=>{
        optionsHTML += `
        <div>
            <input type="radio" name="opt" value="${i}">
            ${opt}
        </div>`;
    });

    document.getElementById("options").innerHTML=optionsHTML;

    // progress bar
    let progress=((index)/quiz.length)*100;
    document.getElementById("progressBar").style.width=progress+"%";

    startTimer();
}

function nextQuestion(){
    let selected=document.querySelector('input[name="opt"]:checked');
    if(selected && selected.value == quiz[index].c){
        score++;
    }
    index++;
    loadQuestion();
}

loadQuestion();
