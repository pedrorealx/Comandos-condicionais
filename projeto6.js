var nota = parseFloat(prompt("Digite uma nota de 0 a 10:"));

if (nota >= 7) {
    document.write("Você foi aprovado com " + nota);
} else if (nota >= 6) {
    document.write("Você está de recuperação com " + nota);
} else {
    document.write("Você foi reprovado com " + nota);
}
