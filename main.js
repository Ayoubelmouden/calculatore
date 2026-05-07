


const buttons = document.querySelectorAll("button")
const display = document.getElementById("display")

let expression = "";

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.textContent;
        if (button.textContent == "C") {
            expression = "";
            display.textContent = "0"
            return;
        }
        if (button.textContent == "=") {
            display.textContent = eval(expression).toString();
            return;
        }
        expression += value;
        display.textContent = expression;
    })
})




