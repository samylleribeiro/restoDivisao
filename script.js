// VERIFICA SE TEM ITEM SALVO
// Executa assim que a página carrega para recuperar o histórico se tiver algo salvo
let restoDivisaoSalvo = localStorage.getItem("ultimoResto");
if (restoDivisaoSalvo) {
    document.getElementById("resultado").innerHTML = restoDivisaoSalvo;
    // Garante que a caixinha branca aparece se houver histórico salvo
    document.querySelector('.container-resultado').style.display = 'block';
    document.getElementById('btn-limpar').style.display = 'inline-block';
}
let modoSalvo = localStorage.getItem("modoEscuro");
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️"; // Deixa o botão como Sol
}
// função para calcular resto de divisão
function resto() {
// pegar os dados que o usuario digitou
    let numero1 = document.getElementById("numero1").value.trim();
    let numero2 = document.getElementById("numero2").value.trim();
    let resultado = document.getElementById("resultado"); 
    
    //  Conferir se os campos estão vazios ou não são números
    if (numero1 === "" || isNaN(numero1) || numero2 === "" || isNaN(numero2)) {
        resultado.innerHTML = "Por favor, insira os números para calcular o resto da divisão ❌."; 

        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        
        // a caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
        document.getElementById('btn-limpar').style.display = 'inline-block';
        document.getElementById('numero1').focus(); 
        return; // Para o código aqui se houver erro
    }

    // Proteção contra Resto de Divisão por Zero!
    if (Number(numero2) === 0) {
        resultado.innerHTML = "Não é possível calcular o resto se o divisor for zero ❌.";
        
        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a";
            resultado.style.color = "#ff8a80";
        } else {
            document.body.style.backgroundColor = "#ffebee";
            resultado.style.color = "#c62828";
        }
        
        document.querySelector('.container-resultado').style.display = 'block';
        document.getElementById('btn-limpar').style.display = 'inline-block';
        document.getElementById('numero2').focus(); 
        return;
    }

    // Limpa qualquer estilo de erro antigo:
    document.body.style.backgroundColor = ""; 
    resultado.style.color = ""; 

    //  calcular o resto da divisão num1 % num2
    let restoDivisao = Number(numero1) % Number(numero2);

    // exibir o resultado na tela
    resultado.innerHTML =`<strong>${numero1}</strong> % <strong>${numero2}</strong> = <strong>${restoDivisao}</strong>`;
    //  Salva o texto exato do resultado na memória do navegador
    localStorage.setItem("ultimoResto", resultado.innerHTML);

    // Caixinha branca aparece para mostrar o resultado de sucesso
    document.querySelector('.container-resultado').style.display = 'block';
    // Mostra o botão de limpar
    document.getElementById('btn-limpar').style.display = 'inline-block';
}
// função de limpar campos
function limpar() {
   let resultado = document.getElementById("resultado");
   document.getElementById("numero1").value = "";
   document.getElementById("numero2").value = "";
   resultado.innerHTML = "";
   document.body.style.backgroundColor = "";
   resultado.style.color = "";
   // Apaga o registro do navegador para não voltar ao atualizar a página
   localStorage.removeItem("ultimoResto");
   document.getElementById('numero1').focus();
   document.querySelector('.container-resultado').style.display = 'none';    // esconde caixinha branca
    document.getElementById('btn-limpar').style.display = 'none';
}
// função de modo noturno
function toggleDarkMode() {
    // Adiciona a transição apenas quando o botão é clicado!
    document.body.classList.add("com-transicao");
    // 1. liga e desliga o botão noturno
    document.body.classList.toggle("dark-mode");
    
    // 2. Pega o botão e o resultado lá no HTML
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");
    let numero1 = document.getElementById("numero1").value.trim();
    let numero2 = document.getElementById("numero2").value.trim();

    // 3. Verifica se o body ESTÁ com o modo noturno ativado
    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; // o botão vira Sol
        localStorage.setItem("modoEscuro", "ativado"); // Salva que está ativado
        
        //  verificação de divisão por zero aqui também
        if (numero1 === "" || isNaN(numero1) || numero2 === "" || isNaN(numero2) || Number(numero2) === 0) {
            if (resultado.innerHTML !== "") { // Só muda se já tiver mensagem na tela
                document.body.style.backgroundColor = ""; // Limpa o antigo primeiro
                document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
                resultado.style.color = "#ff8a80"; // Vermelho pastel
            }
        }
    } else {
        botao.innerText = "🌙"; // o botão vira Lua
        localStorage.setItem("modoEscuro", "desativado"); // Salva que foi desativado
        
        // verificação de divisão por zero aqui também
        if (numero1 === "" || isNaN(numero1) || numero2 === "" || isNaN(numero2) || Number(numero2) === 0) {
            if (resultado.innerHTML !== "") {
                document.body.style.backgroundColor = ""; //  Limpa o antigo primeiro
                document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
                resultado.style.color = "#c62828"; // Vermelho escuro
            }
        }
    }
}