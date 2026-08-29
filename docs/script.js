
//============================================
// Projeto: Kit de Sobrevivência
// Aluno: Pedro Henrique Nunes, Lucas Schuch,
//Pedro André,Leandro, Roberto Barth Bortuluzzi,
//Henrique Santos
//============================================

// Intercepta o envio do formulário para executar a lógica
document.getElementById('formKit').addEventListener('submit', function(evento) {
    evento.preventDefault(); // Impede a página de recarregar
    processarRegrasKit();
});

function processarRegrasKit() {
    // ============================================
    // 1. Obtém os dados informados pelo usuário
    // ============================================
    const numeroPessoas = parseInt(document.getElementById('numeroPessoas').value);
    const possuiCriancas = document.getElementById('possuiCriancas').checked;
    const possuiIdosos = document.getElementById('possuiIdosos').checked;
    const possuiAnimais = document.getElementById('possuiAnimais').checked;

    // ============================================
    // 2. Valida as entradas
    // ============================================
    if (isNaN(numeroPessoas) || numeroPessoas <= 0) {
        alert("Por favor, insira um número válido de pessoas (maior que zero).");
        return;
    }

    // ============================================
    // 3. Aplica as regras do problema
    // ============================================
    let tamanhoRecomendado = "";

    // Regra de tamanho baseada na quantidade de pessoas
    if (numeroPessoas <= 2) {
        tamanhoRecomendado = "Kit Pequeno";
    } else if (numeroPessoas >= 3 && numeroPessoas <= 5) {
        tamanhoRecomendado = "Kit Médio";
    } else {
        tamanhoRecomendado = "Kit Grande";
    }

    // Regras de itens adicionais baseadas nas características
    let recomendacoesAdicionais = [];

    if (possuiCriancas) {
        recomendacoesAdicionais.push("Itens para crianças: fraldas, lenços umedecidos, leite em pó e distrativos (brinquedos pequenos).");
    }

    if (possuiIdosos) {
        recomendacoesAdicionais.push("Itens para idosos: medicamentos de uso contínuo, receita médica impressa e fraldas geriátricas.");
    }

    if (possuiAnimais) {
        recomendacoesAdicionais.push("Itens para animais: ração extra, água adicional, coleira e caixa de transporte.");
    }

    // ============================================
    // 4. Exibe o resultado na página
    // ============================================

    // Atualiza o tamanho do kit
    document.getElementById('tamanhoKit').textContent = `Tamanho recomendado: ${tamanhoRecomendado}`;

    // Atualiza a lista de recomendações adicionais
    const listaRecomendacoesUl = document.getElementById('listaRecomendacoes');
    const blocoRecomendacoes = document.getElementById('blocoRecomendacoes');

    listaRecomendacoesUl.innerHTML = ""; // Limpa resultados anteriores

    if (recomendacoesAdicionais.length > 0) {
        blocoRecomendacoes.style.display = "block";
        for (let i = 0; i < recomendacoesAdicionais.length; i++) {
            let li = document.createElement('li');
            li.textContent = recomendacoesAdicionais[i];
            listaRecomendacoesUl.appendChild(li);
        }
    } else {
        blocoRecomendacoes.style.display = "none";
    }

    // Torna a área de resultado visível
    document.getElementById('resultadoArea').classList.remove('resultado-oculto');
}