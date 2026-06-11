const elf = new PesaElf({
    battery: false, // false - off, true - on
    lightsMode: '0',
    ca_shp: false, // false - off, true - on
    hsbcClosed: false,
    trainSpeed: 0,
    trainDirection: 0, // 0 - undefined, 1 - forward, 2 - backward
    doors: 'blocked',
    powerSupply: 3, // kv DC
    setPower: 0,
    amperage: 0,
    parkingBrake: false,
    trainBrakeStatus: 0,
    trainBrakePressure: 0,
    frontPantograph: false,
    rearPantograph: false,
    cruiseControlActive: false,
    cruiseControlSpeed: 0,
    cruiseControlForce: 0,
});


document.addEventListener('click', () => {
    // document.documentElement.requestFullscreen();
});

setTimeout(() => {
    document.querySelector('.dashboard_container').style.display = 'flex';
}, 1/*2000*/);

const delay = (ms) => new Promise(res => setTimeout(res, ms));

// change('elf_ptr_transparent.png', true, 5, 400);
// changeVisibility('.front_doors');
// changeVisibility('img#break');
// changeDoorsColor('.front_doors', 'rgb(15, 180, 0)');

const buttons = document.querySelectorAll('.change_page_buttons > .btn');
buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        const page = btn.dataset.page;
        changePage(page);
    })
});

// cruiseControlToggle();
// cruiseControlToggle();

// powerController(0);
// let power = -1;
// setInterval(() => {
//     powerController(power)
//     power -= 1;
// }, 15);
/*
    widoczność stanu drzwi: po zatrzymaniu (jeżeli prędkość = 0)
    widoczność hamulca sprężynowego: po zatrzymaniu (niezaciągnięty zielony / zaciągnięty czerwony)
*/

// sockety


// w momencie aktywacji tempomatu, zakładka zostanie przełączona na zakładkę tempomatu, a w momencie
// dezaktywacji tempomatu, zakładka zostanie przełączona na zakładkę główną, dodatkowo
// w momencie zatrzymania pojazdu, zakładka zostanie przełączona na zakładkę główną, a w momencie ruszenia
// pojazdu, zakładka zostanie przełączona na zakładkę tempomatu (jeżeli tempomat jest aktywny)
// dezaktywacja tempomatu wiąże się z brakiem zmian powerController(power) (wskaźnik mocy jest nieaktywny)








// przełączanie świeteł na tablecie (po kliknięciu na kabinę maszynisty wyśweitli się owalne menu z sygnałami, tylko chyba w simrail nie ma takiej możliwości)