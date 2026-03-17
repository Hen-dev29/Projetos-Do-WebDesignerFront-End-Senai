//Exemplo de ARRAYS - Vetor|Matriz
function vetor1(){
   var cores=[];   //vetor vazio
   cores[0]="azul";
   cores[1]="verde";
   cores[2]="amarelo";
   cores[3]="branco";
   window.alert(cores.length);  //retorna a qtd de informações dentro do vetor
   window.alert(cores);
}
function vetor2(){
   var frutas=["banana", "caju", "maçã", "melancia"]; //vetor com valores
   window.alert(frutas[3]);
}

function vetor3(){
   var cursos= new Array("excel", "power BI", "front-end", "arduino", "redes");
   window.alert(cursos.length);
   window.alert(cursos);
   window.alert(cursos[4]);
   //unshift cria um novo dado no começo do vetor
   cursos.unshift(window.prompt("Informe o novo valor"));
   window.alert(cursos);
   //pop cria um novo dado no final do vetor
   cursos.push("Bolo de Páscoa");
   window.alert(cursos);
   window.alert(cursos.length);
   cursos.pop();       //remove o ultimo valor da lista do vetor
   window.alert(cursos);
   cursos.shift(); //remove do começo
   window.alert(cursos);
   window.alert(cursos.indexOf("power bi")); //mostra o indice de um valor do vetor
   cursos.splice(2,1); //remove de qlqr posição (num pos, qtd deletada)
   window.alert(cursos);

}
function incremento1(){
   var valor1=10;  //atribuição de 10 a valor1
   window.alert("Valor ="+valor1);
   valor1=20;
   window.alert("Novo valor="+valor1);
   //incremento tipo 1
   valor1=valor1+10;
   window.alert("Valor incremnetado="+valor1);
   //incremento tipo 2
   valor1+=50;
   window.alert("Valor incremnetado 2="+valor1);
   //incremento tipo 3
   valor1++; //sempre adiciona mais um 
   window.alert("Valor incremnetado 3="+valor1);
}
function decremento1(){
   var valor2=158;
   window.alert("Valor="+valor2);
   valor2=234;
   window.alert("Novo valor="+valor2);
   //decremento tipo 1
   valor2=valor2-window.prompt("Informe qto deseja diminuir");
   window.alert("Novo valor decrementado 1="+valor2);
   //decremento tipo 2
   valor2-=10;
   window.alert("Novo valor decrementado 2="+valor2);
   //decremento tipo 3
   valor2--;
   window.alert("Novo valor decrementado 3="+valor2);
}

//laços (loop)
function para(){
   //3 argumentos na criação da estrutura do laço
   //variável inicializadora, teste lógico, incremento ou decremento
   for(var i=15;i<10;i++){
       window.alert("Valor do i:"+i);
   }
   window.alert("Fim do laço FOR");
}

function enquanto(){
   var k=11; //variável inicializadora
   while(k<10){    //teste lógico
       window.alert("Valor do K:"+k);
       k++;    //incremento
   }
   window.alert("Fim do laço WHILE");

}
function fazerenquanto(){
   var j=0;
   do{
       window.alert("Valor do j:"+j);
       j++;
   }
   while(j<10);
   window.alert("Fim do laço DO WHILE");
}