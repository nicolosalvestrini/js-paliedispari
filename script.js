//domanda all'utente
const pariODispari = palindroma(prompt("Pari o Dispari"));
const numeroUtente = parseInt(prompt("scegli un numero"));
//funzione per contollo della parola se è palindroma
function palindroma (parola) {
    const parolaInvertita = parola.split("").reverse().join("")
    return parola ===parolaInvertita
};
console.log(pariODispari)
//scelta numero dell'utente
//funzione per generazione numero macchina
// funzione per somma dei numeri se sono pari o dispari
//dichiarazione di chi ha vinto

