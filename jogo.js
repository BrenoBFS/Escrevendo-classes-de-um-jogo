class heroi {
    constructor(nome,tipo, idade) {
        this.nome = nome;
        this.tipo = tipo;
        this.idade = idade;
    }
    atacar() {
   let ataque
   if (this.tipo === "Guerreiro") {
       ataque = "espada"
   } else if (this.tipo === "Mago") {
       ataque = "magia"
   }
   else if (this.tipo === "Monge") {
       ataque = "artes marciais"
   }
   else if (this.tipo === "Ninja") {
       ataque = "shuriken"
   }
   console.log(`${this.tipo} atacou usando ${ataque}!`)
}

}
    let heroi = new heroi("Ikki", "Guerreiro", 19)
    heroi.atacar()