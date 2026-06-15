/**
 * Arquivo de lógica de negócios do Portal Agro
 * Executa a inteligência de cálculo estatístico de insumos
 */

function calcularInsumos() {
    // Coleta dos elementos de entrada do DOM
    const areaInput = document.getElementById('area');
    const culturaSelect = document.getElementById('cultura');
    const resultadoBox = document.getElementById('resultado-calculo');

    const area = parseFloat(areaInput.value);

    // Validação de segurança de dados do formulário
    if (!area || area <= 0) {
        resultadoBox.style.display = 'block';
        resultadoBox.style.innerHTML = "<span style='color: red;'>Erro: Por favor, insira uma área válida maior que zero.</span>";
        return;
    }

    // Regra de negócio: Dosagem padrão por cultura (kg por hectare)
    let dosagemPorHectare = 0;
    switch (culturaSelect.value) {
        case 'soja':
            dosagemPorHectare = 350;
            break;
        case 'milho':
            dosagemPorHectare = 450;
            break;
        case 'algodao':
            dosagemPorHectare = 500;
            break;
        default:
            dosagemPorHectare = 0;
    }

    // Processamento de cálculo do volume total de insumos
    const totalQuilos = area * dosagemPorHectare;
    const totalToneladas = (totalQuilos / 1000).toFixed(2);
    
    // Estimativa simulada de custo de mercado (Preço médio da tonelada de NPK)
    const precoPorTonelada = 4100; 
    const investimentoEstimado = (totalToneladas * precoPorTonelada).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    // Renderização dos resultados estruturados na tela
    resultadoBox.style.display = 'block';
    resultadoBox.innerHTML = `
        <strong>Resultados Analíticos:</strong><br>
        • Cultura Selecionada: <span style="color: #990000; font-weight: bold;">${culturaSelect.value.toUpperCase()}</span><br>
        • Demanda Total de Insumos: <strong>${totalQuilos.toLocaleString('pt-BR')} kg</strong> (${totalToneladas} Toneladas)<br>
        • Investimento Médio Estimado em Adubação: <strong>${investimentoEstimado}</strong><br>
        <small style="color: #666; font-size: 12px; display:block; margin-top: 5px;">*Os valores financeiros baseiam-se em médias globais do mercado atual.</small>
    `;
}
