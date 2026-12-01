const pole = document.getElementById("pole");
const przycisk = document.getElementById("sprawdź");
const wynik = document.getElementById("wynik");

const tajnaLiczba = Math.floor(Math.random() * 100) + 1;
let proby = 0;


przycisk.addEventListener("click", function () {
    const liczba = Number(pole.value);
    proby = proby + 1; 

    if (liczba === tajnaLiczba) {
    let slowo;
    const koncowka = proby % 10;
    const ostatnieDwie = proby % 100;

    if (proby === 1) {
        slowo = "próbę"; 
    } else if (koncowka >= 2 && koncowka <= 4 && (ostatnieDwie < 12 || ostatnieDwie > 14)) {
        slowo = "próby";
    } else {
        slowo = "prób";
    }
        wynik.textContent = "Brawo! Zgadłeś, to było " + tajnaLiczba + "! Zajęło ci to " + proby + " " + slowo +"!";
        } else if (liczba < tajnaLiczba) {
            wynik.textContent = liczba + " to za mało. Spróbuj wyżej!";
        } else {
            wynik.textContent = liczba + " to za dużo. Spróbuj niżej!";    
        }
        
});
