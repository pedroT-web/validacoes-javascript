function fnValidarNome() {
    const nome = document.getElementById("nome").value;
    const nomeError = document.getElementById("mensagem-erro-nome");

    if (nome === "") {
        nomeError.textContent = "Campo obrigatório";
        nomeError.style.color = "red";
        document.getElementById("nome").focus();

    } else if (nome.length > 60) {
        nomeError.textContent = "Nome não pode ser maior do que 60 caracteres";
        nomeError.style.color = "red";
        document.getElementById("nome").focus();
    } else if (nome.length < 5) {
        nomeError.textContent = "Nome não pode ser menor do que 5 caracteres";
        nomeError.style.color = "red";
        document.getElementById("nome").focus();
    } else {
        nomeError.textContent = "OK";
        nomeError.style.color = "green";
    }
}

function fnValidarEmail() {
    const email = document.getElementById("email").value
    const emailError = document.getElementById("mensagem-erro-email")
    const emailPattern = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

    if (email === "") {
        spanError(emailError, "Campo obrigatório", "red");
        document.getElementById("email").focus()
    } else if (email.length > 100) {
        spanError(emailError, "email não pode ser maior do que 60 caracteres", "red");
        document.getElementById("email").focus()
    } else if (email.length < 20) {
        spanError(emailError, "email não pode ser menor do que 5 caracteres", "red");
        document.getElementById("email").focus()
    } else if (!emailPattern.test(email)) {
        spanError(emailError, "email Inválido", "red");
        document.getElementById("email").focus()
    }
    else {
        emailError.textContent = "OK";
        emailError.style.color = "green";
    }
}

function fnValidarCidade() {
    const cidade = document.getElementById("cidade").value
    const cidadeError = document.getElementById("mensagem-cidade")

    if (cidade == "") {
        cidadeError.textContent = "Campo Obrigatório"
        cidadeError.style.color = "red"
        document.getElementById("cidade").focus();
    } else if (cidade.length < 3) {
        cidadeError.textContent = "É necessário no mínimo 3 caracteres"
        cidadeError.style.color = "red"
        document.getElementById("cidade").focus()
    } else if (cidade.lengh > 60) {
        cidadeError.textContent = "O máximo de caracteres é 60"
        cidadeError.style.color = "red"
        document.getElementById("cidade").focus()
    } else {
        cidadeError.textContent = "OK"
        cidadeError.style.color = "green"
    }
}

function fnValidarEstado() {
    const estado = document.getElementById("estado").value
    const estadoError = document.getElementById("mensagem-estado")
    const regexNumero = /\d/;

    if (estado === "") {
        estadoError.textContent = "Campo Obrigatório";
        estadoError.style.color = "red"
        document.getElementById("estado").focus()
    } else if (estado.length != 2) {
        estadoError.textContent = "Estado exige 2 caracteres";
        estadoError.style.color = "red"
        document.getElementById("estado").focus()
    } else if (regexNumero.test(estado)) {
        spanError(estadoError, "Estado não pode conter números", "red")
        document.getElementById("estado").focus()
    } else {
        estadoError.textContent = "OK"
        estadoError.style.color = "green"
    }
}

function fnValidarSenha() {
    const senha = document.getElementById("senha").value
    const senhaError = document.getElementById("erro-senha")
    const regexMaiusculo = /[A-Z]/;
    const regexEspecial = /[[!@#$%¨&*(),.?{}|<>]/;
    const regexNumero = /\d/;

    if (senha === "") {
        spanError(senhaError, "A senha não pode ser vazia", "red");
        document.getElementById("senha").focus()

    } else if (senha.length < 8) {
        spanError(senhaError, "A senha deve conter no mínimo 8 caracteres", "red")
        document.getElementById("senha").focus()

    } else if (senha.length > 60) {
        spanError(senhaError, "A senha pode conter até no máximo 60 caracteres", "red")
        document.getElementById("senha").focus()

    } else if (!regexMaiusculo.test(senha)) {
        spanError(senhaError, "A senha deve conter ao menos uma letra maíuscula", "red")
        document.getElementById("senha").focus()

    } else if (!regexEspecial.test(senha)) {
        spanError(senhaError, "A senha deve conter ao menos um caracter especial", "red")
        document.getElementById("senha").focus()

    } else if (!regexNumero.test(senha)) {
        spanError(senhaError, "A senha deve conter ao menos um número", "red")
        document.getElementById("senha").focus()
    } else {
        spanError(senhaError, "OK", "green")
    }
}

function fnValidarConfirmarSenha() {
    const senha = document.getElementById("senha").value
    const confirmarSenha = document.getElementById("confirmar_senha").value
    const confirmarErro = document.getElementById("mensagem-erro-confirmar-senha")

    if (senha === confirmarSenha) {
        spanError(confirmarErro, "OK", "green")

    } else {
        spanError(confirmarErro, "As Senhas não coincidem", "red")
        document.getElementById("confirmar_senha").focus()
    }
}

function fnValidarTelefone() {
    const telefone = document.getElementById("telefone").value
    const telefoneError = document.getElementById("mensagem-erro-telefone")
    const regexLetras = /[a-zA-Z]/
    const regexTelefone = /\d/
    if (telefone === "") {
        spanError(telefoneError, "O telefone não pode ser vazio", "red")
        document.getElementById("telefone").focus()

    } else if (telefone.length != 11) {
        spanError(telefoneError, "O telefone deve conter 14 caracteres", "red")
        document.getElementById("telefone").focus()

    } else if (!regexTelefone.test(telefone)) {
        spanError(telefoneError, "O telefone deve conter números", "red")
        document.getElementById("telefone").focus()

    } else if (regexLetras.test(telefone)) {
        spanError(telefoneError, "O telefone deve conter apenas números", "red")
    } else {
        spanError(telefoneError, "OK", "green")
    }
}

function spanError(span, mensagem, cor) {
    span.textContent = `${mensagem}`;
    span.style.color = `${cor}`;
}
