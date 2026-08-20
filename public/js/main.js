// Função que busca dados do nosso servidor (Back-End)
async function atualizarDados() {
    try {
        const resposta = await fetch('http://localhost:3000/api/sensores');
        const dados = await resposta.json();

        // Atualiza os textos na tela
        document.getElementById('umidade').innerText = `${dados.umidade}%`;
        document.getElementById('temperatura').innerText = `${dados.temperatura}°C`;
        document.getElementById('consumo').innerText = `${dados.consumo} L`;

        // Muda a cor da umidade se estiver baixa
        const elUmidade = document.getElementById('umidade');
        elUmidade.style.color = dados.umidade < 50 ? '#ef4444' : '#10b981';

    } catch (erro) {
        console.error("Erro ao buscar dados do sensor:", erro);
    }
}

// Inicializa quando a página carrega
document.addEventListener('DOMContentLoaded', () => {
    atualizarDados();
    
    // Atualiza os dados a cada 3 segundos
    setInterval(atualizarDados, 3000);
});