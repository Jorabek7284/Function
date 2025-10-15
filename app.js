// Function declaration

// function kvadrat(son) {
//     console.log(son + son);
    
// }
// kvadrat(2)


// Function expression

// let kvadrat = function(son) {
//     console.log(son + son);
    
// }
// kvadrat(2)



// Array function

// let kvadrat = (son) => {
//     console.log(son + son);
    
// }
// kvadrat(2)



// let savol = prompt('son kiriting')

// function kvadrat(son) {
//     let natija = son ** 2
//     let natija1 = son ** 3
//     let natija2 = natija + natija1
//     console.log(`${son} kvadrati ${natija} kubi  ${natija1} yigindisi ${natija2}`);

// }
// kvadrat(savol)



// let savol = prompt('son kiriting')

// let kvadrat = function(son) {
//     let natija = son ** 2
//     let natija1 = son ** 3
//     let natija2 = natija + natija1
//     console.log(`${son} kvadrati ${natija} kubi  ${natija1} yigindisi ${natija2}`);
// }
// kvadrat(savol)

// let savol = prompt('son kiriting')

// let kvadrat = (son) => {
//     let natija = son ** 2
//     let natija1 = son ** 3
//     let natija2 = natija + natija1
//     console.log(`${son} kvadrati ${natija} kubi  ${natija1} yigindisi ${natija2}`);
// }
// kvadrat(savol)


let bola = document.querySelector('.bola')
let kvadratr = document.querySelector('.kvadrat')
bola.onclick = function() {
    kvadratr.style.width = '100px' 
    kvadratr.style.height = '100px' 
    kvadratr.style.border = '1px solid black' 
    kvadratr.style.backgroundColor = 'black'
    kvadratr.style.marginLeft = '500px'
    kvadratr.style.marginTop = '50px'
    kvadratr.style.transition = 'all 1s linear'
}

let bola1 = document.querySelector('.bola1')
let dumaloq = document.querySelector('.dumaloq')
bola1.onclick = function() {
    dumaloq.style.width = '100px' 
    dumaloq.style.height = '100px' 
    dumaloq.style.border = '1px solid orange' 
    dumaloq.style.borderRadius = '50%'
    dumaloq.style.backgroundColor = 'orange'
    dumaloq.style.marginLeft = '50px'
    dumaloq.style.marginTop = '50px'
    
    dumaloq.style.transition = 'all 1s linear'
}

let bola2 = document.querySelector('.bola2')
let uzun = document.querySelector('.uzun')
bola2.onclick = function() {
    uzun.style.width = '200px' 
    uzun.style.height = '100px' 
    uzun.style.border = '1px solid red' 
    uzun.style.borderRadius = '20px'
    uzun.style.backgroundColor = 'red'
    uzun.style.marginTop = '50px'
    uzun.style.marginLeft = '50px'
    uzun.style.transition = 'all 1s linear'
}