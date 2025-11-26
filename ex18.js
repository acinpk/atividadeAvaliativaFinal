function verificarSenha(senha) {
  if(senha.length < 6) return console.log("Senha fraca");
  return console.log("Senha ok")
}

verificarSenha("abc123")
verificarSenha("123")