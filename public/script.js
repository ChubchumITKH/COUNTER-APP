
const boxCounter = document.querySelector(".counter");
const btnCounter = document.querySelectorAll(".btn-counter");

let number = 0;

btnCounter.forEach((box) => {
    box.addEventListener("click", function(event) {

        const checked = event.currentTarget.innerHTML.toLowerCase();

        if(checked === "increase") {
            number++;
        }

        else if (checked === "decrease") {
            number--;
        }

        else {
            number = 0;
        }

        boxCounter.textContent = number;
    })
})