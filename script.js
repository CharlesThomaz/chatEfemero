// Pegando elementos do nome
const nameInput = document.querySelector("#name");
const h1 = document.querySelector("h1");
const formName = document.querySelector("#form-name");

// Pegando elementos da mensagem
const messageInput = document.querySelector("#message");
const formMessage = document.querySelector("#form-message");
const ul = document.querySelector("ul");

// Atualiza o nome no <h1> quando o formulário de nome for enviado
formName.addEventListener("submit", (event) => {
    event.preventDefault();

    const nomeDigitado = nameInput.value.trim();

    if (nomeDigitado !== "") {
        h1.textContent = nomeDigitado;
        nameInput.value = "";
    } else {
        alert("Digite um nome válido.");
    }
});

// Envia a mensagem e adiciona na <ul>
formMessage.addEventListener("submit", (event) => {
    event.preventDefault();

    const mensagem = messageInput.value.trim();

    if (mensagem !== "") {
        // Cria novo <li> com o nome + mensagem
        const li = document.createElement("li");
        const remetente = h1.textContent || "Anônimo";
        li.innerHTML = `<span><strong>${remetente}:</strong> ${mensagem}</span>`;
        ul.appendChild(li);

        messageInput.value = ""; // Limpa o campo
    } else {
        alert("Digite uma mensagem antes de enviar.");
    }
});
