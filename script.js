function validar() {
        // 1. Pega o valor do campo e o local da mensagem
        let cpf = document.getElementById("campoCpf").value;
        let msg = document.getElementById("mensagem");

        // 2. Limpa o que estiver escrito na mensagem antes de começar
        msg.innerText = "";

        // 3. Verificação 1: O campo está vazio?
        if (cpf == "") {
            msg.innerText = "Erro: Digite algo!";
            msg.style.color = "orange";
        } 
        // 4. Verificação 2: Tem exatamente 11 números?
        else if (cpf.length != 11) {
            msg.innerText = "Erro: O CPF deve ter 11 números!";
            msg.style.color = "red";
        } 
        // 5. Se passar por tudo, está "válido" (mas não é, só tem o formato certo)
        else {
            msg.innerText = " Formato de CPF aceito!";
            msg.style.color = "green";
        }
    }
