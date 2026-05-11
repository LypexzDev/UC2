const frm = document.querySelector("form");
const resp = document.querySelector("h3");

frm.addEventListener("submit", (e) => {
    const num1 = parseFloat(frm.inNum1.value);
    const num2 = parseFloat(frm.inNum2.value);
    const media = (num1 + num2) / 2;
    resp.innerText = `A média de ${num1} e ${num2} é ${media}`;
    e.preventDefault();
});