let scelta;
let option;


do {
option = prompt("Inserisci un numero: 1 - acqua | 2 - coca cola | 3 - birra");

if (option === "1" || option === "2" || option ==="3") {
     scelta = Number(option);
} else {
    console.log("Scelta non valida");
    scelta = 0;
}

switch(scelta) {
    case 1 :
        console.log("Hai selezionato ACQUA");
        break;
    case 2 :
        console.log("Hai selezionato COCA-COLA");
        break;
    case 3 :
        console.log("Hai selezionato BIRRA");
        break;
}
} while(scelta < 1 || scelta > 3);
