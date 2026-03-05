// script.js - ARQUIVO DE INTERATIVIDADE

// Quando a página carregar completamente
document.addEventListener('DOMContentLoaded', function() {
    console.log('Site carregado! 🌱 Pronto para interagir!');
    
    // Destacar link do menu ativo ao rolar
    window.addEventListener('scroll', function() {
        let sections = document.querySelectorAll('.slide');
        let navLinks = document.querySelectorAll('.menu-link');
        
        sections.forEach(function(section, index) {
            let top = section.offsetTop - 100;
            let bottom = top + section.offsetHeight;
            let scroll = window.scrollY;
            
            if (scroll >= top && scroll < bottom) {
                // Remove destaque de todos
                navLinks.forEach(function(link) {
                    link.style.fontWeight = 'normal';
                    link.style.borderBottom = 'none';
                });
                
                // Destaca o link atual
                navLinks[index].style.fontWeight = 'bold';
                navLinks[index].style.borderBottom = '3px solid white';
            }
        });
    });
});

// FUNÇÃO 1: Mostrar informação sobre reciclagem (Slide 3)
function mostrarInfoEconomia(event) {
    // Se o evento existe, impede que o clique no botão ative o card duas vezes
    if (event) {
        event.stopPropagation();
    }
    
    let info = document.getElementById('info-reciclagem');
    
    // Alterna a visibilidade
    if (info.classList.contains('info-visivel')) {
        info.classList.remove('info-visivel');
    } else {
        info.classList.add('info-visivel');
        
        // Efeito especial: muda cor do card
        let card = document.querySelector('.card-destaque');
        card.style.background = 'linear-gradient(135deg, #1A4B6D, #0B2F26)';
        
        setTimeout(function() {
            card.style.background = 'linear-gradient(135deg, #0B2F26, #1A4B6D)';
        }, 500);
    }
    
    console.log('Informação sobre reciclagem exibida!');
}

// FUNÇÃO 2: Destacar técnica de agricultura (Slide 4)
function destacarTecnica(elemento) {
    // Remove destaque de todas as técnicas
    let tecnicas = document.querySelectorAll('.tecnica-card');
    tecnicas.forEach(function(tecnica) {
        tecnica.classList.remove('destacado');
    });
    
    // Adiciona destaque à técnica clicada
    elemento.classList.add('destacado');
    
    // Muda a cor do número
    let numero = elemento.querySelector('.numero-tecnica');
    if (numero) {
        numero.style.color = 'rgba(255,255,255,0.3)';
    }
    
    console.log('Técnica destacada:', elemento.querySelector('h3').textContent);
}

// FUNÇÃO 3: Ativar solução (Slide 5)
function ativarSolucao(elemento) {
    // Verifica se já está ativo
    if (elemento.classList.contains('ativo')) {
        // Se está ativo, desativa
        elemento.classList.remove('ativo');
        let detalhe = elemento.querySelector('.solvedetail');
        detalhe.style.display = 'none';
    } else {
        // Se não está ativo, ativa
        elemento.classList.add('ativo');
        let detalhe = elemento.querySelector('.solvedetail');
        detalhe.style.display = 'block';
        
        // Efeito de fade in
        detalhe.style.animation = 'aparecer 0.5s';
    }
    
    console.log('Solução clicada!');
}

// FUNÇÃO 4: Mostrar agradecimento (Slide 6)
function mostrarAgradecimento() {
    let mensagem = document.getElementById('mensagem-agradecimento');
    
    // Mostra a mensagem
    mensagem.classList.add('mensagem-visivel');
    
    // Toca uma animação
    mensagem.style.animation = 'aparecer 0.5s';
    
    // Faz o botão dar um feedback
    let botao = event.target;
    botao.style.transform = 'scale(0.95)';
    
    setTimeout(function() {
        botao.style.transform = 'scale(1)';
    }, 200);
    
    console.log('Mensagem de agradecimento exibida!');
    
    // Depois de 4 segundos, a mensagem some
    setTimeout(function() {
        mensagem.classList.remove('mensagem-visivel');
    }, 4000);
}

// FUNÇÃO 5: Botão "Explorar Tópicos" (Slide 1) - rolagem suave
document.getElementById('botao-explorar').addEventListener('click', function() {
    // Rola suavemente até o slide 2
    document.getElementById('desafios').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
});

// FUNÇÃO 6: Efeito de digitação no título principal
function efeitoDigitacao() {
    let titulo = document.querySelector('.titulo-principal');
    let textoOriginal = titulo.textContent;
    let i = 0;
    
    titulo.textContent = '';
    
    function digitar() {
        if (i < textoOriginal.length) {
            titulo.textContent += textoOriginal.charAt(i);
            i++;
            setTimeout(digitar, 80);
        }
    }
    
    // Começa a digitar depois de 0.5 segundo
    setTimeout(digitar, 500);
}

// Ativa o efeito de digitação
efeitoDigitacao();

// FUNÇÃO 7: Animação de entrada dos elementos
function animarEntrada() {
    let elementos = document.querySelectorAll('.ponto, .card-pequeno, .tecnica-card, .solucao-item');
    
    elementos.forEach(function(elemento) {
        // Define opacidade inicial
        elemento.style.opacity = '0';
        elemento.style.transform = 'translateY(30px)';
        elemento.style.transition = 'all 0.6s';
        
        // Verifica se está visível
        function verificarVisibilidade() {
            let posicao = elemento.getBoundingClientRect().top;
            let alturaTela = window.innerHeight;
            
            if (posicao < alturaTela - 100) {
                elemento.style.opacity = '1';
                elemento.style.transform = 'translateY(0)';
            }
        }
        
        // Verifica ao rolar
        window.addEventListener('scroll', verificarVisibilidade);
        
        // Verifica agora
        setTimeout(verificarVisibilidade, 100);
    });
}

// Ativa animação de entrada
animarEntrada();

// FUNÇÃO 8: Contador regressivo (bônus)
function criarContador() {
    // Cria elemento do contador
    let contador = document.createElement('div');
    contador.className = 'contador-visitas';
    contador.innerHTML = '🌱 Visitante #' + Math.floor(Math.random() * 1000);
    contador.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: #0B2F26;
        color: white;
        padding: 10px 20px;
        border-radius: 30px;
        font-size: 0.9rem;
        z-index: 999;
        opacity: 0.8;
    `;
    
    document.body.appendChild(contador);
    
    // Muda o número a cada clique
    contador.addEventListener('click', function() {
        let num = Math.floor(Math.random() * 1000);
        this.innerHTML = '🌱 Visitante #' + num;
    });
}

// Ativa o contador depois de 2 segundos
setTimeout(criarContador, 2000);