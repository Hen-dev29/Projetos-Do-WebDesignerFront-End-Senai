//criando funçao no js//
function calcularArea(x){
    window.alert("o valor da area ao quadrado:"+Math.pow(x,2))
}
//funcao de soma de calculadora
var valor1=0 
var valor2=0 
function somar(x,y){
    valor1=parseInt (x)
    valor2=parseInt (y)
    var res=valor1+valor2
    window,alert("o valor da soma do valores é:"+res)
}

function substrair(x,y){
    valor1=parseInt (x)
    valor2=parseInt (y)
    var res=valor1-valor2
    window,alert("o valor da soma do valores é:"+res)
}
function mutiplicar(x,y){
    valor1=parseInt (x)
    valor2=parseInt (y)
    var res=valor1*valor2
    window,alert("o valor da soma do valores é:"+res)
}
function divisao(x,y){
    valor1=parseInt (x)
    valor2=parseInt (y)
    if(valor2==0){
        window.alert('nao e possivel dividirpor zero')
    }
    else{

        var res=valor1/valor2
        window,alert("o valor da soma do valores é:"+res)
       
    }


}

function calcularmedia(b1,b2,b3,b4){
    var n1=parseFloat(b1);
    var n2=parseFloat(b2);
    var n3=parseFloat(b3);
    var n4=parseFloat(b4);
    var mf=(n1+n2+n3+n4)/4;
    //window.alert("MÉDIA FINAL é"+mf)
    document.getElementById('media').value=mf
    if(mf>=7){
        document.getElementById('resultado').value='Aprovado'
    
    }
    else{
        document.getElementById('resultado').value='Reprovado'
    
    }
    
}
function calcularPer(larga,altu){
    var largura=parseFloat(larga)
    var altura=parseFloat(altu)

    var perimetro=(largura*2)+(altura*2)
    document.getElementById('perimetro').value=perimetro

}


function calcularCaixa(profu,altu,larga){
    var largura=parseFloat(larga)
    var profundidade=parseFloat(profu)
    var altura=parseFloat(altu)

    var volume= largura*profundidade*altura
    document.getElementById('volume').value=volume
}

function calcularVolume(rai,altu){
    var raio=parseFloat(rai)
    var altura=parseFloat(altu)

    var cilindro= altura * Math.PI * (Math.pow(rai,2))
    document.getElementById('cilindro').value=cilindro
}
