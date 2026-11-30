document.addEventListener("DOMContentLoaded", () => {
    const inputCpf = document.getElementById("cpf");
    const inputTelefone = document.getElementById("telefone");
    const inputCep = document.getElementById("cep");

    // Máscara dinâmica de CPF: 000.000.000-00
    if (inputCpf) {
        inputCpf.addEventListener("input", (e) => {
            let value = e.target.value.replace(/\D/g, "");
            if (value.length > 11) value = value.slice(0, 11);

            value = value.replace(/(\d{3})(\d)/, "$1.$2");
            value = value.replace(/(\d{3})(\d)/, "$1.$2");
            value = value.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
            e.target.value = value;
        });
    }

    // Máscara dinâmica de Telefone: (00) 00000-0000 ou (00) 0000-0000
    if (inputTelefone) {
        inputTelefone.addEventListener("input", (e) => {
            let value = e.target.value.replace(/\D/g, "");
            if (value.length > 11) value = value.slice(0, 11);

            value = value.replace(/^(\d{2})(\d)/g, "($1) $2");
            if (value.length > 9) {
                value = value.replace(/(\d{4,5})(\d{4})$/, "$1-$2");
            }
            e.target.value = value;
        });
    }

    // Máscara dinâmica de CEP: 00000-000
    if (inputCep) {
        inputCep.addEventListener("input", (e) => {
            let value = e.target.value.replace(/\D/g, "");
            if (value.length > 8) value = value.slice(0, 8);

            value = value.replace(/^(\d{5})(\d)/, "$1-$2");
            e.target.value = value;
        });
    }
});