  var nome = prompt("Digite seu nome");

  if(nome == null){
document.write("<h2>valor indefinido</h2>")
  }
  else if(nome == ""){
    document.write("<h2>valor vazio</h2>")
}
  else if (Number.isInteger(Number(nome))) {
    document.write("<h2>valor não pode ser inteiro</h2>")
}
  else {
     document.write("<h2>Nome:  </h2>" + nome);
}
