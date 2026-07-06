const pages = document.querySelectorAll('.page');
/**
* @param page - Strona
*/
function changePage(page) {
    pages.forEach(p => {
        p.style.display = 'none';
    });

    document.querySelector('.page_' + page).style.display = 'flex';
}


/**
 * @param {Object} controller - Obiekt kontrolny z klasy (this.animationController)
 * @param {number} animId - Unikalne ID przypisane do tego wywołania
 */
async function change(element, newSrc, blink, repeats, speed, controller = null, animId = null) {
    const el = document.querySelector(element);
    if (!el) return;

    if (blink) {
        let i = repeats;
        while (i > 0) {
            // KLUCZOWE SPRAWDZENIE: Jeśli w międzyczasie controller.id urosło (bo kliknąłeś drugi guzik),
            // natychmiast przerywamy pętlę while (break), nie czekając na kolejne mignięcia!
            if (controller && animId !== controller.id) {
                break;
            }

            await delay(speed);
            el.style.opacity = '0.2';

            if (controller && animId !== controller.id) {
                break;
            }

            await delay(speed);
            el.style.opacity = '1';
            i--;
        }
    }

    if (newSrc !== null) {
        el.src = newSrc;
    }
}

/**
 * Zmiana widoczności elementu
 * @param element - Element HTML
 * @param state - parametr określający widoczność false - niewidoczne, true - widoczne
*/
function changeVisibility(element, state) {
    const el = document.querySelector(element);
    if (state) {
        el.classList.remove('hidden');
    } else {
        el.classList.add('hidden');
    }
}

/**
* @param element - Element HTML
* @param color - Kolor rgb lub hex
*/
function changeDoorsColor(element, color) {
    const el = document.querySelector(element);
    const door_space = el.querySelector('.door_space');
    const windows = el.querySelectorAll('.window');
    const door_handels = el.querySelectorAll('.door_handle');

    el.style.border = '2px solid ' + color;

    door_space.style.backgroundColor = color;

    windows.forEach(w => {
        w.style.border = '2px solid ' + color;
    });

    door_handels.forEach(handel => {
        handel.style.border = '2px solid ' + color;
    });
}

// defaultowo po przesunięciu przełącznika piórowego na pozycję "1" Pc1 będzie aktywowane,
// natomiast w pozycji "0" światła będą zgaszone (pozycja 0 nie będzie widnieć w radialu)

let a1Interval = null;
async function lights(mode) {
    if (a1Interval !== null) {
        clearInterval(a1Interval);
        a1Interval = null;
        await delay(600);
    }

    const lightTop = document.querySelector('.light-top');
    const lightRight = document.querySelector('.light-right');
    const lightLeft = document.querySelector('.light-left');

    [lightTop, lightRight, lightLeft].forEach(light => light.classList.add('hidden'));

    switch(mode?.toLowerCase()) {
        case 'pc1':
            [lightTop, lightRight, lightLeft].forEach(l => l.classList.remove('hidden'));
            lightsColor('yellow', 'yellow', 'yellow');
            break;
            
        case 'pc2':
            [lightTop, lightRight, lightLeft].forEach(l => l.classList.remove('hidden'));
            lightsColor('yellow', 'red', 'yellow');
            break;
        case 'l':
            [lightRight, lightLeft].forEach(l => l.classList.remove('hidden'));
            lightsColor(null, 'red', 'red');
            break;
        case 'tb1':
            lightRight.classList.remove('hidden');
            lightsColor(null, 'yellow', null);
            break;
        case 'a1':
            a1Interval = setInterval(() => {
                [lightRight, lightLeft].forEach(l => l.classList.remove('hidden'));
                lightsColor(null, 'yellow', 'yellow');
                // console.log("A1 - światła włączone");
                setTimeout(() => {
                    [lightRight, lightLeft].forEach(l => l.classList.add('hidden'));
                    // console.log("A1 - światła wyłączone");
                }, 500);
            }, 1000);
            break;
        default:
            break;
    }
}

function lightsColor(topColor, rightColor, leftColor) {
    const lightTop = document.querySelector('.light-top');
    const lightRight = document.querySelector('.light-right');
    const lightLeft = document.querySelector('.light-left');

    const colorMap = {
        'yellow': '255, 240, 150',
        'red': '255, 0, 0' 
    };

    const config = [
        { element: lightTop, color: topColor },
        { element: lightRight, color: rightColor },
        { element: lightLeft, color: leftColor }
    ];

    config.forEach(({ element, color }) => {
        if (!element) return;

        if (color && colorMap[color]) {
            element.style.setProperty('--light-rgb', colorMap[color]);
        } else {
            element.style.removeProperty('--light-rgb');
        }
    });
}


(function () {
    const svg = document.getElementById('lightsSVG');
    const statusEl = document.getElementById('lightsMenuStatus');
    if (!svg) return;

    const items = [
        { label: 'Pc1', alarm: false },
        { label: 'Pc2', alarm: false },
        { label: 'L', alarm: false },
        { label: 'Tb1', alarm: false },
        { label: 'A1', alarm: true  },
    ];

    var menuVisible = false;
    var n = items.length;
    var cx = 100, cy = 100;
    var outerR = 90, innerR = 28;
    var sliceAngle = (2 * Math.PI) / n;
    var startOff = -Math.PI / 2 - sliceAngle / 2;

    function polarX(r, angle) { return cx + r * Math.cos(angle); }
    function polarY(r, angle) { return cy + r * Math.sin(angle); }

    function slicePath(idx, expand) {
        var a0 = startOff + idx * sliceAngle;
        var a1 = a0 + sliceAngle;
        var r = expand ? outerR * 1.08 : outerR;
        var x1 = polarX(innerR, a0), y1 = polarY(innerR, a0);
        var x2 = polarX(r, a0),      y2 = polarY(r, a0);
        var x3 = polarX(r, a1),      y3 = polarY(r, a1);
        var x4 = polarX(innerR, a1), y4 = polarY(innerR, a1);
        var large = sliceAngle > Math.PI ? 1 : 0;
        return [
            'M', x1, y1,
            'L', x2, y2,
            'A', r, r, 0, large, 1, x3, y3,
            'L', x4, y4,
            'A', innerR, innerR, 0, large, 0, x1, y1,
            'Z'
        ].join(' ');
    }

    function sliceFill(idx) {
        return items[idx].alarm ? '#7a2828' : '#1a1a1a';
    }

    function sliceFillHover(idx) {
        return items[idx].alarm ? '#c04040' : '#1a1a1a';
    }

    function svgEl(tag, attrs) {
        var el = document.createElementNS('http://www.w3.org/2000/svg', tag);
        for (var k in attrs) el.setAttribute(k, attrs[k]);
        return el;
    }

    function buildMenu() {
        while (svg.firstChild) svg.removeChild(svg.firstChild);
        if (!menuVisible) return;

        for (var i = 0; i < n; i++) {
            (function(idx) {
                var a0 = startOff + idx * sliceAngle;
                var a1 = a0 + sliceAngle;
                var midA = a0 + sliceAngle / 2;
                var lr = (innerR + outerR) / 2;

                var g = svgEl('g', {});

                var path = svgEl('path', {
                    'd': slicePath(idx, false),
                    'fill': sliceFill(idx),
                    'stroke': 'white',
                    'stroke-width': '0.5'
                });

                path.addEventListener('mouseover', function() {
                    path.setAttribute('d', slicePath(idx, true));
                    // path.setAttribute('fill', sliceFillHover(idx));
                    // if (statusEl) statusEl.textContent =
                    //     items[idx].label + ' — ' + items[idx].sub;
                });

                path.addEventListener('mouseout', function() {
                    path.setAttribute('d', slicePath(idx, false));
                    path.setAttribute('fill', sliceFill(idx));
                    if (statusEl) statusEl.textContent = '';
                });

                path.addEventListener('click', function(e) {
                    e.stopPropagation();
                    lights(items[idx].label)
                    menuVisible = false;
                    buildMenu();
                });

                path.addEventListener('touchend', function(e) {
                    e.preventDefault();
                    e.stopPropagation();
                    lights(items[idx].label)
                    menuVisible = false;
                    buildMenu();
                });

                g.appendChild(path);

                var lx = polarX(lr, midA);
                var ly = polarY(lr, midA);

                var tLabel = svgEl('text', {
                    'x': lx, 'y': ly,
                    'text-anchor': 'middle',
                    'font-family': 'Arial',
                    'font-size': '10',
                    'font-weight': 'bold',
                    'fill': items[idx].alarm ? '#f0a090' : 'white',
                    'pointer-events': 'none'
                });
                tLabel.textContent = items[idx].label;

                // var tSub = svgEl('text', {
                //     'x': lx, 'y': ly + 8,
                //     'text-anchor': 'middle',
                //     'font-family': 'monospace',
                //     'font-size': '7',
                //     'fill': items[idx].alarm ? '#a06050' : '#5a5640',
                //     'pointer-events': 'none'
                // });
                // tSub.textContent = items[idx].sub;

                g.appendChild(tLabel);
                // g.appendChild(tSub);
                svg.appendChild(g);
            })(i);
        }

        var outerRing = svgEl('circle', {
            'cx': cx, 'cy': cy, 'r': outerR,
            'fill': 'none', 'stroke': 'white', 'stroke-width': '0.5',
            'pointer-events': 'none'
        });
        svg.appendChild(outerRing);

        var centerBg = svgEl('circle', {
            'cx': cx, 'cy': cy, 'r': innerR,
            'fill': '#1a1a1a', 'stroke': 'white', 'stroke-width': '0.5',
            'style': 'cursor:pointer'
        });
        centerBg.addEventListener('click', function(e) {
            e.stopPropagation();
            menuVisible = false;
            buildMenu();
            // if (statusEl) statusEl.textContent = 'zamknięto';
        });
        centerBg.addEventListener('touchend', function(e) {
            e.preventDefault();
            e.stopPropagation();
            menuVisible = false;
            buildMenu();
        });
        svg.appendChild(centerBg);

        var xOff = innerR * 0.35;
        function xLine(x1, y1, x2, y2) {
            return svgEl('line', {
                'x1': cx + x1, 'y1': cy + y1,
                'x2': cx + x2, 'y2': cy + y2,
                'stroke': 'white', 'stroke-width': '1.5',
                'stroke-linecap': 'round', 'pointer-events': 'none'
            });
        }
        svg.appendChild(xLine(-xOff, -xOff,  xOff,  xOff));
        svg.appendChild(xLine( xOff, -xOff, -xOff,  xOff));
    }

    svg.addEventListener('click', function() {
        if (!menuVisible) { menuVisible = true; buildMenu(); }
    });

    svg.addEventListener('touchend', function(e) {
        e.preventDefault();
        if (!menuVisible) { menuVisible = true; buildMenu(); }
    });

    buildMenu();
})();


// 0 - undefined, 1 - forward, 2 - backward
function setTrainDirection(direction) {
    const trainDirection_main = document.querySelector('#trainDirection');
    const trainDirection_info_up = document.querySelector('.train_direction_up');
    const trainDirection_info_down = document.querySelector('.train_direction_down');
    let content;
    switch(direction) {
        case 1:
            content = '<i class="fa-solid fa-arrow-left"></i>';
            trainDirection_info_up.style.visibility = 'visible';
            trainDirection_info_down.style.visibility = 'hidden';
            break;
        case 2:
            content = '<i class="fa-solid fa-arrow-right"></i>';
            trainDirection_info_up.style.visibility = 'hidden';
            trainDirection_info_down.style.visibility = 'visible';
            break;
        default:
            content = '---';
            trainDirection_info_up.style.visibility = 'hidden';
            trainDirection_info_down.style.visibility = 'hidden';
            break;
    }

    trainDirection_main.innerHTML = content;
}

const doorSelectors = {
    front: '.front_doors',
    rear: '.rear_doors'
};

const doorStates = {
    front: { timeoutId: null, isGreen: false, isRed: false, isFirstRun: true, isVisible: false },
    rear: { timeoutId: null, isGreen: false, isRed: false, isFirstRun: true, isVisible: false }
};

let currentSimulationStatus = ''; 

function doorsSimulation(status) {
    currentSimulationStatus = status;

    const frontDoors = doorSelectors.front;
    const rearDoors = doorSelectors.rear;

    if (status === 'unlocked') {
        doorStates.front.isRed = false;
        doorStates.rear.isRed = false;

        doorStates.front.isFirstRun = true;
        doorStates.rear.isFirstRun = true;

        changeDoorsColor(frontDoors, 'rgb(255, 165, 0)'); 
        changeDoorsColor(rearDoors, 'rgb(255, 165, 0)'); 

        changeVisibility('.front_doors', true);
        changeVisibility('.rear_doors', true);
        
        doorStates.front.isVisible = true;
        doorStates.rear.isVisible = true;

        runDoorSimulationLoop('front');
        runDoorSimulationLoop('rear');
    } 
    else if (status === 'blocked') {
        handleBlockedState('front');
        handleBlockedState('rear');
    }
}

function runDoorSimulationLoop(door) {
    clearTimeout(doorStates[door].timeoutId);

    if (currentSimulationStatus !== 'unlocked') return;

    const selector = doorSelectors[door];
    
    let intervalTime;
    let checkFirstOpenChance = false;

    if (doorStates[door].isFirstRun) {
        intervalTime = 0;
        doorStates[door].isFirstRun = false;
        checkFirstOpenChance = true;
    } else {
        intervalTime = Math.random() * (10000 - 1000) + 1000;
    }

    doorStates[door].isGreen = false;

    doorStates[door].timeoutId = setTimeout(() => {
        if (currentSimulationStatus !== 'unlocked') return;

        if (checkFirstOpenChance && Math.random() < 0.5) {

            runDoorSimulationLoop(door);
            return;
        }

        changeDoorsColor(selector, 'rgb(15, 180, 0)'); 
        doorStates[door].isGreen = true;

        const openTime = Math.random() * (20000 - 8000) + 8000;

        doorStates[door].timeoutId = setTimeout(() => {
            changeDoorsColor(selector, 'rgb(255, 165, 0)'); 
            doorStates[door].isGreen = false;

            if (currentSimulationStatus === 'unlocked') {
                runDoorSimulationLoop(door);
            } else if (currentSimulationStatus === 'blocked') {
                doorStates[door].timeoutId = setTimeout(() => {
                    changeDoorsColor(selector, 'rgb(255, 0, 0)');
                    checkAndApplyGlobalBlock(door);
                }, 1000);
            }
        }, openTime);

    }, intervalTime);
}

function handleBlockedState(door) {
    const selector = doorSelectors[door];

    if (doorStates[door].isGreen) {
        return;
    } else {
        clearTimeout(doorStates[door].timeoutId);
        doorStates[door].timeoutId = setTimeout(() => {
            changeDoorsColor(selector, 'rgb(255, 0, 0)'); 
            checkAndApplyGlobalBlock(door);
        }, 1000);
    }
}

function checkAndApplyGlobalBlock(currentDoor) {
    doorStates[currentDoor].isRed = true;

    if (doorStates.front.isRed && doorStates.rear.isRed) {
        elf.doors = 'blocked';
        console.log(`drzwi zamkniete "${elf.doors}"`);
        // await delay(2000);
        // changeVisibility('.front_doors');
        // changeVisibility('.rear_doors');
        // zmiana widoczności po ruszeniu
    }
}


///////////////////////////// to będzie obsługiwane w pythonie (przy odczycie prędkości)

// let speedMonitor = null;

// speedMonitor = setInterval(() => {
//     elf.isTrainStopped();
//     console.log('speed monitor')
// }, 1000);

/////////////////////////////

const iconsData = {
    'battery': '#0fb400',
    'power': 'yellow',
    'ca': 'red',
    'breaks': 'red',
    'cruise_control': 'orange',
}

/**
 * Zaświecenie/zgaszenie ikonki
 * @param icon - nazwa ikony z data.icon
 * @param state - parametr określający widoczność false - niewidoczne, true - widoczne
*/
function toggleIcon(icon, state) {
    let element = document.querySelector(`[data-icon="${icon}"]`);

    let color = '';
    if (state) {
        color = iconsData[icon];
    }

    element.style.color = color;
    element.style.borderColor = color;
}

toggleIcon('battery', false)
toggleIcon('power', false)
toggleIcon('ca', false)
toggleIcon('breaks', false)
toggleIcon('cruise_control', false)
toggleIcon('wipers', false)
toggleIcon('windshield_washer', false)
toggleIcon('interior_lighting', false)
toggleIcon('cabin_light', false)
toggleIcon('microphone', false)

function getIconStatus(icon) {
    let element = document.querySelector(`[data-icon="${icon}"]`);
    let elementColor = element.style.color;
    if (elementColor == iconsData[icon]) {
        return true;
    }
    return false;
}

/**
 * Ustawia wartość wskazówki manometru
 * @param {string} needleId  'needle-red' lub 'needle-yellow'
 * @param {number} value     0..12 (bar)
*/
function setGaugeValue(needleId, value) {
    if (value < 0) value = 0;
    if (value > 12) value = 12;
    let angle = -150 + (value / 12) * 300;
    document.getElementById(needleId).setAttribute('transform', 'rotate(' + angle + ',120,120)');
}

setGaugeValue('needle-red', 5.0);
setGaugeValue('needle-yellow', 5.1);