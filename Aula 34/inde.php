<?php
    $nome="Oswaldo";
    $idade=47;


    echo "<h1>Olá Mundo!!! (Hello World!!!) </h1>";
    echo "<br>";
    print ("<p>Meu Nome é " .$nome. " Eu tenho " .$idade. " anos. </p>");
?>


<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Aula 1. PHP</title>
</head>
<body>
    <h1>Aula Inicial de PHP</h1>
    <?php
    $v1=10;    //Criando Variável Inteira
    $v2=30;
    $res=0.0; //Criando Variável Decimal
    echo "Valor.1 + Valor.2= ". $v1+$v2;

    $res= $v2*($v2^$v2/3)-(($v1+($v2*4))-$v1*$v2);
    echo "<br>Resultado da Equação ". $res; 
    //Incrementos com PHP
    $n1=10;
    echo "<br> Valor Inicial do N1: ".$n1;
    
    $n1=$n1+480;
    echo "<br> Primeiro Valor Incrementado do N1: ".$n1;

    $n1+=1750;
    echo "<br> Segundo Valor Incrementado do N1: ".$n1;

    $n1++;
    echo "<br> Terceiro Valor Incrementado do N1: ".$n1;

    $n1=$n1-500;
    echo "<br> Valor Decrementado do N1: ".$n1;
    echo "<br><br>";

    $alc=3.49;
    $gas=6.29;

    if(($alc/$gas)>=0.7){
        echo "<br>Gasolina";
    }
    else{
        echo "<br>Alcool";
    }
    echo "<br><br>";
    $dia=6;
    if($dia==1){
        echo "<br> Domingo";
    }

    else if($dia==2){
        echo "<br> Segunda-Feira";
    }

     else if($dia==3){
        echo "<br> Terça-Feira";
    }

    else if($dia==4){
        echo "<br> Quarta-Feira";
    }

    else if($dia==5){
        echo "<br> Quinta-Feira";
    }

    else if($dia==6){ 
        echo "<br> Sexta-Feira";
    }

    else if($dia==7){
        echo "<br> Sádabo";
    }

    else{
        echo "<br> Dia Inválido";
    }
    

    $dia2=2;
    switch($dia2){
        case 1:
            echo "<br> Domingo";
        break;

        case 2:
            echo "<br> Segunda-Feira";
        break;

        case 3:
            echo "<br> Terça-Feira";
        break;

        case 4:
            echo "<br> Quarta-Feira";
        break;

        case 5:
            echo "<br> Quinta-Feira";
        break;

        case 6:
            echo "<br> Sexta-Feira";
        break;

        case 7:
            echo "<br> Sádabo";
        break;

        default:
            echo "<br> Dia Inválido";
        break;
    }
    echo "<br><br>";

    $senha="senai123";
    $usuario="senaiscs";

    if($usuario=="senaiscs" && $senha=="senai123"){
        echo "<br> Entrada Autorizada!";
    }

    else if($usuario=="senaiscs" && $senha!="senai123"){
            echo "<br> Entrada Negada! Senha Incorreta!";
        }

    else if($usuario!="senaiscs" && $senha=="senai123"){
            echo "<br> Entrada Negada! Usuário Incorreto!";
        }

    else{
        echo "<br> Entrada Negada! Senha e Usuário Incorretos!";
    }
    echo "<br><br>";

    $i=1;
    for($i=1;$i<10;$i++){
        echo "<br> Valor do I: ".$i;
    }
    echo "<br> Fim do Laço FOR";
    echo "<br><br>";

    $j=1;
    while($j<=10){
        echo "<br> Valor do J: ".$j;
        $j++;
    }
    echo "<br> Fim do Laço WHILE";
    echo "<br><br>";
    $k=1;
    do{
        echo "<br> Valor do K: ".$k;
        $k++;
    }while($k<=10);
    echo "<br> Fim do Laço DO WHILE";
    echo "<br><br>";










    ?>
</body>
</html>