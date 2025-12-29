//funzione controllo se una parola è paplindroma
const richiestaUtente = palindroma(prompt("Questa parola è palindroma?"))
function palindroma (parola) {
    const parolaInvertita = parola.split("").reverse().join("");
    return parola === parolaInvertita
};
console.log(richiestaUtente)