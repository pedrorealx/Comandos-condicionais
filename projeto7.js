var numero = parseInt(prompt("Digite um número de 1 a 7: "));
var dia;

switch (numero) {
    case 1:
        dia = "Domingo";
        break;
    case 2:
        dia = "Segunda-feira";
        break;
    case 3:
        dia = "Terça-feira";
        break;
    case 4:
        dia = "Quarta-feira";
        break;
    case 5:
        dia = "Quinta-feira";
        break;
    case 6:
        dia = "Sexta-feira";
        break;
    case 7:
        dia = "Sábado";
        break;
    default:
        dia = "Número inválido! Digite um valor entre 1 e 7.";
}

document.write("O dia correspondente é: " + dia);
