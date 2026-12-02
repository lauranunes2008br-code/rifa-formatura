let numeros = JSON.parse(localStorage.getItem("numerosRifa")) || {};

let numeroAtual = null;

const grade = document.getElementById("grade");

function mostrarNumeros() {
    grade.innerHTML = "";

    let quantidadeDisponivel = 0;

    for (let i = 1; i <= 400; i++) {

        let numero = String(i).padStart(3, "0");

        let botao = document.createElement("button");

        botao.textContent = numero;
        botao.className = "numero";

        if (numeros[numero]) {
            botao.classList.add("reservado");
            botao.disabled = true;
        } else {
            quantidadeDisponivel++;

            botao.onclick = function() {
                selecionarNumero(numero);
            };
        }

        grade.appendChild(botao);
    }

    document.getElementById("disponiveis").textContent =
        quantidadeDisponivel;
}

function selecionarNumero(numero) {

    if (numeros[numero]) {
        alert("Esse número já está reservado!");
        return;
    }

    numeroAtual = numero;

    document.getElementById("numeroEscolhido").textContent = numero;

    document.getElementById("formulario").classList.remove("escondido");
}

function reservarNumero() {

    let nome = document.getElementById("nome").value.trim();
    let telefone = document.getElementById("telefone").value.trim();

    if (!nome || !telefone) {
        alert("Preencha seu nome e telefone!");
        return;
    }

    if (numeros[numeroAtual]) {
        alert("Esse número já foi reservado!");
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

    alert("Reserva demonstrativa realizada!");

    fecharFormulario();
    mostrarNumeros();
}

function fecharFormulario() {
    document.getElementById("formulario").classList.add("escondido");

    document.getElementById("nome").value = "";
    document.getElementById("telefone").value = "";

    numeroAtual = null;
}

mostrarNumeros();
