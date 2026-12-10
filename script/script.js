const formContato = document.getElementById("formContato");
const botaoTeste = document.getElementById("meuE-mail");
const meuEmail = "thiagoemanuel425@gmail.com";
const feedback = document.getElementById("feedbackContato");

formContato.addEventListener("submit", (event) =>{
//impedir da pagina recarregar sem as informações 
event.preventDefault();

const nome = document.getElementById("nomeVisitante").value.trim();
const mensagem = document.getElementById("msgVisitante").value.trim();

//.value.trim() é para impedir que algum envie mensagens em branco

if (nome ==="" || mensagem ===""){
    feedback.textContent = "há campos não preenchidos"
    feedback.style.color = "red";
    return;
}

//formato url do whatszap
 const telefone ="55349999";
 const textoFormato ="texto vai aqui";

//formato url  do whatszap
//http
const urlwhatzap =`https://wa.me/?phone=${telefone}&$text=${encodeURIComponent(textoFormato)}`;

feedback.textContent ="redirecionando para o whatsapp"
feedback.style.color ="#00f320";

window.open(urlwhatzap ,"_blank");
formContato.reset();
});
navigator.clipboard.writeText().

     botaoTeste.addEventListener("click", () => {
        navigator.clipboard.writeText("thiagoemanuel425@gmail.com");
    // Copia o texto entre parênteses para a memória (Ctrl + C)
    navigator.clipboard.writeText("Texto copiado com sucesso!");
});
