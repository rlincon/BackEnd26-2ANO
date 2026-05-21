function validarCPF(cpf) {
    cpf = cpf.replace(/[^\d]+/g, ''); // Remove caracteres não numéricos
    if (cpf.length !== 11 || !!cpf.match(/(\d)\1{10}/)) {
        return false; // Verifica se tem 11 dígitos ou se é uma sequência de números repetidos
    }
    // Transformamos a string em um array de números para facilitar o cálculo
    const digitos = cpf.split('').map(el => +el);
    const calcularDigito = (contagemRegressiva) => {
        let soma = 0; // Função auxiliar para calcular o dígito verificador
        for (let i = 0; i < contagemRegressiva - 1; i++) {
            soma += digitos[i] * (contagemRegressiva - i);
        }
        const resto = (soma * 10) % 11;
        return resto === 10 || resto === 11 ? 0 : resto;
    };
   
    const digito1 = calcularDigito(10); // Validação do primeiro dígito
    if (digito1 !== digitos[9]) return false;
   
    const digito2 = calcularDigito(11);  // Validação do segundo dígito
    if (digito2 !== digitos[10]) return false;

    return true;
}
// Exemplos de uso:
console.log(validarCPF("123.456.789-01")); // false (inválido)
console.log(validarCPF("111.111.111-11")); // false (sequência repetida)
console.log(validarCPF("040.260.179-31")); // true (válido)