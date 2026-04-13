const cepInput = document.querySelector("#cep");
const logradouroInput = document.querySelector("#logradouro");
const bairroInput = document.querySelector("#bairro");
const cidadeInput = document.querySelector("#cidade");
const ufInput = document.querySelector("#uf");

async function buscarCEP() {
    let cep = cepInput.value.replace(/\D/g,"");

    if(cep.length !==8){
        alert("CEP invalido!");
        return;
    }
    const url = `https:viacep.com.br/ws/${cep}/json/`;
    try {
        const response = await fetch(url);
        const data = await response.json();

        if (data.erro) {
            alert("CEP não encontrado!");
            return;
        }
logradouroInput.value = data.logradouro;
bairroInput.value = data.bairro;
cidadeInput.value = data.localidade;
ufInput.value = data.uf
}catch (error) {
    console.error("Erro", error);
    alert("Erro ao buscar o CEP")
}
    }
}

