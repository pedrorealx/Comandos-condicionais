var temperatura = parseFloat(prompt("Digite a temperatura:"));
var escala = prompt("Digite a escala de origem (C para Celsius ou F para Fahrenheit):");

if (escala === "C" || escala === "c") {
    
    var resultado = (temperatura * 9/5) + 32;
    document.write(temperatura + "°C equivalem a " + resultado.toFixed(2) + "°F");
} else if (escala === "F" || escala === "f") {
   
    var resultado = (temperatura - 32) * 5/9;
    document.write(temperatura + "°F equivalem a " + resultado.toFixed(2) + "°C");
} else {
    document.write("Escala inválida! Digite apenas C ou F.");
}