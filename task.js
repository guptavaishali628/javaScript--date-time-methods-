// craete two button start and stop to start or stop the clock time:

//start
let count=0;
let inter;
let start=()=>{
    inter=setInterval(()=>{
        document.querySelector("#count").innerHTML=count;
        count++;
    },1000)
}

//stop
let stop=()=>{
    inter=setInterval(()=>{
        if(count>10){
            clearInterval(inter)
        }
        document.querySelector("#count").innerHTML=count;
        count++;
    },1000)
}


