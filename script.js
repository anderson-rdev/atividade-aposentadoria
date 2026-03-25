function verificarAposentadoria() {

  const idadeInput        = document.getElementById("idade");
  const contribuicaoInput = document.getElementById("contribuicao");
  const resultado         = document.getElementById("resultado");

  const idade        = Number(idadeInput.value);
  const contribuicao = Number(contribuicaoInput.value);

  if (idadeInput.value === "" || contribuicaoInput.value === "") {
    mostrarResultado(
      "erro",
      "⚠️",
      "Campos obrigatórios",
      "Por favor, preencha sua idade e o tempo de contribuição antes de verificar."
    );
    return;
  }

  if (idade < 0 || contribuicao < 0) {
    mostrarResultado(
      "erro",
      "⚠️",
      "Valores inválidos",
      "Idade e tempo de contribuição não podem ser negativos."
    );
    return;
  }

  if (idade >= 65 || contribuicao >= 30) {

    let detalhe = "";

    if (idade >= 65 && contribuicao >= 30) {
      detalhe = `Você tem ${idade} anos e ${contribuicao} anos de contribuição — ambos os critérios atendidos!`;
    } else if (idade >= 65) {
      detalhe = `Você tem ${idade} anos, atingindo o critério de idade (≥ 65 anos).`;
    } else {
      detalhe = `Você tem ${contribuicao} anos de contribuição, atingindo o critério mínimo (≥ 30 anos).`;
    }

    mostrarResultado(
      "sucesso",
      "🎉",
      "Você pode se aposentar.",
      detalhe
    );

  } else {

    const faltaIdade        = 65 - idade;
    const faltaContribuicao = 30 - contribuicao;

    const detalhe =
      `Faltam ${faltaIdade} ano(s) para a idade mínima (65 anos) ` +
      `ou ${faltaContribuicao} ano(s) de contribuição para atingir 30 anos.`;

    mostrarResultado(
      "falha",
      "⏳",
      "Você ainda não pode se aposentar.",
      detalhe
    );
  }
}

function mostrarResultado(tipo, icone, titulo, detalhe) {
  const resultado = document.getElementById("resultado");

  resultado.innerHTML = `
    <div class="resultado-inner ${tipo}">
      <span class="res-icon">${icone}</span>
      <div class="res-text">
        <strong>${titulo}</strong>
        <p>${detalhe}</p>
      </div>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", function () {
  const inputs = document.querySelectorAll("input");

  inputs.forEach(function (input) {
    input.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        verificarAposentadoria();
      }
    });
  });
});