function updateClock(){
  const clock=document.getElementById("clock");
  if(!clock) return;
  let now=new Date();
  let hours=now.getHours();
  let minutes = now.getMinutes();
  let seconds=now.getSeconds();
  console.log(now);
  
  hours=hours<10? '0' + hours :hours;
  minutes=minutes<10 ?'0' + minutes :minutes;
  seconds=seconds<10 ?"0" + seconds:seconds;
   clock.textContent = `${hours}:${minutes}:${seconds}`;
}

updateClock();
setInterval(updateClock,100)