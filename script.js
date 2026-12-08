const cep = document.getElementById("cep");
const rua = document.getElementById("rua");
const bairro = document.getElementById("bairro");
const cidade = document.getElementById("cidade");
const uf = document.getElementById("uf");
const aviso = document.getElementById("aviso");

function preencher(dados) {
    if (dados.erro) {
        aviso.textContent = "CEP não encontrado.";
        return;
    }
    rua.value = dados.logradouro;
    bairro.value = dados.bairro;
    cidade.value = dados.localidade;
    uf.value = dados.uf;
    aviso.textContent = "";
}