const formulario = document.getElementById('cepform');
const resultado = document.getElementById('resultado'); 
formulario.addEventListener('submit',async(evento)=>{
evento.preventDefault();
const cep = document.getElementById('cep').value;
const sanitizedInput = userInput.replace(/[^a-zA-Z0-9 ]/g, '');

});