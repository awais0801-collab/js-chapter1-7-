let firstName = "Muhammad Awais"
let lastName = "Ahmad"
let fullName = firstName + " " + lastName
document.getElementById("alertNames").onclick = () => {
    alert(fullName)
    document.getElementById("statementBox").innerHTML = 
    `let firstName = "Muhammad Awais"
let lastName = "Ahmad"
let fullName = firstName + " " + lastName`
    document.getElementById("outputBox").innerHTML = "My full name is " + fullName
}



let CNIC = "33100-5751290-7"
document.getElementById("alertNumbers").onclick = () => {
    alert( CNIC )
    document.getElementById("statementBox").innerHTML = 
    `let CNIC = "33100-5751290-7"`
    document.getElementById("outputBox").innerHTML = "This is CNIC Number " + CNIC
}

// let variableRuls = 
// "Quick and red brown fox jumpx over the lazy dog. Quick and red brown fox jumps over the lazy dog Quick and red brown fox jumps over the lazy dog Quick and red brown fox jumps over the lazy dog  "

let variableNames = "let, var, const. "
document.getElementById("showVariableNames").onclick = () => {
    // alert(variableNames)
    document.getElementById("statementBox").innerHTML = `let variableNames = "let, var, const. "`
    document.getElementById("outputBox").innerHTML = "This is variales " + variableNames  
} 

// let beforeCamelCase = `
// <ul>
// <li>User name responce</li>
// <li>Quick and red brown fox</li>
// </ul>
// `
let afterCamelCase = `
<ul>
<li>userNameResponce</li>
<li>quickAndRedBrownFox</li>
</ul>
`
document.getElementById("showCamelCaseExamples").onclick = () => {
    document.getElementById("statementBox").innerHTML = 
    document.getElementById("outputBox").innerHTML = afterCamelCase  
}

let beforeSum = "8 + 5"
let afterSum = 8 + 5
document.getElementById("sum2Numbers").onclick = () => {
    document.getElementById("statementBox").innerHTML = " let beforeSum = '8 + 5'"
    document.getElementById("outputBox").innerHTML = afterSum  
}

let beforeSubtract = "7 - 4"
let afterSubtract = 7 - 4
document.getElementById("Subtract2Numbers").onclick = () => {
    document.getElementById("statementBox").innerHTML = " let beforeSubtract = '7 - 4'"
    document.getElementById("outputBox").innerHTML = afterSubtract  
}
let beforeMultiply = "5 * 4"
let afterMultiply = 5 * 4
document.getElementById("multiply2Numbers").onclick = () => {
    document.getElementById("statementBox").innerHTML = " let beforeMultiply = '5 * 4'"
    document.getElementById("outputBox").innerHTML = afterMultiply  
}
let beforeDivide = "8 / 2"
let afterDivide = 8 / 2
document.getElementById("divide2Numbers").onclick = () => {
    document.getElementById("statementBox").innerHTML = "let beforeDivide = '8 / 2'"
    document.getElementById("outputBox").innerHTML = afterDivide  
}
let x = 2
let y = 3
let z = 4
let xyz = x * y * z
document.getElementById("claculateSomeNumbers").onclick = () => {
    document.getElementById("statementBox").innerHTML = 
    `let x = 2
    let y = 3
    let z = 4
    let xyz = x * y * z`
    document.getElementById("outputBox").innerHTML = xyz  

} 

// for removing text from statement-box
document.getElementById("clearStatement").onclick = () => {
    document.getElementById("statementBox").innerHTML = ""
}
// for removing text from Output box
document.getElementById("clearOutput").onclick = () => {
    document.getElementById("outputBox").innerHTML = ""
}