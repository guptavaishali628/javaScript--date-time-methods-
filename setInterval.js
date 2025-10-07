//setInterval(function, interval)-->it is used to execute function repeatedly at specified intervals(in miliseconds);

// setInterval(()=>{
//     console.log("My name is Vaishali Gupta");
// },2000)

//Que 1-->console pr counting hoti jaye har 1 sec main:
//  let count=0;
//  setInterval(()=>{
//     console.log(count);
//      count++;
//  },1000);

//Que 2--> console ki jgh browser pr print krana hai:
let count=0;
let display=()=>{
    setInterval(()=>{
        if(count>10){  // when the count get grater than 10 then the function will stop;
            return;
        }
        document.querySelector("#count").innerHTML=count;
        count++;
    },1000)
}


