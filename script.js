let bt = document.getElementById(`bt`)
let inp1 = document.getElementById(`inp1`)
let inp2 = document.getElementById(`inp2`)
let inp3 = document.getElementById(`inp3`)
let inp4 = document.getElementById(`inp4`)
let inp5 = document.getElementById(`inp5`)

bt.onclick = function () {
    if (inp1.value == ``) {
        let hh1 = document.getElementById(`hh1`).textContent = `Error `
    }
    else {
        hh1.textContent = `Correct`
    }

    if (inp2.value == ``) {
        let hh2 = document.getElementById(`hh2`).textContent = `Error `
    }
    else {
        hh2.textContent = `Correct`
    }
    if (inp3.value == ``) {
        let hh3 = document.getElementById(`hh3`).textContent = `Error `
    }
    else {
        hh3.textContent = `Correct`
    }
    if (inp4.value == `008`) {
        let hh4 = document.getElementById(`hh4`).textContent = `Correct `
    }
    else {
        hh4.textContent = `Error`
    }
    if (inp5.value == `008`) {
        let hh5 = document.getElementById(`hh5`).textContent = `Correct`
    }
 else if(inp5.value ==  ``){
    hh5.textContent = `Error`
 }
 else{
    hh5.textContent = `Passwords do not match`
 }
}
