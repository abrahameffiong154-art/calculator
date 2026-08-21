const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let firstNumber = "";
let operator = "";
let secondNumber = "";

buttons.forEach(function(button) {

    button.addEventListener("click", function() {

        const value = button.textContent;

        if (value === "C") {
            display.value = "0";
            firstNumber = "";
            operator = "";
            secondNumber = "";
            return;
        }

        if (value === "+" || value === "−" || value === "×" || value === "÷") {
            firstNumber = display.value;
            operator = value;
            display.value = "0";
            return;
        }

        if (value === "=") {

            secondNumber = display.value;

            const number1 = Number(firstNumber);
            const number2 = Number(secondNumber);

            let result;

            if (operator === "+") {
                result = number1 + number2;
            }

            if (operator === "−") {
                result = number1 - number2;
            }

            if (operator === "×") {
                result = number1 * number2;
            }

            if (operator === "÷") {
                result = number1 / number2;
            }

            display.value = result;

            return;
        }

        if (value === ".") {

            if (!display.value.includes(".")) {
                display.value += ".";
            }

            return;
        }

        if (display.value === "0") {
            display.value = value;
        } else {
            display.value += value;
        }

    });

});












