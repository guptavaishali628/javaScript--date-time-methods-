//setTimeout(function, delay)-->is used to execute a func once after a specified time delay(in miliseconds).
//syntax:- setTimeOut(function, delay)
// it behave js as a asynchronous:

console.log("ordered");

setTimeout(()=>{
    console.log("preparing");
}, 3000)//milisecond main time likhenge;

