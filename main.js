CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ÄÖÅäöå"
TARGET_TIME = new Date(2025, 11, 28, 16, 0, 0).getTime();
TEXT_FUN_WIDTH = 4;

// Globals
var counterElement;
var textElement;

function random(seed)
{
    let x = Math.sin(seed) * 12345;
    return x - Math.floor(x);
}

function randChar()
{
    return CHARSET[Math.floor(Math.random()*(CHARSET.length-1))];
}

function counterfun()
{
    var now = new Date();
    var till = Math.max(TARGET_TIME - now.valueOf(), 0);
    var t =[];
    t[0] = Math.floor(till/86400000).toString(); // päivät
    t[1] = Math.floor((till%86400000)/3600000).toString(); // tunnit
    t[2] = Math.floor((till%3600000)/60000).toString(); // minuutit
    let totalseconds = Math.floor(till/1000);
    t[3] = (totalseconds%60).toString(); // sekuntit
    t[4] = Math.floor((till%1000)).toString(); // millisekuntit

    // Lisätään etunollat jos tarvii
    for (j = 0; j < t.length; ++j){
        if (t[j].length == 1){
            t[j] = "0"+t[j];
        }
    }
    if (t[4].length == 2) t[4] = "0"+t[4];

    counterElement.innerHTML = t[0] + ":" + t[1] + ":" + t[2] + ":" + t[3] + ":" + t[4];

    return totalseconds
}

var slotsRunning=true;
var slotElements;
var slotSymbolPrototypes;
var slotSymbols = [];
const slotSymbolSrcs = [
    "img/slotmachine-icon-0.png",
    "img/slotmachine-icon-1.png",
    "img/slotmachine-icon-2.png",
]
function createIconElement(h)
{
    let icon = slotSymbolPrototypes[Math.floor(Math.random()*slotSymbolPrototypes.length)].cloneNode();
    let hpos = 100 * h;
    icon.style.top = "" + hpos + "%";
    icon.hpos = hpos;
    return icon;
}
function initSlots()
{
    slotSymbolPrototypes = slotSymbolSrcs.map((s, i) => {
        let elem = document.createElement('img');
        elem.src = s;
        elem.classList.add("slotmachine-icon");
        elem.setAttribute("value", i);
        return elem;
    });

    slotElements = document.getElementsByClassName("slotmachine-slot")
    for (let i = 0; i < slotElements.length; ++i)
    {
        let parent = slotElements[i];
        slotSymbols.push([]);
        for (let h = -1; h <= 1; ++h)
        {
            let icon = createIconElement(h);
            parent.appendChild(icon);
            slotSymbols[i].push(icon);
        }
    }
}
function slotfun()
{
    let speed = 0.0;
    for (let i = 0; i < slotElements.length; ++i)
    {
        if (slotsRunning) {
            speed = 8.0;
        } else {
            speed = -slotSymbols[i][1].hpos / 100.0 * 8.0;
        }

        let parent = slotElements[i];
        let reorder = false;
        slotSymbols[i].forEach(icon => {
            icon.hpos += speed;
            icon.style.top = "" + icon.hpos + "%";
            if (icon.hpos >= 200)
                reorder = true;
        });

        if (reorder) {
            let symbols = slotSymbols[i]
            symbols[2].remove();
            symbols[2] = symbols[1];
            symbols[1] = symbols[0];
            let new_icon = createIconElement(-1);
            symbols[0] = new_icon;
            parent.appendChild(new_icon);
        }
    }

}



function tick()
{
    let totalseconds = counterfun();
    slotfun();
    window.requestAnimationFrame(tick);
}

function main()
{
    document.getElementById("clickme").remove();
    //document.getElementById("container").style.visibility = "visible";
    document.getElementById("music").play();
    counterElement = document.getElementById("counter");
    textElement = document.getElementById("filler_text");
    initSlots();
    tick();
}