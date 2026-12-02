function reservarNumero() {

    let nome = document.getElementById("nome").value.trim();
    let telefone = document.getElementById("telefone").value.trim();

    if (!nome || !telefone) {
        alert("Preencha seu nome e telefone!");
        return;
    }

    if (numeros[numeroAtual]) {
        alert("Número indisponível!");
        mostrarNumeros();
        fecharFormulario();
        return;
    }

    numeros[numeroAtual] = {
        nome: nome,
        telefone: telefone,
        situacao: "Pendente"
    };

    localStorage.setItem("numerosRifa", JSON.stringify(numeros));

    document.getElementById("pixNumero").textContent = numeroAtual;

    document.getElementById("formulario").classList.add("escondido");
    document.getElementById("pagamento").classList.remove("escondido");

    mostrarNumeros();
}

function copiarPix() {
    let codigo = document.getElementById("codigoPix");

    navigator.clipboard.writeText(codigo.value)
        .then(() => alert("Código demonstrativo copiado!"))
        .catch(() => alert("Não foi possível copiar."));
}

function fecharPagamento() {
    document.getElementById("pagamento").classList.add("escondido");
}
