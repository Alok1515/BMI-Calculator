const inputEle = document.getElementById("input");

const errorEle = document.getElementById("error");

const resultEle = document.getElementById("result");

let errorTime;

inputEle.addEventListener("input", updateResults);

function updateResults() {
    if(inputEle.value <= 0 || isNaN(inputEle.value)) {
        errorEle.innerText = "Please enter a valid number!"

        clearTimeout(errorTime)

        errorTime = setTimeout(() => {
            errorEle.innerText = "";
            inputEle.value = "";
        }, 2000);
    } else {
        resultEle.innerText = (+inputEle.value / 2.2).toFixed(2);
    }

    if(inputEle.value != "") {

        setTimeout(() => {
            inputEle.value = "";
            resultEle.innerText = "";
        }, 10000)
    }
}