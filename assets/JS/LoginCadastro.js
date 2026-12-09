// Alterna entre os painéis de login e cadastro.
const sign_in_btn = document.querySelector("#sign-in-btn");
const sign_up_btn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");

sign_up_btn.addEventListener("click", () => {
    container.classList.add("sign-up-mode");
});

sign_in_btn.addEventListener("click", () => {
    container.classList.remove("sign-up-mode");
});

// Demonstração: os formulários não enviam dados a nenhum servidor.
// Exibe apenas uma confirmação local (projeto fictício / TCC).
const MENSAGEM_DEMO = "Demonstração: nenhuma conta real foi criada e nenhum dado foi enviado.";

function mostrarMensagem(id, texto) {
    const el = document.getElementById(id);
    el.textContent = texto;
    el.hidden = false;
}

document.getElementById("form-login").addEventListener("submit", (event) => {
    event.preventDefault();
    mostrarMensagem("mensagem-login", "Login realizado com sucesso! " + MENSAGEM_DEMO);
});

document.getElementById("form-cadastro").addEventListener("submit", (event) => {
    event.preventDefault();
    mostrarMensagem("mensagem-cadastro", "Conta criada com sucesso! Bem-vindo(a) à Borda De Ouro. " + MENSAGEM_DEMO);
});
