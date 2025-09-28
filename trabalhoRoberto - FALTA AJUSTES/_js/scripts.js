//Função para Gerar o JSON
function gerarJson() {
    //Variaveis que armazenam os valores dos Inputs
    var nome = document.getElementById("nome").value;
    var email = document.getElementById("email").value;
    var telefone = document.getElementById("telefone").value;
    var idade = document.getElementById("idade").value;
    var turma = document.getElementById("turma").value;
    var esporteFav = document.getElementById("esporteFav").value;
    var receberNovi = document.querySelector("input[name='receberNovi']:checked").value;

    //Json vazio...
    var infos = {
        nome: "",
        email: "",
        telefone: "",
        idade: "",
        turma: "",
        esporte_favorito: "",
        receber_novidades: "",
    };

    //Inserindo os dados armazenados das variaveis com valores dos Inputs no Json vazio 
    infos.nome = nome;
    infos.email = email;
    infos.telefone = telefone;
    infos.idade = idade;
    infos.turma = turma;
    infos.esporte_favorito = esporteFav;
    infos.receber_novidades = receberNovi;

    //Convertendo para JSON
    var json = JSON.stringify(infos, null, "");
    alert(json);
}

function validar() {
    //Regex
    const regexTel = /^\(\d{2}\)\s?\d{5}-\d{4}$/;
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const regexNome = /^[a-zA-Z\s]+$/;

    var telefone = document.getElementById("telefone").value;
    var email = document.getElementById("email").value;
    var nome = document.getElementById("nome").value;

    //Váriaveis para usarmos futuros textos caso o user coloque um padrão diferente doque o sistema espera receber
    var erroTel = document.getElementById("erroTel");
    var erroEma = document.getElementById("erroEma");
    var erroNom = document.getElementById("erroNom");

    var resultado = document.querySelector(".resultado");

    if (!regexNome.test(nome)) {
        erroNom.innerHTML = "<p>Não insira números</p>";
        return false;
    } else {
        erroNom.innerHTML = "";
    }
    if (!regexEmail.test(email)) {
        erroEma.innerHTML = "<p>Por-favor digite de acordo com o exemplo: email@email.com</p>";
        return false;
    } else {
        erroEma.innerHTML = "";
    }
    if (!regexTel.test(telefone)) {
        erroTel.innerHTML = "<p>Por-favor digite de acordo com o exemplo: (12) 34567-8901 </p>";
        return false;
    } else {
        erroTel.innerHTML = "";
    }
    
    document.querySelector(".caixa-resultado").style.display = "flex";
    
    document.getElementById("btnFecha").addEventListener("click", () => {
        document.querySelector(".caixa-resultado").style.display = "none";
        //Demorei muito pra ajeitar isso aqui, eu tive dois problemas: 1. o form tava só enviando sem aparecer a div; 2. quando aparecia não enviava
        //Daí pensei em deixar return false ali fora e só dar submit no caixa-form (é a tag form) com o parametro true quando o cara fechar a div (no caso clicar no botão)
        document.querySelector(".caixa-form").submit(true);
        window.location.href = "index.html";
    });

    return false;

}
function mudarFoto(){
    var foto1 = document.getElementById("imagem-galeria1");
    var foto2 = document.getElementById("imagem-galeria2");
    var foto3 = document.getElementById("imagem-galeria3");

    foto1.src = ""

}
//Arthur
const addEvento = document.getElementById("addEvento");
const limparEvento = document.getElementById("limparEvento");

addEvento.addEventListener('click', () => {
    const titulo = document.getElementById('titulo').value;//id do titulo
    const descricao = document.getElementById('descricao').value;//id da descricao do evento
    const datahora = document.getElementById('datahora').value;//id da data e hora
    const local = document.getElementById('local').value;//id do local do evento
    const addEvento = document.getElementById('addEvento');//id do botão
    const saida = document.getElementById('saida');//id do lugar que vai sair
    var saidaHist = document.getElementById('saida').innerHTML;


    saida.innerHTML = saidaHist + `<li><strong>Titulo do Evento: </strong>${titulo}<br>` + 
    `<strong>Descrição do Evento: </strong>${descricao}<br>` + 
    `<strong>Horario do Evento: </strong>${datahora}<br>` + 
    `<strong>Local do Evento:</strong> ${local}<br></li>`;
    
});

limparEvento.addEventListener('click', () => {
    const titulo = document.getElementById('titulo').value;//id do titulo
    const descricao = document.getElementById('descricao').value;//id da descricao do evento
    const datahora = document.getElementById('datahora').value;//id da data e hora
    const local = document.getElementById('local').value;//id do local do evento
    const addEvento = document.getElementById('addEvento');//id do botão
    const saida = document.getElementById('saida');//id do lugar que vai sair
    var saidaHist = document.getElementById('saida').innerHTML;
    saida.innerHTML = "";
    
});