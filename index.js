const form = document.getElementById("form");
const nomeScuola = document.getElementById("nome-scuola");
const tipologia = document.getElementById("tipologia");
const annoScolastico = document.getElementById("anno-scolastico");
const schoolTabs = document.getElementById("school-tabs");
let response;
let data;
let filteredData;

async function getData(){
    response = await fetch("https://www.dati.lombardia.it/resource/2nxk-u33b.json");
    data = await response.json();
    console.log(data);
    console.log(typeof data);
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    schoolTabs.innerHTML = "";
    filteredData = data.filter((el) =>{
        let matchNome = el.istituto_superiore_cfp.toLowerCase().includes(nomeScuola.value.toLowerCase()) || nomeScuola.value === "";
        let matchTipologia = el.tipologia.toLowerCase() == tipologia.value;
        let matchAnnoScolastico = el.anno_scolastico == annoScolastico.value;
        return matchNome && matchTipologia && matchAnnoScolastico;
    });
    filteredData.forEach(el => {
        let titoloScuola = document.createElement("h4");
        let tipologiaScuola = document.createElement("p");
        let indirizzoScuola = document.createElement("p");
        let annoScolasticoScuola = document.createElement("p");
        let iscrittiScuola = document.createElement("p");
        let ritiratiScuola = document.createElement("p");
        let privatistiScuola = document.createElement("p");
        let scrutinatiScuola = document.createElement("p");
        let nonAmmessiScuola = document.createElement("p");
        let ammessiScuola = document.createElement("p");
        let nonPromossiScuola = document.createElement("p");
        let promossiScuola = document.createElement("p");
        let containerDiv = document.createElement("div");
        titoloScuola.textContent = el.istituto_superiore_cfp;
        tipologiaScuola.textContent = `Tipologia: ${el.tipologia}`;
        indirizzoScuola.textContent = `Indirizzo: ${el.indirizzo}`;
        annoScolasticoScuola.textContent = `Anno Scolastico: ${el.anno_scolastico}`;
        iscrittiScuola.textContent = `Iscritti: ${el.iscritti}`;
        ritiratiScuola.textContent = `Ritirati: ${el.ritirati}`;
        privatistiScuola.textContent = `Privatisti: ${el.privatisti}`;
        scrutinatiScuola.textContent = `Scrutinati: ${el.scrutinati}`;
        nonAmmessiScuola.textContent = `Non Ammessi: ${el.non_ammessi}`;
        ammessiScuola.textContent = `Ammessi: ${el.ammessi}`;
        nonPromossiScuola.textContent = `Non Promossi: ${el.non_promossi}`;
        promossiScuola.textContent = `Promossi: ${el.promossi}`;

        containerDiv.appendChild(titoloScuola);
        containerDiv.appendChild(tipologiaScuola);
        containerDiv.appendChild(indirizzoScuola);
        containerDiv.appendChild(annoScolasticoScuola);
        containerDiv.appendChild(iscrittiScuola);
        containerDiv.appendChild(ritiratiScuola);
        containerDiv.appendChild(privatistiScuola);
        containerDiv.appendChild(scrutinatiScuola);
        containerDiv.appendChild(nonAmmessiScuola);
        containerDiv.appendChild(ammessiScuola);
        containerDiv.appendChild(nonPromossiScuola);
        containerDiv.appendChild(promossiScuola);
        schoolTabs.appendChild(containerDiv);
    });
    if (filteredData.innerHTML == "") {
        schoolTabs.innerHTML = "Nessun risultato trovato. Prova a modificare i filtri di ricerca.";
    }
    console.log(filteredData);
})
getData();
