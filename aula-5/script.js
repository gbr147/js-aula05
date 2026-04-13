function calcularDesconto(){
    let valor = parseFloat(document.getElementById("valor").value);
    let display = document.getElementById("resultadoDesconto");
    if (valor >= 200){
        let desconto = valor * 0.40;
        let total = valor - desconto;
        display.innerHTML=`Desconto de 40% (R$ ${desconto.toFixed(2)})<br>Total a pagar: R$ ${total.toFixed(2)}`;
    }else{
        display.innerHTML = `Total a pagar: R$ ${valor.toFixed(2)} (sem desconto)`;
    }
}