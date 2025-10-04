document.addEventListener('DOMContentLoaded', () => {


    const botao = document.getElementById('btnSelecionar');
    const inputEscolha = document.getElementById('opcaoMoto');
    const elementoResultado = document.getElementById('resultado');

    botao.addEventListener('click', verificarEstiloMoto);

   
    inputEscolha.addEventListener('keyup', (event) => {
        if (event.key === "Enter") {
            verificarEstiloMoto();
        }
    });

    function verificarEstiloMoto() {
        
        const escolhaUsuario = parseInt(inputEscolha.value);
        let mensagemFinal;

      
        switch (escolhaUsuario) {
            case 1:
                mensagemFinal = "Ótima escolha! As Big Trails são perfeitas para aventuras on e off road.";
                break;
            case 2:
                mensagemFinal = "Naked na veia! Potência e agilidade para a cidade.";
                break;
            case 3:
                mensagemFinal = "Adrenalina pura com as Speeds! A tecnologia das pistas na rua.";
                break;
            case 4:
                mensagemFinal = "Estilo e liberdade definem as Customs! O foco é curtir a estrada. ";
                break;
            case 5:
                mensagemFinal = "As Scooters são sinônimo de praticidade e economia para o dia a dia.";
                break;
            default:
               
                elementoResultado.style.color = 'red';
                elementoResultado.textContent = 'Opção inválida. Por favor, escolha um número da lista.';
                return; 
        }

       
        elementoResultado.style.color = '#1c1e21'; 
        elementoResultado.textContent = mensagemFinal;
    }
});