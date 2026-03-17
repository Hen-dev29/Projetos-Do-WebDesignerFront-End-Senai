//função que recebe o valores do melhor combustivel
var gas=0.0;
var alc=0.0;
var comb=0.0;
function melhorComb(a,g){
   //atribuir valores das entradas
   alc=parseFloat(a);
   gas=parseFloat(g);
   //método de processamento
   comb=alc/gas;
   //saida dos resultados 
  
   if((alc/gas)>0.70){
    texto='Gasolina'
   }
   else if(pagamento-vencimento){
      total=boleto-(boleto*0.80)
   }
   else{
    texto='ALCOOL'
   }
   document.getElementById('combustivel').value=texto;
}


//função para calcular o boleto do banco
function calcBoleto(b,v,p){
   var boleto=parseFloat(b);
   var vencimento=v;
   var pagamento=p;
   
   var total=boleto;
   if (pagamento>vencimento){
      total=boleto+(boleto*0.125)
   }
   else{
      total=boleto;
   }
   document.getElementById('valorBoleto').value=total;
}
//Função para Descobrir a Data com Condicional Composta

var dia=0;
var resultado;
function verDia(d){
    dia=parseInt(d);

    if(d==1){                                                                               
        text="Domingo"
    }

    else if(d==2){
        text="Segunda-Feira"
    }

    else if(d==3){
        text="Terça-Feira"
    }

    else if(d==4){
        text="Quarta-Feira"
    }

    else if(d==5){
        text="Quinta-Feira"
    }

    else if(d==6){
        text="Sexta-Feira"
    }

    else if(d==7){
        text="Sábado"
    }
    else{
        text="Inválido"
    }


    document.getElementById('diasemana').value=text;


    /*Outra Forma de Fazer

    if(d==1){
        resultado="Domingo"
    }

    else if(dia==2){
        resultado="Segunda-Feira"
    }

    else{
        resultado="INVÁLIDO"    
    }

    document.getElementById('diasemana').value=resultado;*/
}

//Função Dia da Semana com Switch Case
var dia2=0;
var valor;
function verDia2(d){
    dia2=parseInt(d);

    switch(dia2){
        case 1:
            valor="Domingo"
        break;
        case 2:
            valor="Segunda-Feira"
        break
        case 3:
            valor="Terça-Feira"
        break
        case 4:
            valor="Quarta-Feira"
        break
        case 5:
            valor="Quinta-Feira"
        break
        case 6:
            valor="Sexta-Feira"
        break
        case 7:
            valor="Sábado"
        break
        default:
            valor="Inválido"
        break
    }
    document.getElementById('diasemana2').value=valor;
}

//Sistema de Login Usando Função SE - IF
var user=""
var senha=""

function logar(u,s){
    user=u;
    senha=s;

    /*if(user=="senai"){
        if(senha=="senai123"){
            window.alert("Entrada Autorizada!!!");
            window.location.href="index.html"
        }
        else{
            window.alert("Entrada Negada! Senha ou Usuário Incorretos!!!")
        }
    }
    else{
        window.alert("Entrada Negada! Senha ou Usuário Incorretos!!!")
    }
        */

    if(user=="senai" && senha=="senai123"){
        window.alert("Bem-Vindo!!! Entrada Autorizada!")
        window.location.href="index.html"
       
    }
    else if(user=="senai" && senha!="senha123") {
            windows.alert("Entrada Negada!Senha incorreta!!!")
    }
    else if(user!=="senai" && senha!="senha123") {
        windows.alert("Entrada Negada!Senha incorreta!!!")
}
    else{
        window.alert("Entrada Negada! Senha ou Usuário Incorretos!")
    }
}



//função triagem de vaga de emprego
function triagem(n,i,f,e){
    var nome=n;
    var idade=parseInt(i);
    var formacao=f;
    var ingles=e;

    if(idade>=18 && (formacao=="superior completo" || ingles=="fluente") ){
        document.getElementById('resposta').value=nome + " - Próxima Fase";
    }
    else{
        document.getElementById('resposta').value=nome + " - Dispensado"; 
    }
}
function calcularIMC() {
    const peso = parseFloat(document.getElementById('peso').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const imc = peso / (altura * altura);
    

    document.getElementById('imc').value = imc.toFixed(2);
    

    var situacao = '';
    if (imc < 18.5) {
        situacao = 'Abaixo do peso';
    } else if (imc < 25) {
        situacao = 'Peso normal';
    } else if (imc < 30) {
        situacao = 'Sobrepeso';
    } else if (imc < 35) {
        situacao = 'Obesidade Grau I';
    } else if (imc < 40) {
        situacao = 'Obesidade Grau II';
    } else {
        situacao = 'Obesidade Grau III';
    }
    
    document.getElementById('situacao').value = situacao;
}
function calSalario() {

    var salario = parseFloat(document.getElementsByName("salB")[0].value) || 0;
    var dependentes = parseInt(document.getElementsByName("dep")[0].value) || 0;
    

    var vt = salario * 0.06;
    document.getElementById("vt").value = vt.toFixed(2);

    var va = salario * 0.038;
    document.getElementById("va").value = va.toFixed(2);
    
   
    var saude = 187.90 * (1 + dependentes);
    document.getElementById("saude").value = saude.toFixed(2);
    

    var inss = 0;
    if (salario <= 1518.00) {
        inss = salario * 0.075;
    } else if (salario <= 2793.88) {
        inss = (salario * 0.09) ;
    } else if (salario <= 4190.83) {
        inss = (salario * 0.12) ;
    } else if (salario <= 8157.41) {
        inss = (salario * 0.14);
    } else {
        inss = (8157.41 * 0.14) ;
    }
    document.getElementById("inss").value = inss.toFixed(2);
    
    var baseIRRF = salario - inss - (dependentes * 189.59); 
    var irrf = 0;
    if (baseIRRF <= 2259.20) {
        irrf = 0;
    } else if (baseIRRF <= 2826.65) {
        irrf = (baseIRRF * 0.075) ;
    } else if (baseIRRF <= 3751.05) {
        irrf = (baseIRRF * 0.15) ;
    } else if (baseIRRF <= 4664.68) {
        irrf = (baseIRRF * 0.225) ;
    } else {
        irrf = (baseIRRF * 0.275) ;
    }
    document.getElementById("irrf").value = irrf.toFixed(2);
    
    var totalDesc = vt + va + saude + inss + irrf;
    document.getElementById("totalDesc").value = totalDesc.toFixed(2);
    
    var salLiq = salario - totalDesc;
    document.getElementById("salLiq").value = salLiq.toFixed(2);
}