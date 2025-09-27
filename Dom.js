// console.log(document.body)
let h1 = document.querySelector("h1")
// console.log(h1)
h1.addEventListener("click", (e) => {

    // let random = Math.random()
    // console.log(e)
    // console.log(h1.classList.toggle(!true))
    if (h1.classList.toggle(!true)) {
        h1.style.color = "red"

    }
    else {
        h1.style.color = "green"
    }
})


console.log(h1.innerText)
h1.innerText = h1.innerText + " From learn in YouTube"

let divs = document.querySelectorAll("div")
// console.log(divs)
// divs[0].innerText="This is First 1"
// divs[1].innerText="This is First 2"
// divs[2].innerText="This is First 3"

for (let i = 0; i < divs.length; i++) {
    divs[i].innerText = `Div ${i + 1}`

}


// let i=0;
// for(div of divs){
//     divs[i].innerText=`${i} `
//     i++
//     console.log(divs)
// }

// alert(windows)
