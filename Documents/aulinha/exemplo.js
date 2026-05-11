// criar referencia ao form e ao elemento h3 (onde vai exibir a resposta)

const frm = document.querySelector("form");
const resp = document.querySelector("h3");

// criar um evento para o envio do form
frm.addEventListener("submit", (e) => {
    const numero = frm.inNum1.value; // obtém o número digitado
    const dobro = numero * 2; // calcula o dobro
    resp.innerText = `O dobro do valor ${numero} é ${dobro}`; // exibe a resposta
    e.preventDefault(); // evita o envio do form
});