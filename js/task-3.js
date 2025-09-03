const inputElement = document.querySelector("#name-input");
const outputElement = document.querySelector("#name-output");

inputElement.addEventListener("input", () => {
    const trimmedValue = inputElement.value.trim();
        if (trimmedValue === "") {
        outputElement.textContent = "Anonymous";
    } else {
        outputElement.textContent = trimmedValue;
    }
});