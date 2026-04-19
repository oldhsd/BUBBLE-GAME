 let time=60;
 let numr=0;
 let numh=0;
 let score=0;
 
 function makebubble(){
let clustor=""
for(let i=0;i<120;i++){
     numr=Math.floor(Math.random()*10)
    let chunk=`<div class="bubble">${numr}</div>`
    clustor += chunk;
   document.querySelector("#panel-btm").innerHTML=clustor;
}
 }
  makebubble()
 
 function timer(){
    
     let interval= setInterval(function(){
      if(time>0){
         time--
         document.querySelector("#bt").innerHTML=time;
      }
      else{
         clearInterval(interval);
         document.querySelector("#panel-btm").innerHTML=`<h1> gameover </h1>`;
      }
     },1000)
 }
  timer()
  function hit(){
   numh=Math.floor(Math.random()*10)
  document.querySelector("#bh").innerHTML=numh;
  }
  hit()
  function increasescore(){
   score += 10;
   
      document.querySelector("#bs").innerHTML=score;
   
   }
   
      document.querySelector("#panel-btm").addEventListener("click",function(dt){
       let clicked = Number(dt.target.textContent)
       if(clicked===numh){
   increasescore()
   makebubble()
   hit()
   
  }
    })
  
   
  
  