class PesaElf {
    constructor(config) {
        this.battery = config.battery;
        this.lightsMode = config.lightsMode;
        this.ca_shp = config.ca_shp;
        this.hsbcClosed = config.hsbcClosed;
        this.trainSpeed = config.trainSpeed;
        this.trainDirection = config.trainDirection;
        this.doors = config.doors;
        this.power = {
            powerSupply: config.powerSupply,
            setPower: config.setPower,
            amperage: config.amperage,
        };
        this.breaks = {
            parkingBrake: config.parkingBrake,
            trainBrakeStatus: config.trainBrakeStatus,
            trainBrakePressure: config.trainBrakePressure,
        };
        this.pantographs = {
            frontPantograph: config.frontPantograph,
            rearPantograph: config.rearPantograph
        };
        this.cruiseControl = {
            cruiseControlActive: config.cruiseControlActive,
            cruiseControlSpeed: config.cruiseControlSpeed,
            cruiseControlForce: config.cruiseControlForce,
        };

        this.animationController = { id: 0 };
    }

    batteryOn() {
        this.battery = true;
        toggleIcon('battery', true);
    };

    batteryOff() {
        this.battery = false;
        toggleIcon('battery', false);
    };

    caShpActive() {
        this.ca_shp = true;
        info_caShp();
    }

    caShpConfirmed() {
        this.ca_shp = false;
        info_caShpConfirmed(false);
    }

    getCaShpStatus() {
        return this.ca_shp;
    }

    caShpTrainStopped() {
        this.ca_shp = true;
        info_caShpConfirmed(true);
    }

    hsbcButtonClosed() {
        this.hsbcClosed = true;
        toggleIcon('power', true);
    }

    hsbcButtonOpen() {
        this.hsbcClosed = false;
        toggleIcon('power', false);
    }

    setTrainSpeed(speed) {
        this.trainSpeed = speed;
        // setSpeed(this.trainSpeed);
    };

    getTrainSpeed() {
        return this.trainSpeed;
    };

    setLightsMode(mode) {
        this.lightsMode = mode;
        lights(this.lightsMode);
    }

    setDirection(direction) {
        this.trainDirection = direction;
        setTrainDirection(this.trainDirection);
    }

    getDirection() {
        return this.trainDirection;
    }

    unlockDoors() {
        this.doors = 'unlocked';
        doorsSimulation("unlocked");
    }

    blockDoors() {
        // this.doors = 'blocked';
        doorsSimulation("blocked");
    }

    getDoorsState() {
        return this.doors;
    }

    getTrainPowerSupply() {
        return this.power.powerSupply;
    }

    setTrainPower(power) {
        this.power.setPower = power;
        info_setTrainPower();
    }

    getTrainSetPower() {
        return this.power.setPower;
    }

    setTrainAmperage(amperage) {
        this.power.amperage = amperage;
        info_setTrainAmperage();
    }

    getTrainAmperage() {
        return this.power.amperage;
    }

    applyParkingBrake() {
        this.breaks.parkingBrake = true;
        change('#break', './img/elf_break.png', false);        
        toggleIcon('breaks', true);
    }

    releaseParkingBrake() {
        this.breaks.parkingBrake = false;
        change('#break', './img/elf_break_ready.png', false);
        toggleIcon('breaks', false);
    }

    getParkingBrakeStatus() {
        return this.breaks.parkingBrake;
    }

    async pantograph(pantograph, state) {
        if (pantograph === 'front' && this.pantographs.frontPantograph === state) return;
        if (pantograph === 'rear' && this.pantographs.rearPantograph === state) return;

        if (pantograph === 'front') {
            this.pantographs.frontPantograph = state;
        } else if (pantograph === 'rear') {
            this.pantographs.rearPantograph = state;
        }

        this.animationController.id++;
        const currentId = this.animationController.id;

        const elementSelector = '#pesa_elf';
        const el = document.querySelector(elementSelector);
        if (!el) return;

        await change(elementSelector, null, true, 5, 400, this.animationController, currentId);

        if (currentId === this.animationController.id) {
            const frontActive = this.pantographs.frontPantograph;
            const rearActive = this.pantographs.rearPantograph;
            let filename = '';

            if (frontActive && rearActive) {
                filename = 'elf_pyr_transparent.png';
            } else if (frontActive && !rearActive) {
                filename = 'elf_ppr_transparent.png';
            } else if (!frontActive && rearActive) {
                filename = 'elf_ptr_transparent.png';
            } else {
                filename = 'elf_pyz_transparent.png';
            }

            el.src = `./img/${filename}`;
            el.style.opacity = '1';
        }
    }

    getCruiseControlStatus() {
        return this.cruiseControl.cruiseControlActive;
    }

    getCruiseControlSpeed() {
        return this.cruiseControl.cruiseControlSpeed;
    }

    getCruiseControlForce() {
        return this.cruiseControl.cruiseControlForce;
    }

    setCruiseControlStatus(status) {
        this.cruiseControl.cruiseControlActive = status;
        cruiseControl_pageToggle();
        toggleIcon('cruise_control', status)
    }

    setCruiseControlSpeed(speed) {
        this.cruiseControl.cruiseControlSpeed = speed;
        cruiseControl_setSpeedValue();
    }

    setCruiseControlForce(force) {
        this.cruiseControl.cruiseControlForce = force;
        cruiseControl_setForceValue();
    }

    isTrainReadyToGo() {
        // if () ... return ...;
        return false;
    }

    isTrainStopped() {
        if (this.getTrainSpeed() === 0 && this.getDoorsState() === 'blocked' && !this.getParkingBrakeStatus()) {
            document.querySelector('.front_doors').classList.remove('hidden');
            changeDoorsColor('.front_doors', 'rgb(255, 0, 0)');
            document.querySelector('.rear_doors').classList.remove('hidden');
            changeDoorsColor('.rear_doors', 'rgb(255, 0, 0)');
            change('#break', './img/elf_break_ready.png', false);
            return true;
        } else if (this.getTrainSpeed() > 0 && this.getDoorsState() === 'blocked') {
            document.querySelector('.front_doors').classList.add('hidden');
            document.querySelector('.rear_doors').classList.add('hidden');
            change('#break', '', false);
            return false;
        }
    }
};