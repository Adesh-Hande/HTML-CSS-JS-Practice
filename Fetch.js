async function show(){
        let response = await fetch("https://jsonplaceholder.typicode.com/posts")
        let data = await response.json(); // wait for JSON to parse
        console.log(data)

        
    let mapdata = data.map(x => x.id);
        // console.log(mapdata)


    
}
// show()

//  const fs = require('node:fs')
//  const http =require("https")
//  const path = require("path")
//  const fspromise =require('fs/promises')
// console.log(http)
// console.log("next .................")
//  console.log( fspromise)
// console.log(path)


let h2 = document.createElement("h2");
h2.innerHTML=" Hii"
let a = document.querySelector("div").appendChild(h2);
console.log(a)

let h1 = document.createElement("h1");
h1.innerHTML = "Hii";

let b = document.querySelector("div").appendChild(h1); // ✅ call the function
console.log(b); // logs the <h1> element you appended


let div = document.createElement("div");
div.innerHTML=`${fs}`
let c= document.querySelector("div").appendChild(div);
console.log(c)