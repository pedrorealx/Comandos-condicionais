  var nome = prompt("Digite seu nome");
  var idade = prompt("digite sua idade");

  if(nome == null){
document.write("<h2>valor indefinido</h2>")
  }
  else if(nome == ""){
    document.write("<h2>valor vazio</h2>")
}
  else {
     document.write("Olá meu nome é " + nome + " e tenho " + idade + " Anos!");
}
