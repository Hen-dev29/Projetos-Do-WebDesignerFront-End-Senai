var saldo = 5000.00;
var nome = "Seu nome";
var dep = 0.0;
var saque = 0.0;
function logarBanco(a, c) {
    if (a == "" || c == "") {
        window.alert("Preencha os campos obrigatórios");
    }
    else {
        var agencia = a;
        var conta = c;
        if (agencia == "1234-5" && conta == "0001-2") {
            document.getElementById('cliente').value = nome;
            document.getElementById('saldo').value = saldo.toFixed(2);
        }
        else {
            window.alert("Entrada Não autorizada!!!");
        }
    }
}
function depositar(v) {
    if (v == "") {
        window.alert("Informe o valor do Depósito!!!!");
    }
    else {
        dep = parseFloat(v);
        if (dep <= 0) {
            "Valor não permitido";
        }
        else {
            saldo = saldo + dep;  //incremento do saldo
            window.alert("Depósito realizado com sucesso!!! valor de R$" + dep.toFixed(2));
            document.getElementById('saldoAtual').value = saldo.toFixed(2);
        }
    }
}
function sacar(v) {
    if (v > saldo) {
        window.alert("Saldo Insuficiente!!!!");
        document.getElementById('saldoAtual').value = saldo;
    } else {
        saque = parseFloat(v);
        saldo = saldo - saque; //decremento do saldo
        window.alert("Saque realizado com sucesso!!! valor de R$" + saque.toFixed(2));
        document.getElementById('saldoAtual').value = saldo.toFixed(2);
    }
}