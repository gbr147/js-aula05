function gerar(){
    let n = document.getElementById("num").value;
    let res = document.getElementById("resultado");
    //limpa o resultado anterior
    res.innerHTML ="";
    for(let i = 1; i <= 10; i++){
        //aqui usamos o "+" para "colar" os pedaços
        res.innerHTML += n + " x " + i + " = " + (n * i) +"<br>"; 
    }
}