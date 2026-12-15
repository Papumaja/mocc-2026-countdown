CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789ÄÖÅäöå"
TARGET_TIME = new Date(2026, 11, 28, 16, 0, 0).getTime();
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

    counterElement.innerHTML = t[0] + ":" + t[1] + ":" + t[2] + ":" + t[3];

    return totalseconds
}

function tick()
{
    let totalseconds = counterfun();
    slotfun();
    window.requestAnimationFrame(tick);
}

function onClickStart() {
    document.getElementById("clickme").remove();
    document.getElementById("music").play();
}

function main()
{
    //document.getElementById("container").style.visibility = "visible";
    counterElement = document.getElementById("counter");
    textElement = document.getElementById("filler_text");
    initSlots();
    initCards();
    initBillboards();
    tick();
}