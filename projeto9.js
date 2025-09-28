var nivelAcesso = prompt("Digite seu nível de acesso (admin, usuario ou convidado):");

if (nivelAcesso === "admin"){
document.write("Olá administrador, você tem acesso total ao Sistema!")
}
else if(nivelAcesso === "usuario"){
document.write("Olá Usuario, você tem o acesso limitado!")
}
else if(nivelAcesso === "convidado"){
document.write("Olá Convidado, você tem o acesso Restrito!")
}

 else {
    document.write("Nível negado!");
}