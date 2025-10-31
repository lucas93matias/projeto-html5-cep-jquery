/* * ARQUIVO: main.js
 * OBJETIVO: Consumir a API ViaCEP para preenchimento automático do endereço.
 */

// Aguarda o JQuery estar pronto (uma forma diferente de fazer o 'DOMContentLoaded')
$(document).ready(function() {

    // 1. Pega o campo de input do CEP (usando o seletor de ID do JQuery)
    $('#cep').on('blur', function() {
        
        // Pega o valor digitado, removendo traços e espaços
        var cep = $(this).val().replace(/\D/g, '');
        
        // Verifica se o campo não está vazio e tem 8 dígitos
        if (cep.length === 8) {
            buscarEndereco(cep);
        }
    });
});

// 2. Função que busca o endereço na API (ViaCEP)
// (Usando fetch, como na Atividade 2)
function buscarEndereco(cep) {
    const url = `https://viacep.com.br/ws/${cep}/json/`;
    
    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (!data.erro) {
                preencherFormulario(data);
            } else {
                alert('CEP não encontrado.');
                limparFormulario();
            }
        })
        .catch(error => {
            console.error('Erro ao buscar o CEP:', error);
            alert('Não foi possível buscar o CEP. Verifique sua conexão.');
        });
}

// 3. Função que preenche os campos do formulário (agora com JQuery)
function preencherFormulario(data) {
    $('#rua').val(data.logradouro);
    $('#bairro').val(data.bairro);
    $('#cidade').val(data.localidade);
    $('#estado').val(data.uf);
    
    // Foca no campo "Número"
    $('#numero').focus();
}

// 4. Função que limpa o formulário
function limparFormulario() {
    $('#rua').val('');
    $('#bairro').val('');
    $('#cidade').val('');
    $('#estado').val('');
}