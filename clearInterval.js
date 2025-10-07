// The clearInterval(function(setInterval))--> method in JavaScript is used to stop a repeating action that was started by setInterval().

let count=0;
let display=()=>{
    let inter=setInterval(()=>{
        if(count>10){
            clearInterval(inter);
        }
        document.querySelector("#count").innerHTML=count;
        count++;
    },1000)
}
