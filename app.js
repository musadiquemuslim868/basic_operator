

function add() {
    let x = document.getElementById("num1").value;
    let y = document.getElementById("num2").value;
    let output = document.getElementById("output");
    output.innerHTML = "";
    if (x === "" || y === "") {
        output.innerHTML = "Please enter both numbers"
    }
    else {
        output.innerHTML = Number(x) + Number(y);
    }
}
function sub() {
     let x = document.getElementById("num1").value;
    let y = document.getElementById("num2").value;
    let output = document.getElementById("output");
    output.innerHTML = "";
    if (x === "" || y === "") {
        output.innerHTML = "Please enter both numbers"
    }
    else {
        output.innerHTML = Number(x) - Number(y);
    }
}
function multiply() {
   let x = document.getElementById("num1").value;
    let y = document.getElementById("num2").value;
    let output = document.getElementById("output");
    output.innerHTML = "";
    if (x === "" || y === "") {
        output.innerHTML = "Please enter both numbers"
    }
    else {
        output.innerHTML = Number(x) * Number(y);
    }
}
function divide() {
    let x = document.getElementById("num1").value;
    let y = document.getElementById("num2").value;
    let output = document.getElementById("output");
    output.innerHTML = "";
    if (x === "" || y === "") {
        output.innerHTML = "Please enter both numbers"
    }
    else {
        output.innerHTML = Number(x) / Number(y);
    }
}
function checkEvenOdd() {
   let x = document.getElementById("num1").value;
    let y = document.getElementById("num2").value;
    let output = document.getElementById("output");
    output.innerHTML = "";
    if (x === "") {
        output.innerHTML = "Please enter both numbers"
    }
    else if (!Number.isInteger(Number(x))) {
        output.innerHTML = x + " is neither even nor odd number";
    }
    else if (Number(x) % 2 === 0) {
        output.innerHTML = x + " is even number number";
    }
    else {
        output.innerHTML = x + " is odd number number";
    }
    if (y === "") {
        output.innerHTML = "Please enter both numbers"
    }
    else if (!Number.isInteger(Number(y))) {
        output.innerHTML += "<br>" + y + " is neither even nor odd number";
    }
    else if (Number(y) % 2 === 0) {
        output.innerHTML += "<br>" + y + " is even number";
    }
    else {
        output.innerHTML += "<br>" + y + " is odd number";
    }
}

function resetCalculator() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("output").innerHTML = "Result will appear here";
}