const formulario = document.querySelector("form");

let alunos = [];

formulario.addEventListener("submit", function (e) {
    e.preventDefault();

    let valido = true;

    // Capturando valores
    const nome = document.getElementById("nome").value.trim();
    const cpf = document.getElementById("cpf").value.trim();
    const dataNascimento = document.getElementById("dataNascimento").value;
    const telefone = document.getElementById("telefone").value.trim();
    const email = document.getElementById("email").value.trim();
    const endereco = document.getElementById("endereco").value.trim();
    const cidade = document.getElementById("cidade").value.trim();
    const estado = document.getElementById("estado").value.trim();
    const cep = document.getElementById("cep").value.trim();
    const curso = document.getElementById("curso").value.trim();
    const matricula = document.getElementById("matricula").value.trim();
    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("confirmarSenha").value;

    if (nome === "") {
        alert("O nome é obrigatório.");
        valido = false;
    } else if (!nome.includes(" ")) {
        alert("Digite nome e sobrenome.");
        valido = false;
    }

  
    if (cpf === "") {
        alert("CPF é obrigatório.");
        valido = false;
    } else if (cpf.replace(/\D/g, "").length !== 11) {
        alert("CPF inválido.");
        valido = false;
    }

    
    if (dataNascimento === "") {
        alert("Informe a data de nascimento.");
        valido = false;
    }

   
    if (telefone === "") {
        alert("Telefone é obrigatório.");
        valido = false;
    } else if (telefone.replace(/\D/g, "").length < 10) {
        alert("Telefone inválido.");
        valido = false;
    }

   
    if (email === "") {
        alert("Email é obrigatório.");
        valido = false;
    } else if (!email.includes("@") || !email.includes(".")) {
        alert("Digite um email válido.");
        valido = false;
    }

   
    if (endereco === "") {
        alert("Endereço obrigatório.");
        valido = false;
    } else if (endereco.length < 8) {
        alert("Endereço muito curto.");
        valido = false;
    }

    if (cidade === "") {
        alert("Cidade obrigatória.");
        valido = false;
    }

  
    if (estado === "") {
        alert("Estado obrigatório.");
        valido = false;
    }

    if (cep === "") {
        alert("CEP obrigatório.");
        valido = false;
    } else if (cep.replace(/\D/g, "").length !== 8) {
        alert("CEP inválido.");
        valido = false;
    }

    if (curso === "") {
        alert("Informe o curso.");
        valido = false;
    }


    if (matricula === "") {
        alert("Matrícula obrigatória.");
        valido = false;
    }

    if (senha === "") {
        alert("Senha obrigatória.");
        valido = false;
    } else if (senha.length < 6) {
        alert("A senha precisa ter pelo menos 6 caracteres.");
        valido = false;
    } else if (!/\d/.test(senha)) {
        alert("A senha deve conter pelo menos um número.");
        valido = false;
    }

    
    if (confirmarSenha === "") {
        alert("Confirme sua senha.");
        valido = false;
    } else if (senha !== confirmarSenha) {
        alert("As senhas não coincidem.");
        valido = false;
    }


    if (valido) {
        const aluno = {
            nome,
            cpf,
            dataNascimento,
            telefone,
            email,
            endereco,
            cidade,
            estado,
            cep,
            curso,
            matricula
        };

        alunos.push(aluno);

        console.log(alunos);
        alert("Aluno cadastrado com sucesso!");

        formulario.reset();
    }
});