var primeiroNumero = parseFloat(prompt("Digite o primeiro número: "));
var segundoNumero = parseFloat(prompt("Digite o segundo número: "));
var operacao = prompt("Digite a operação desejada (+, -, * ou /):");

var resultado;

switch (operacao) {
    case "+":
        resultado = primeiroNumero + segundoNumero;
        break;
    case "-":
        resultado = primeiroNumero - segundoNumero;
        break;
    case "*":
        resultado = primeiroNumero * segundoNumero;
        break;
    case "/":
        if (segundoNumero !== 0) {
            resultado = primeiroNumero / segundoNumero;
        } else {
            resultado = "Erro: divisão por zero!";
        }
        break;
    default:
        resultado = "Operação inválida! Use apenas +, -, * ou /.";
}

document.write("Resultado: " + resultado);
