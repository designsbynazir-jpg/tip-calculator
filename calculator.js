const btnEl = document.getElementById("calculate")
const billInput = document.getElementById("bill")
const tipSpan = document.getElementById("tip")
function calculateTip(){
    const billValue = billInput.value;
    const tipValue = billValue * (5/100);
    tipSpan.innerText = tipValue;
}
btnEl.addEventListener("click", calculateTip)