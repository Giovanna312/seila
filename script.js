const formulario = document.getElementById('cepform');
const resultado = document.getElementById('resultado'); 
formulario.addEventListener('submit',async(evento)=>{
evento.preventDefault();
const cep = document.getElementById('cep').value.replace(/\D/g, '');
if (cep.length !== 8) {
   alert('Por favor, insira um CEP válido com 8 dígitos.');
return; }
resultado.innerHTML = 'Carregando...';
try {
const endereco = await fetch(`https://viacep.com.br/ws/${cep}/json/`); 
const dados = await endereco.json();
if (dados.erro) {
resultado.innerHTML = 'CEP não encontrado. Verifique o número e tente novamente.';
}else { 
    resultado.innerHTML = "Rua: " + dados.logradouro + "<br>" +
    "Bairro: " + dados.bairro + "<br>" +
    "Cidade: " + dados.localidade + "<br>" +
    "Estado: " + dados.uf;

}

}catch (erro) {
    resultado.innerHTML = 'Erro ao buscar o CEP. Tente novamente mais tarde.';
}
});