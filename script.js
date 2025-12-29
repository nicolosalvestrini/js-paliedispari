//domanda all'utente
const pariODispari = palindroma(prompt("Pari o Dispari"));
const numeroUtente = parseInt(prompt("scegli un numero da 1 a 5"));
//funzione per contollo della parola se è palindroma
function palindroma (parola) {
    const parolaInvertita = parola.split("").reverse().join("");
    return parola ===parolaInvertita
};
console.log(pariODispari);
//scelta numero dell'utente
if(numeroUtente > 5) {
    alert("Devi inserire un numeroda 1 a 5")
}
//funzione per generazione numero macchina
// funzione per somma dei numeri se sono pari o dispari
//dichiarazione di chi ha vinto

