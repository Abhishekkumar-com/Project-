function calculate(operator) {

    let num1 = document.getElementById("num1").value;
    let num2 = document.getElementById("num2").value;

    if (num1 === "" || num2 === "") {
        document.getElementById("result").innerText =
            "Enter both numbers";
        return;
    }

    num1 = Number(num1);
    num2 = Number(num2);

    let answer;

    switch (operator) {

        case "+":
            answer = num1 + num2;
            break;

        case "-":
            answer = num1 - num2;
            break;

        case "*":
            answer = num1 * num2;
            break;

        case "/":
            if (num2 === 0) {
                answer = "Cannot divide by zero";
            } else {
                answer = num1 / num2;
            }
            break;
    }

    document.getElementById("result").innerText = answer;
}


function clearCalculator() {

    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";

    document.getElementById("result").innerText = "0";

}