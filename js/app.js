const elSwitchTraffic = document.getElementById("switchTraffic");
const elSwitchBtn = document.getElementById("switchBtn");
const elMainTraffic = document.getElementById("mainTraffic");
const elRed = document.getElementById("red");
const elYellow = document.getElementById("yellow");
const elGreen = document.getElementById("green");



function resetColors() {
    elRed.classList.add("bg-[gray]")
    elYellow.classList.add("bg-[gray]");
    elGreen.classList.add("bg-[gray]");
    
}

function traffic() {
    resetColors();
    elRed.classList.add("bg-[red]")

    setTimeout(() => {
        resetColors()
        elRed.classList.remove("bg-[red]")
elYellow.classList.remove("bg-[gray]");
        elYellow.classList.add("bg-[#ebc12d]");
    }, 5000);

    setTimeout(() => {
        resetColors();
        elGreen.classList.remove("bg-[gray]")
        elGreen.classList.add("bg-[#1da81f]");

    }, 7000);

    setTimeout(() => {
        elRed.classList.remove("bg-[red]")
        elYellow.classList.add("bg-[#ebc12d]");
    }, 12000 );

    setTimeout(() => {
        traffic()
    }, 13000);

}

traffic()



// elSwitchTraffic.addEventListener("change", () => {
//   if (elSwitchTraffic.checked) {
//     elRed.classList.remove("bg-[red]")
//     elGreen.classList.remove("bg-[#1da81f]");
//     elYellow.classList.remove("bg-[#ebc12d]");
//   } else {
//     resetColors();
//   }
// });










































// const promise = new Promise((resolve, reject)=>{
//     setTimeout(() => {
//         resolve("done")
//     }, 2000);
// });


// const getPromise= () =>{
//     console.log("getPromise function called");
//     return new Promise((resolve, reject)=>{
//         setTimeout(() => {
//             resolve("done")
//         },2000 );
//     })
    
// };

// const sllepTimer= async ()=>{
//     for (let index = 0; index < 10; index++) {
//         await getPromise();
//         console.log(index);
//     }
// }
// sllepTimer()