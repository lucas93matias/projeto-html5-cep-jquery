$(document).ready(function() {
    
    // Este seletor '#cadastro-form' procura o ID que acabamos de adicionar no HTML
    $('#cadastro-form').on('submit', function(event) {
        
        // Esta linha impede o recarregamento
        event.preventDefault();
        
        let formularioValido = true;
        let mensagemErro = "Por favor, corrija os seguintes campos:\n";

        // Validação de campos vazios
        $('#cadastro-form input[type="text"], #cadastro-form input[type="password"]').each(function() {
            if ($(this).attr('id') !== 'complemento' && $(this).val().trim() === '') {
                formularioValido = false;
                let label = $('label[for="' + $(this).attr('id') + '"]').text();
                mensagemErro += `- ${label} não pode estar vazio.\n`;
            }
        });
        
        // Validação de Email
        let emailInput = $('#email');
        let email = emailInput.val().trim();
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; 
        
        if (email !== '' && !emailRegex.test(email)) {
            formularioValido = false;
            mensagemErro += "- O formato do Email é inválido.\n";
        }
        
        // Exibe o resultado
        if (formularioValido) {
            alert('Formulário válido! (Pronto para enviar)');
        } else {
            alert(mensagemErro);
        }
    });
});