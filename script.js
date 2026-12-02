function mudarCor(botao, cor) {
    const grupo = botao.parentElement;

    grupo.querySelectorAll(".cor-produto").forEach(function(item) {
        item.classList.remove("selecionada");
    });

    botao.classList.add("selecionada");

    const nome = grupo.nextElementSibling;

    if (nome && nome.classList.contains("nome-cor")) {
        nome.textContent = "Cor selecionada: " + cor;
    }
}