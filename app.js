
function add() {
    let x = document.getElementById("num1").value;
    let y = document.getElementById("num2").value;
    let output = document.getElementById("output");
    output.innerHTML = "";
    output.innerHTML = Number(x) + Number(y);
}

function sub() {
    let x = document.getElementById("num1").value;
    let y = document.getElementById("num2").value;
    let output = document.getElementById("output");
    output.innerHTML = "";
    output.innerHTML = Number(x) - Number(y);
}
function multiply() {
    let x = document.getElementById("num1").value;
    let y = document.getElementById("num2").value;
    let output = document.getElementById("output");
    output.innerHTML = "";
    output.innerHTML = Number(x) * Number(y);
}
function divide() {
    let x = document.getElementById("num1").value;
    let y = document.getElementById("num2").value;
    let output = document.getElementById("output");
    output.innerHTML = "";
    output.innerHTML = Number(x) / Number(y);
}
function checkEvenOdd() {
    let x = Number(document.getElementById("num1").value);
    let y = Number(document.getElementById("num2").value);
    let output = document.getElementById("output");
    let result = "";

    // Check x
    if (!Number.isInteger(x)) {
        result += x + " is neither even nor odd.<br>";
    } else if (x % 2 === 0) {
        result += x + " is even.<br>";
    } else {
        result += x + " is odd.<br>";
    }

    // Check y
    if (!Number.isInteger(y)) {
        result += y + " is neither even nor odd.";
    } else if (y % 2 === 0) {
        result += y + " is even.";
    } else {
        result += y + " is odd.";
    }

    output.innerHTML = result;
}

// 🔹 Reset function
function resetCalculator() {
    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";
    document.getElementById("output").innerText = "Result will appear here";
}
