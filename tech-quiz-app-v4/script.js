// Technical Quiz App (v4 fixed)

const questions = [
  {id:1, category:"JavaScript", question:"Which of the following is NOT a primitive type in JavaScript?", options:["String","Boolean","Object","Number"], answerIndex:2, explanation:"Object is a reference type, while String, Boolean, and Number are primitive types."},
  {id:2, category:"HTML", question:"Which HTML element is used to define important text (semantically)?", options:["<b>","<i>","<strong>","<span>"], answerIndex:2, explanation:"<strong> conveys semantic importance, whereas <b> is purely presentational."},
  {id:3, category:"CSS", question:"What does the 'flex: 1' shorthand typically expand to?", options:["flex-grow:1; flex-shrink:0; flex-basis:auto","flex-grow:1; flex-shrink:1; flex-basis:0%","flex-grow:0; flex-shrink:1; flex-basis:auto","flex-grow:1; flex-shrink:1; flex-basis:auto"], answerIndex:1, explanation:"flex:1 is flex-grow:1; flex-shrink:1; flex-basis:0%."},
  {id:4, category:"Bootstrap", question:"Which Bootstrap 5 class creates a responsive grid column that spans 6 units on medium screens?", options:[".col-md-6",".col-sm-6",".col-lg-6",".col-6-md"], answerIndex:0, explanation:"Use .col-md-6 to span 6 grid columns at the md breakpoint."},
  {id:5, category:"Web", question:"Which HTTP status code usually indicates a resource was not found?", options:["200","301","404","500"], answerIndex:2, explanation:"404 Not Found indicates the resource doesn't exist on the server."},
  {id:6, category:"JavaScript", question:"What is the output of typeof null in JavaScript?", options:["'null'","'object'","'undefined'","'number'"], answerIndex:1, explanation:"Due to a long-standing quirk, typeof null returns 'object'."},
  {id:7, category:"HTML", question:"Which attribute is recommended for images to improve accessibility and SEO?", options:["title","alt","rel","data-img"], answerIndex:1, explanation:"The alt attribute provides a text alternative for images."},
  {id:8, category:"CSS", question:"Which CSS unit scales with the root element’s font-size?", options:["em","rem","vh","px"], answerIndex:1, explanation:"rem is based on the root element’s font-size; em is based on the current element’s font-size."},
  {id:9, category:"Bootstrap", question:"Which component in Bootstrap provides dismissible alerts?", options:["Toast","Badge","Alert","Dropdown"], answerIndex:2, explanation:"Bootstrap Alerts support contextual feedback messages and can be made dismissible."},
  {id:10, category:"Web", question:"Which HTML tag improves site discoverability by giving a brief page summary to search engines?", options:["<meta name='description'>","<meta name='keywords'>","<link rel='canonical'>","<script type='application/ld+json'>"], answerIndex:0, explanation:"The meta description summarizes the page and is often shown in search results."}
];

let current = 0;
let score = 0;
let selectedIndices = [];
let alreadyAnswered = [];

const dom = {};

function initDOM(){
  ["introSection","quizSection","quizCard","currentIndex","totalCount","questionText","optionsList","progressBar","progressBarBack","scoreNow","scoreNowBack","prevBtn","nextBtn","backPrevBtn","backNextBtn","yourAnswer","correctAnswer","explanationText","resultCard","finalScore","finalTotal","finalAccuracy","strengthsList","focusList","emojiFeedback","restartBtn","resetBtn","startBtn"]
  .forEach(id=>dom[id]=document.getElementById(id));
}

function init(){
  selectedIndices = Array(questions.length).fill(null);
  alreadyAnswered = Array(questions.length).fill(false);
  current = 0; score = 0;
  dom.totalCount.textContent = questions.length;
  renderQuestion();
  wireHandlers();
}

function wireHandlers(){
  dom.prevBtn.onclick = ()=>go(-1);
  dom.backPrevBtn.onclick = ()=>go(-1);
  dom.restartBtn.onclick = ()=>resetQuiz();
  dom.resetBtn.onclick = (e)=>{e.preventDefault();resetQuiz();};
}

function resetQuiz(){
  dom.resultCard.classList.add("d-none");
  dom.quizCard.classList.remove("d-none","flipped");
  init();
}

function go(delta){
  current = Math.min(Math.max(0,current+delta),questions.length-1);
  dom.quizCard.classList.remove("flipped");
  renderQuestion();
}

function renderQuestion(){
  const q = questions[current];
  dom.currentIndex.textContent = current+1;
  dom.questionText.textContent = q.question;
  dom.progressBar.style.width = (current/questions.length*100)+"%";
  dom.scoreNow.textContent = score;
  dom.prevBtn.disabled = current===0;

  dom.optionsList.innerHTML = "";
  q.options.forEach((opt,idx)=>{
    const btn=document.createElement("button");
    btn.className="list-group-item list-group-item-action";
    btn.textContent=opt;
    btn.onclick=()=>handleAnswer(idx);
    if(selectedIndices[current]!==null){
      if(idx===q.answerIndex)btn.classList.add("correct");
      if(idx===selectedIndices[current]&&idx!==q.answerIndex)btn.classList.add("incorrect");
    }
    dom.optionsList.appendChild(btn);
  });

  updateNextBtn();
}

function updateNextBtn(){
  if(selectedIndices[current]!==null){
    if(current===questions.length-1){
      dom.nextBtn.textContent="Finish";
      dom.nextBtn.disabled=false;
      dom.nextBtn.onclick=()=>showResults();
    }else{
      dom.nextBtn.textContent="Next →";
      dom.nextBtn.disabled=false;
      dom.nextBtn.onclick=()=>go(1);
    }
  }else{
    dom.nextBtn.disabled=true;
    dom.nextBtn.textContent=current===questions.length-1?"Finish":"Next →";
    dom.nextBtn.onclick=null;
  }
}

function handleAnswer(idx){
  const q=questions[current];
  if(!alreadyAnswered[current]){
    if(idx===q.answerIndex)score++;
    alreadyAnswered[current]=true;
  }
  selectedIndices[current]=idx;
  updateNextBtn();
  populateBackFace();
  setTimeout(()=>dom.quizCard.classList.add("flipped"),150);
}

function populateBackFace(){
  const q=questions[current];
  dom.yourAnswer.textContent=q.options[selectedIndices[current]];
  dom.correctAnswer.textContent=q.options[q.answerIndex];
  dom.explanationText.textContent=q.explanation;
  dom.backPrevBtn.disabled=current===0;
  if(current===questions.length-1){
    dom.backNextBtn.textContent="Finish";
    dom.backNextBtn.onclick=()=>showResults();
  }else{
    dom.backNextBtn.textContent="Next →";
    dom.backNextBtn.onclick=()=>go(1);
  }
}

function showResults(){
  dom.quizCard.classList.add("d-none");
  dom.resultCard.classList.remove("d-none");
  dom.finalScore.textContent=score;
  dom.finalTotal.textContent=questions.length;
  dom.finalAccuracy.textContent=Math.round(score/questions.length*100)+"%";
  const acc=score/questions.length*100;
  let emoji="😞";
  if(acc===100)emoji="🏆"; else if(acc>=80)emoji="🎉"; else if(acc>=50)emoji="😊"; else emoji="😞";
  dom.emojiFeedback.textContent=emoji;
  dom.strengthsList.innerHTML=""; dom.focusList.innerHTML="";
  const byCategory={};
  questions.forEach((q,i)=>{
    if(!byCategory[q.category])byCategory[q.category]={total:0,correct:0};
    byCategory[q.category].total++;
    if(selectedIndices[i]===q.answerIndex)byCategory[q.category].correct++;
  });
  Object.entries(byCategory).forEach(([cat,stats])=>{
    const li=document.createElement("li");
    li.textContent=`${cat}: ${stats.correct}/${stats.total} correct`;
    if(stats.correct>=Math.ceil(stats.total*0.7))dom.strengthsList.appendChild(li);
    else dom.focusList.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded",()=>{
  initDOM();
  dom.startBtn.onclick=()=>{
    dom.introSection.classList.add("d-none");
    dom.quizSection.classList.remove("d-none");
    resetQuiz();
  };
});
