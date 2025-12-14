// Banco de dados do Quiz
const perguntas = [
    {
        id: 1,
        texto: "Qual tag HTML cria um parágrafo?",
        opcoes: ["<p>", "<div>", "<span>", "<section>"],
        correta: 0
    },
    {
        id: 2,
        texto: "Qual propriedade CSS centraliza texto?",
        opcoes: ["text-align: center;", "margin: auto;", "display: flex;", "position: absolute;"],
        correta: 0
    },
    {
        id: 3,
        texto: "Como selecionar um ID no JavaScript?",
        opcoes: ["getElementById()", "querySelector()", "getElementsByClassName()", "Todas acima"],
        correta: 3
    },
    {
        id: 4,
        texto: "Qual é o seletor CSS para classe?",
        opcoes: [".minhaClasse", "#minhaClasse", "*minhaClasse", "minhaClasse"],
        correta: 0
    },
    {
        id: 5,
        texto: "Qual função mostra um alerta?",
        opcoes: ["alert()", "prompt()", "confirm()", "console.log()"],
        correta: 0
    },
    {
        id: 6,
        texto: "Qual unidade CSS é relativa?",
        opcoes: ["px", "em", "%", "Todas acima"],
        correta: 2
    },
    {
        id: 7,
        texto: "Como adicionar evento no JS?",
        opcoes: ["addEventListener()", "onclick()", "Ambas", "Nenhuma"],
        correta: 2
    },
    {
        id: 8,
        texto: "Qual tag é semântica?",
        opcoes: ["<header>", "<div>", "<span>", "<p>"],
        correta: 0
    },
    {
        id: 9,
        texto: "Qual método armazena dados?",
        opcoes: ["localStorage.setItem()", "sessionStorage.setItem()", "Ambas", "Nenhuma"],
        correta: 2
    },
    {
        id: 10,
        texto: "Qual flexbox centraliza?",
        opcoes: ["justify-content: center;", "align-items: center;", "Ambas", "Nenhuma"],
        correta: 2
    }
];

let perguntaAtual = 0;
let pontuacao = 0;
let tempoRestante = 30;
let timerInterval;
let respostas = [];

// Elementos DOM
const telas = {
    inicial: document.getElementById('telaInicial'),
    pergunta: document.getElementById('telaPergunta'),
    final: document.getElementById('telaFinal')
};

// Carregar melhor pontuação
document.getElementById('melhorPontuacao').textContent = localStorage.getItem('melhorQuiz') || 0;

// Iniciar Quiz
function iniciarQuiz() {
    perguntaAtual = 0;
    pontuacao = 0;
    respostas = [];
    telas.inicial.classList.remove('ativa');
    telas.pergunta.classList.add('ativa');
    mostrarPergunta();
    iniciarTimer();
}

// Mostrar pergunta atual
function mostrarPergunta() {
    const pergunta = perguntas[perguntaAtual];
    document.getElementById('textoPergunta').textContent = pergunta.texto;
    document.getElementById('perguntaAtual').textContent = perguntaAtual + 1;
    document.getElementById('totalPerguntas').textContent = perguntas.length;
    document.getElementById('pontuacao').textContent = pontuacao;
    
    const opcoesHTML = pergunta.opcoes.map((opcao, index) => `
        <div class="opcao" onclick="selecionarOpcao(${index})">${opcao}</div>
    `).join('');
    
    document.getElementById('opcoes').innerHTML = opcoesHTML;
    document.getElementById('btnProxima').disabled = true;
    atualizarProgresso();
}

// Selecionar opção
function selecionarOpcao(indice) {
    const opcoes = document.querySelectorAll('.opcao');
    opcoes.forEach(op => op.classList.remove('selecionada'));
    opcoes[indice].classList.add('selecionada');
    document.getElementById('btnProxima').disabled = false;
    
    // Salvar resposta
    respostas[perguntaAtual] = indice;
}

// Próxima pergunta
function proximaPergunta() {
    const indiceCorreta = perguntas[perguntaAtual].correta;
    if (respostas[perguntaAtual] === indiceCorreta) {
        pontuacao += 10;
    }
    
    perguntaAtual++;
    
    if (perguntaAtual < perguntas.length) {
        mostrarPergunta();
        resetTimer();
    } else {
        finalizarQuiz();
    }
}

// Finalizar Quiz
function finalizarQuiz() {
    clearInterval(timerInterval);
    document.getElementById('tituloFinal').textContent = `Quiz Concluído!`;
    document.getElementById('pontuacaoFinal').textContent = `Você fez ${pontuacao} pontos!`;
    
    // Salvar melhor pontuação
    let melhor = localStorage.getItem('melhorQuiz') || 0;
    if (pontuacao > melhor) {
        localStorage.setItem('melhorQuiz', pontuacao);
    }
    
    telas.pergunta.classList.remove('ativa');
    telas.final.classList.add('ativa');
}

// Timer
function iniciarTimer() {
    timerInterval = setInterval(() => {
        tempoRestante--;
        document.getElementById('timer').textContent = `⏱️ ${tempoRestante}s`;
        
        if (tempoRestante <= 0) {
            proximaPergunta();
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    tempoRestante = 30;
    document.getElementById('timer').textContent = `⏱️ 30s`;
    iniciarTimer();
}

// Progresso
function atualizarProgresso() {
    const progresso = ((perguntaAtual + 1) / perguntas.length) * 100;
    document.getElementById('barraProgresso').style.width = progresso + '%';
}

// Reiniciar
function reiniciarQuiz() {
    telas.final.classList.remove('ativa');
    telas.inicial.classList.add('ativa');
}

// Ranking (simples)
function mostrarRanking() {
    alert(`🏆 Ranking:\nMelhor pontuação: ${localStorage.getItem('melhorQuiz') || 0} pts\nSua pontuação: ${pontuacao} pts`);
}