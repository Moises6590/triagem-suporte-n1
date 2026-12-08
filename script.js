// Bloco 1: Pegar os elementos da tela
const inputSolicitante = document.getElementById("solicitante");
const inputAtivo = document.getElementById("ativo");
const selectCategoria = document.getElementById("categoria");
const textareaObservacoes = document.getElementById("observacoes");
const selectDesfecho = document.getElementById("desfecho");

const checkboxesTeste = document.querySelectorAll(".teste-check");
const btnGerar = document.getElementById("btn-gerar");
const textareaResultado = document.getElementById("resultado");
const btnCopiar = document.getElementById("btn-copiar");

// Bloco 2: Montar o texto do chamado dentro de uma função
function gerarResumo() {
  const solicitante = inputSolicitante.value.trim() || "Não informado";
  const ativo = inputAtivo.value.trim() || "Não informado";
  const categoria = selectCategoria.value;
  const observacoes = textareaObservacoes.value.trim() || "Sem observações adicionais.";
  const desfecho = selectDesfecho.value;

  const testesMarcados = [];
  checkboxesTeste.forEach((checkbox) => {
    if (checkbox.checked) {
      testesMarcados.push(`- [x] ${checkbox.value}`);
    }
  });

  const checklistTexto =
    testesMarcados.length > 0
      ? testesMarcados.join("\n")
      : "- Nenhum item de checklist marcado.";

  const resumoFinal = [
    "=== TRIAGEM SUPORTE N1 ===",
    `Usuário/Setor: ${solicitante}`,
    `Ativo/Hostname: ${ativo}`,
    `Categoria: ${categoria}`,
    `Desfecho: ${desfecho}`,
    "",
    "Testes executados:",
    checklistTexto,
    "",
    "Detalhes / Sintoma:",
    observacoes
  ].join("\n");

  textareaResultado.value = resumoFinal;
}

// Bloco 3: Ouvir os cliques nos botões
btnGerar.addEventListener("click", gerarResumo);

btnCopiar.addEventListener("click", () => {
  if (!textareaResultado.value.trim()) return;

  navigator.clipboard.writeText(textareaResultado.value);
  btnCopiar.textContent = "Copiado!";

  setTimeout(() => {
    btnCopiar.textContent = "Copiar Texto";
  }, 1500);
});