// let cruiseControlPowerInterval = null;
cruiseControl_pageToggle(false);

function cruiseControl_pageToggle() {
    const booleanValue = elf.getCruiseControlStatus();

    const cruise_control_page = document.querySelector('.page_cruise_control');
    const train_img =  cruise_control_page.querySelector('#cruise_control_train');
    const desc = cruise_control_page.querySelectorAll('.desc, .power-value');
    const speed = cruise_control_page.querySelectorAll('.speed');
    const box = cruise_control_page.querySelectorAll('.box');
    const box_arrow = cruise_control_page.querySelectorAll('.box_arrow');

    speed[0].textContent = '---';
    speed[1].textContent = '---';

    if (!booleanValue) {
        train_img.setAttribute('src', './img/cruise_control_gray.png');
        train_img.style.opacity = '0.2';

        desc.forEach(element => {
            element.style.opacity = '0.2';
        });

        speed.forEach(element => {
            element.style.opacity = '0.2';
        });

        box.forEach(element => {
            element.style.boxShadow = '0 0 10px 0.2px #5252526e';
        });

        box_arrow.forEach(element => {
            element.style.boxShadow = '0 0 10px 0.2px #5252526e';
            element.style.background = '#5252526e';
        });

        cruiseControl_setPower(0);
        // clearInterval(cruiseControlPowerInterval);
    } else {
        train_img.setAttribute('src', './img/cruise_control_blue.png');
        train_img.style.opacity = '1.0';

        desc.forEach(element => { 
            element.style.opacity = '1';
        });

        speed.forEach(element => {
            element.style.opacity = '1';
        });

        box.forEach(element => {
            element.style.boxShadow = '0 0 10px 0.2px #00bcd4';
        });

        box_arrow.forEach(element => {
            element.style.boxShadow = '0 0 10px 0.2px #00bcd4';
            element.style.background = '#00bcd4';
        });

        // cruiseControlPowerInterval = setInterval(() => {
        //     cruiseControl_setPower(elf.getTrainSetPower());
        // }, 500);
    }
}

function cruiseControl_setPower() {
    const power = elf.getTrainSetPower();
    const bars = document.querySelectorAll('.page_cruise_control .bar');
    const line = document.querySelector('.line-green');
    const bottomLine = document.querySelector('.bottom-line');
    const powerText = document.querySelector('.power-value');

    if (!elf.getCruiseControlStatus()) {
        bars.forEach(bar => bar.classList.remove('activeGreen', 'activeRed'));
        if (line) line.style.width = '0%';
        if (bottomLine) {
            bottomLine.style.borderColor = '#2a2d1f';
            bottomLine.style.boxShadow = 'none';
        }
        if (powerText) {
            powerText.textContent = '0%';
            powerText.style.color = '#2a2d1f';
        }
        return;
    }

    const absPower = Math.abs(power);
    const activeCount = Math.round(absPower / 5);

    bars.forEach((bar, index) => {
        bar.classList.remove('activeGreen', 'activeRed');

        if (index < activeCount) {
            if (power > 0) {
                bar.classList.add('activeGreen');
            } else if (power < 0) {
                bar.classList.add('activeRed');
            }
        }
    });

    if (line && bottomLine) {
        line.style.width = `${absPower}%`;
        
        const color = power < 0 ? '#ff3333' : (power > 0 ? '#64e664' : '#2a2d1f');
        const bgColor = power < 0 ? 'rgba(255, 51, 51, 0.6)' : (power > 0 ? 'rgba(100, 230, 100, 0.6)' : 'transparent');
        
        bottomLine.style.borderColor = color;
        bottomLine.style.boxShadow = power !== 0 ? `0 0 10px ${color}66` : 'none';
        line.style.backgroundColor = bgColor;

        if (powerText) {
            powerText.textContent = `${power}%`;
            powerText.style.color = color;
        }
    }
}

function cruiseControl_setSpeedValue() {
    const element = document.querySelector('[data-cruiseControl="setSpeed"]');
    if (elf.getCruiseControlStatus()) {
        const speed = elf.getCruiseControlSpeed();
        element.textContent = speed;
    } else {
        element.textContent = '---';
    }
}

function cruiseControl_setForceValue() {
    const element = document.querySelector('[data-cruiseControl="setForce"]');
    if (elf.getCruiseControlStatus()) {
        const force = elf.getCruiseControlForce();
        element.textContent = force + '%';
    } else {
        element.textContent = '---';
    }
}