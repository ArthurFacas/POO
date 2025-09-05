
//O java deve conhecer a tabela de tempo e preço
function escolhertempo(){
const tempo =
{
  10.00:"30 minutos",
  20.00:"60 minutos",
  30.00:"1 hora e 30 minutos",
  40.00:"2 horas",
};

//Receber um valor inserido pelo usuário
const escolha= parseFloat(document.getElementById("escolha").value);

//Ver se o valor que o usuário digitou é valido

if(escolha < 10)
{
  //mostrar a mensagem de valor insuficiente
document.getElementById("resultado").textContent="Valor insuficiente"; 

//limpar 0 h2 troco
document.getElementById("troco").textContent="";
} else 
{
  //pegando o valor que está na constante tempo e
  //comparando com escolha
  let tempoestacionamento = tempo[escolha];

  //digite para o usuário o tempo

  document.getElementById("resultado").textContent= "Seu tempo é : " + tempoestacionamento;
  
  // criar variável para o troco

  let valorpago = escolha;
  const valordotempo = tempo[escolha];

   if( escolha >=40){
    let custo = 40;
    let tempoestacionamento= tempo[custo];
    let troco = escolha-custo;

    document.getElementById("resultado").textContent= "Seu tempo é: "+ tempoestacionamento;  
    document.getElementById("troco").textContent= "Seu troco é: "+ troco;

  }else if( escolha >=30){
    let custo = 30;
    let tempoestacionamento= tempo[custo];
    let troco = escolha-custo;
    document.getElementById("resultado").textContent= "Seu tempo é: "+ tempoestacionamento;  
    document.getElementById("troco").textContent= "Seu troco é: "+ troco;

    
  }else if( escolha >=20){
    let custo = 20;
    let tempoestacionamento= tempo[custo];
    let troco = escolha-custo;

     document.getElementById("resultado").textContent= "Seu tempo é: "+ tempoestacionamento;  
     document.getElementById("troco").textContent= "Seu troco é: "+ troco;

    
  }else if( escolha >=10){
    let custo = 10;
    let tempoestacionamento= tempo[custo];
    let troco = escolha-custo;
    
     document.getElementById("resultado").textContent= "Seu tempo é: "+ tempoestacionamento;  
     document.getElementById("troco").textContent= "Seu troco é: "+ troco;

    
  }

}

}


 
//Definir tempos baseados no valor inserido:
//Calcular e exibir o tempo correspondente e o troco
//Exibir uma mensagem de "Valor insuficiente" caso o valor seja menor que R$10,00