function info_setTrainPower() {
    const powerUpChart = document.querySelector('.powerUp');
    const powerDownChart = document.querySelector('.powerDown');
    const power_value = document.querySelector('#power_value');
    const power = elf.getTrainSetPower();
    if (power > 0) {
        powerUpChart.style.height = `${power / 2}%`;
        powerDownChart.style.height = `0%`;
    } else if (power < 0) {
        powerUpChart.style.height = `0%`;
        powerDownChart.style.height = `${Math.abs(power) / 2}%`;
    } else {
        powerUpChart.style.height = '0%';
        powerDownChart.style.height = '0%';
    }

    power_value.textContent = power + '%';
}

function info_setTrainAmperage() {
    const amperageUpChart = document.querySelector('.amperageUp');
    const amperageDownChart = document.querySelector('.amperageDown');
    const amperage_value1 = document.querySelector('#amperage_value_1');
    const amperage_value2 = document.querySelector('#amperage_value_2');
    const amperage = elf.getTrainAmperage();
    const chartHeight = Math.round((amperage / 600) * 100) / 2;
    if (amperage > 0) {
        amperageUpChart.style.height = `${chartHeight}%`;
        amperageDownChart.style.height = `0%`;
    } else if (amperage < 0) {
        amperageUpChart.style.height = `0%`;
        amperageDownChart.style.height = `${Math.abs(chartHeight)}%`;
    } else {
        amperageUpChart.style.height = '0%';
        amperageDownChart.style.height = '0%';
    }

    amperage_value1.textContent = Math.round(amperage / 2) + ' A';
    amperage_value2.textContent = Math.round(amperage / 2) + ' A';
}


let caShp_interval = '';

function info_caShp() {
    caShp_interval = setInterval(() => {
        toggleIcon('ca', !getIconStatus('ca'))
        // console.log(caShp_interval)
    }, 250);
}

function info_caShpConfirmed(confirmed) {
    clearInterval(caShp_interval);
    toggleIcon('ca', confirmed);
}