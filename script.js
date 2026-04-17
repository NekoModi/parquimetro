//classe parquímetro

class Parquimetro {
  constructor() {
    this.matrizValores = [
      { valor: 3.0, minutos: 120 },
      { valor: 1.75, minutos: 60 },
      { valor: 1, minutos: 30 },
    ];
  }
  deposito(valor) {
    if (valor < 1) {
      alert("Valor insuficiente. O valor mínimo é R$1,00.");
      return;
    }

    let planoEscolhido = null;

    for (let i = 0; i < this.matrizValores.length; i++) {
      if (valor >= this.matrizValores[i].valor) {
        planoEscolhido = this.matrizValores[i];
        break;
      }
    }
    const minutos = planoEscolhido.minutos;
    const troco = valor - planoEscolhido.valor;
    return {
      minutos: minutos,
      troco: troco,
    };
  }
}

const parquimetro = new Parquimetro();
const botao = document.getElementById("adicionarTempo");

botao.addEventListener("click", () => {
  const valor = parseFloat(document.getElementById("valorDeposito").value);
  const saida = document.getElementById("resultado");

  const resultado = parquimetro.deposito(valor);

  if (resultado.erro) {
    saida.innerText = resultado.erro;
    return;
  } else {
    saida.innerText = `Tempo: ${resultado.minutos} minutos | Troco: R$ ${resultado.troco.toFixed(2)}`;
  }
});
