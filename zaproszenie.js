window.addEventListener("load", () => {
    const dataInput = document.getElementById('data');
    const dzisiaj = new Date();
    const rok = dzisiaj.getFullYear();
    const miesiac = String(dzisiaj.getMonth() + 1).padStart(2, "0");
    const dzien = String(dzisiaj.getDate()).padStart(2, "0");

    dataInput.value = `${rok}-${miesiac}-${dzien}`;
});

function wiek() {
    const wiekRange = document.getElementById("wiekRange");
    const wiekKontrolka = document.getElementById("wiekKontrolka");
    
    wiekKontrolka.textContent = wiekRange.value;
}

function generowanieZaproszenia(event) {
    event.preventDefault();

    const opis = document.getElementById('opis');
    const formularz = document.forms[0];
    const zaproszenie = document.getElementById('zaproszenie');

    opis.innerText = 'Zaproszenie';
    formularz.style.display = 'none';
    zaproszenie.style.display = 'block';

    const imie = document.getElementById('imie').value;
    const nazwisko = document.getElementById('nazwisko').value;
    const dataValue = document.getElementById('data').value;
    const dataPrzeksztalcona = dataValue.replaceAll('-', '');
    const miasto = document.querySelector('input[name="wielkoscMiasta"]:checked').value;

    let kodpocztowy = '';
    switch (miasto) {
        case "Grudziądz": kodpocztowy = '86-300'; break;
        case "Bydgoszcz": kodpocztowy = '85-027'; break;
        case "Warszawa": kodpocztowy = '10-234'; break;
    }

    let plec = imie.endsWith('a') ? 'k' : 'm';
    let zwrot1 = plec === 'k' ? 'Pani' : 'Pan';
    let zwrot2 = plec === 'k' ? 'Panią' : 'Pana';

    const dzisiaj = new Date(dataValue);
    dzisiaj.setDate(dzisiaj.getDate() + 7);

    const dzienImprezy = dzisiaj.getDate();
    const miesiacImprezy = dzisiaj.getMonth() + 1;
    const rokImprezy = dzisiaj.getFullYear();

    const dataImprezy = `${String(dzienImprezy).padStart(2,'0')}.${String(miesiacImprezy).padStart(2,'0')}.${rokImprezy}`;

    const idZgloszenia = imie.substring(0,2).toUpperCase() + nazwisko.substring(0,3).toUpperCase() + '0000' + dataPrzeksztalcona;

    zaproszenie.innerHTML = `
    <div id="doKogo">
        <span><i>Jan Kowalski</i></span><br>
        <span><i>Orzechowa 41</i></span><br>
        <span><i>Bydgoszcz, 85-023</i></span>
    </div>
    <div id="odKogo">
        <br><br><br>
        <span><i>${imie} ${nazwisko}</i></span><br>
        <span><i>ZSE Bydgoszcz</i></span><br>
        <span><i>${miasto}, ${kodpocztowy}</i></span>
    </div>
    <div>  
        <br><br><br><br><br><br>
        ID Zaproszenia ${idZgloszenia}<br>
        <p>Szanowni Państwo,<br>
        Z przyjemnością zapraszamy ${imie} ${nazwisko} na uroczyste spotkanie firmowe, które odbędzie się ${dataImprezy} o godzinie 18:00 w ${miasto}. 
        Będzie to doskonała okazja do wspólnego świętowania i integracji w luźniejszej atmosferze.

        Z wyrazami szacunku,
        Jan Kowalski</p>
    </div>
    `;

    console.log(imie, nazwisko, miasto, plec, kodpocztowy);
    console.log(idZgloszenia);
}

const formularz = document.forms[0];
formularz.addEventListener("submit", generowanieZaproszenia);
