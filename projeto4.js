var numero1 = parseInt(prompt("Digite o primeiro número:"));
var numero2 = parseInt(prompt("Digite o segundo número:"));

if (numero1 > numero2){
    document.write("O maior numero é: " + numero1)
}

else if (numero1 < numero2){
    document.write("O maior numero é: " + numero2)
}

else{
     document.write("Os dois numeros são iguais a " + numero1)
}