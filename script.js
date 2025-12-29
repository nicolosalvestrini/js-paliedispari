//domanda all'utente
const pariODispari = palindroma(prompt("Pari o Dispari"));
const numeroUtente = parseInt(prompt("scegli un numero da 1 a 5"));
const sceltaMacchina = numeroMacchina() 
console.log(sceltaMacchina)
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
function numeroMacchina () {
    return Math.floor(Math.random() * 5) + 1
}
// funzione per somma dei numeri se sono pari o dispari
function sommaDeiNumeri (numero,numeroMacchina) {
    let risultato = numero + numeroMacchina ;
    if ( risultato % 2 === 0){
        risultato = "Pari";
    } else if ( risultato % 2 !== 0) {
        risultato = "Dispari"
    }
    console.log(risultato)
    return risultato
}

const totale = sommaDeiNumeri(numeroUtente,sceltaMacchina)
//dichiarazione di chi ha vinto
if (pariODispari === totale) {
    console.log("HAI VINTO")
} else if (pariODispari !== totale) {
    console.log("HANNO VINTO LE MACCHINE")
}

