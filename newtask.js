// console.log(+true)
// console.log(+false)


// console.log(+"Hii")
// let a =5;
// let b=6;
// ++a
// console.log(a)
// console.log(++a)
// b++
// console.log(b)
// b++
// console.log(b)

//   var a=200;
// {
//   let a=400;
// }
// var b=a;
// {
//     let b =400;
// }
// // console.log(b)


// function callback(){
//     console.log("This is callback function")
// }
// function getData(id,callback){
//     console.log(id);
//     callback()

// }
// getData(1,callback)


// let promise = new Promise((resolve,reject)=>{
//     // let random =   Math.floor((Math.random()*100))
//     let random= Math.random()
//     if(random<0.5){
//         console.log("This number is smaller than 0.5 = "+random)
//         resolve("resolve")
//     }
//     else{
//         console.log("This number is greater than 0.5 = "+random)
//         reject("rejected")
//     }
// })

// promise.then((res)=>{
// console.log(res)
// }).catch((err)=>{
//     console.log(err)
// })


// let fetch()


function x(){
    for(let i=0; i<=5;i++)   //using var or let
    {
        setTimeout(()=>{
            console.log(i)
        },i*1000)
    }
} 
// x()
function loop(i){
        setTimeout(()=>{console.log(i)},1000*i)
}

function z(){
    for(let i=1;i<=5;i++){
    //    (function(i){
    //         setTimeout(()=>console.log(i),i*1000);

    //     })(i);    //Immediate invoke function
       loop(i)
    } 
    }

// z()
  

