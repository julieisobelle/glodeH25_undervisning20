/*
Array Methods:
.push() legger til på slutten av en array
.unshift() legger til på starten av en array
.pop() fjerner på slutten av en array
.shift() fjerner på starten av en array
.toString() gjør array om til en string
*/

const fruitBowl = ["Apple"];
console.log(fruitBowl);

fruitBowl.push("Banana");
fruitBowl.push("Pear");
console.log(fruitBowl);

fruitBowl.unshift("Peach");
fruitBowl.unshift("Orange");
console.log(fruitBowl);

fruitBowl.pop();
console.log(fruitBowl);

fruitBowl.shift()
console.log(fruitBowl);

console.log(fruitBowl.toString());

//
//

const list = [];

// Fire egne funksjoner: enklere å lære, tydeligere, fin kontroll over hver oppgave.

/** 
 * A Function that uses unshift to add an array element to the front of the list.
 * Henter verdien fra inputfeltet, legger den først i arrayen,
 * og oppdaterer visningen slik at brukeren ser den nye listen.
 */
function addToFront() {
    event.preventDefault();

    const textInput = document.querySelector("#textInput").value;
    console.log(textInput);
    
    list.unshift(textInput);
    console.log(list);

    const displayList = document.querySelector("#displayList");
    displayList.textContent = list;
};

const addFront = document.querySelector("#addFront");
addFront.addEventListener("click", addToFront);

/** 
 * A Function that uses shift to remove an array element from the front of the list.
 * Fjerner det første elementet i arrayen uten å bruke inputverdien,
 * og oppdaterer visningen slik at brukeren ser endringen.
 */
function removeFromFront() {
    event.preventDefault();

    const textInput = document.querySelector("#textInput").value;
    console.log(textInput);

    list.shift();
    console.log(list);

    const displayList = document.querySelector("#displayList");
    displayList.textContent = list;
};

const removeFront = document.querySelector("#removeFront");
removeFront.addEventListener("click", removeFromFront);

/** 
 * A Function that uses push to add an array element to the back of the list.
 * Leser inn tekst fra inputfeltet, legger den bakerst i arrayen,
 * og oppdaterer visningen med den nye listen.
 */
function addToBack() {
    event.preventDefault();

    const textInput = document.querySelector("#textInput").value;
    console.log(textInput);
    
    list.push(textInput);
    console.log(list);

    const displayList = document.querySelector("#displayList");
    displayList.textContent = list;
};

const addBack = document.querySelector("#addBack");
addBack.addEventListener("click", addToBack);

/** 
 * A Function that uses pop to remove an array element from the back of the list.
 * Fjerner det siste elementet i arrayen og viser deretter den oppdaterte listen,
 * slik at brukeren ser resultatet med en gang.
 */
function removeFromBack() {
    event.preventDefault();

    const textInput = document.querySelector("#textInput").value;
    console.log(textInput);

    list.pop();
    console.log(list);

    const displayList = document.querySelector("#displayList");
    displayList.textContent = list;
};

const removeBack = document.querySelector("#removeBack");
removeBack.addEventListener("click", removeFromBack);

//
//

// En if/else-funksjon: mer kompakt kode, mindre repetisjon, bedre når man vil skalere opp.

/** 
 * A function using if/else to check which button (id) was clicked to decide the action.
 * Leser verdien fra inputfeltet og sjekker event.target.id for å finne ut om brukeren 
 * vil legge til eller fjerne elementer foran eller bak i listen. Deretter oppdateres visningen.
 */
function dynamicList() {
    event.preventDefault();

    const textInput = document.querySelector("#textInput").value;
    const displayList = document.querySelector("#displayList");

    if (event.target.id === "addFront") {
        list.unshift(textInput);
        displayList.textContent = list;
    } else if (event.target.id === "removeFront") {
        list.shift();
        displayList.textContent = list;
    } else if (event.target.id === "addBack") {
        list.push(textInput);
        displayList.textContent = list;
    } else if (event.target.id === "removeBack") {
        list.pop();
        displayList.textContent = list;
    } else {
        console.log("Noe gikk galt")
    }
}

/* Vær obs på at her trenger vi kun bruke variabel navn siden de er eklært lenger oppe i filen, men realistisk med denne metoden med if/else-funksjon må variablene hentes inn her ved bruk av event listener. */
addFront.addEventListener("click", dynamicList);
removeFront.addEventListener("click", dynamicList);
addBack.addEventListener("click", dynamicList);
removeBack.addEventListener("click", dynamicList);
