let display = document.querySelector("div#display");
let botoes = document.querySelectorAll("input.botao");

for (let i = 0; i < botoes.length; i++) {
    let botao = botoes[i];

    botao.addEventListener("click", () => {
        let valorDoBotao = botao.value;

        switch(valorDoBotao) {
            case "C":
                limparDisplay();
                break;
            case "<-":
                apagar();
                break;
            case "=":
                calcular();
                break;
            default:
                mostrarNoDisplay(valorDoBotao);
                break;
        }
    })
}

function mostrarNoDisplay(valorDoBotao) {
    display.textContent += valorDoBotao;
}

function limparDisplay() {
    display.textContent = "";
}

function apagar() {
    display.textContent = display.textContent.slice(0, -1);
}

function calcular() {
    let expressao = display.textContent;
    let numeros = null;
    let resultado = null;
    let operador = null;

    if (expressao.includes("+")) {
        operador = "+";
        numeros = expressao.split("+");
    } else if (expressao.includes("-")) {
        operador = "-";
        numeros = expressao.split("-");
    } else if (expressao.includes("x")) {
        operador = "*";
        numeros = expressao.split("x")
    } else if (expressao.includes("/")) {
        operador = "/";
        numeros = expressao.split("/")
    } else {
        display.textContent = "[ERRO]"
        return;
    }

    let numero1 = Number(numeros[0]);
    let numero2 = Number(numeros[1]);

    if (numero1 == "" || numero2 == "") {
        display.textContent = "[ERRO]"
    } else {
        switch (operador) {
            case "+":
                resultado = numero1 + numero2;
                break
            case "-":
                resultado = numero1 - numero2;
                break
            case "*":
                resultado = numero1 * numero2;
                break
            case "/":
                if (numero2 === 0) {
                    display.textContent = "[ERRO]"
                    return;
                }
                resultado = numero1 / numero2
                break
            default:
                display.textContent = "[ERRO]"
                return;
        }
    }
    
    let resultadoFormatado = parseFloat(resultado.toFixed(10));
    display.textContent = resultadoFormatado.toString().replace(".", ",")
}