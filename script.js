$(document).ready(function() {
  // Quando o formulário for enviado
  $('#form-tarefa').on('submit', function(event) {
    event.preventDefault(); // evita o reload da página

    // Pega o valor do input
    const nomeTarefa = $('#nova-tarefa').val();

    // Adiciona a tarefa na lista
    if (nomeTarefa.trim() !== '') {
      $('#lista-tarefas').append(`<li>${nomeTarefa}</li>`);
      $('#nova-tarefa').val(''); // limpa o campo
    }
  });

  // Ao clicar em uma tarefa, risca o texto
  $('#lista-tarefas').on('click', 'li', function() {
    $(this).toggleClass('concluida');
  });
});
