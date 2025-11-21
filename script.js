const display = document.getElementById("display");
const calculator = document.querySelector(".calculator");

const buttons = [
    "7",
    "8",
    "9",
    "/",
    "4",
    "5",
    "6",
    "*",
    "1",
    "2",
    "3",
    "-",
    "0",
    "C",
    "=",
    "+",
];

buttons.forEach((value) => {
    const button = document.createElement("button");
    button.textContent = value;

    if (["/", "*", "-", "+"].includes(value)) button.classList.add("operator");
    if (value === "C") button.classList.add("clear");
    if (value === "=") button.classList.add("equal");

    button.addEventListener("click", () => handleClick(value));
    calculator.appendChild(button);
});

function handleClick(value) {
    if (value === "C") {
        display.value = "";
    } else if (value === "=") {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    } else {
        display.value += value;
    }
}
