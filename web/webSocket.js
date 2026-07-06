const ws = new WebSocket("ws://192.168.1.167:8765");

ws.onopen = function() {
    console.log("Połączono z serwerem WebSocket");
};

ws.onmessage = function(event) {
    const data = JSON.parse(event.data);

    // console.log(data.predkosc)
    if(!isNaN(data.predkosc)) {
        elf.setTrainSpeed(data.predkosc)
    }

    if (!isNaN(data.tempomat) && !elf.getCruiseControlStatus()) {
        elf.setCruiseControlStatus(true);
    }

    if(isNaN(data.tempomat)) {
        elf.setCruiseControlStatus(false);
    }

    if(!isNaN(data.tempomat) && elf.getCruiseControlStatus()) {
        elf.setCruiseControlSpeed(parseInt(data.tempomat))
    }

    if(!isNaN(data.tempomat) && elf.getCruiseControlStatus()) {
        cruiseControl_setPower(data.moc_zadana);
    }

    if(!isNaN(data.moc_zadana)) {
        elf.setTrainPower(data.moc_zadana);
    }

    if (!isNaN(data.prad)) {
        elf.setTrainAmperage(parseInt(data.prad));
    }
    
    if (data.czuwak_ca === "on" && !elf.getCaShpStatus()) {
        elf.caShpActive()
    }
    
    if (data.czuwak_ca === "off") {
        elf.caShpConfirmed()
    }

    if(data.przewod_hamulcowy) {
        setGaugeValue('needle-red', parseFloat(data.przewod_hamulcowy.replace(',', '.')));
    }
};

ws.onerror = function(error) {
    console.error("Błąd WebSocket: ", error);
};