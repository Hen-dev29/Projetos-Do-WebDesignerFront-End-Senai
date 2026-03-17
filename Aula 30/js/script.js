//Função Liga e Desliga - Pisca Pisca

function noturno(){
    document.getElementById('modo').style.backgroundColor="black"
    document.getElementById('modo').style.color="white"
}
function normal(){
    document.getElementById('modo').style.backgroundColor="white"
    document.getElementById('modo').style.color="black"
}
var flag=0 //Variável que Guarda o Estado da Lampada
function controleLampada(){
    
    if(flag==0){
        flag=1
        document.getElementById('lamp').src="img/on.png"
    }
    else{
        flag=0
        document.getElementById('lamp').src="img/off.png"
    }
}