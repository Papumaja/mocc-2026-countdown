const PullState = {
    STOPPED: 0,
    RUNNING: 1,
}
var pullState = PullState.STOPPED;
var slotsRunning= [];
var slotElements;
var slotSymbolPrototypes;
var slotSymbols = [];
var payoutCoinEffectContainerElement;
var slotmachineTipElement;
var coinEffectPrototype;
var pullAnimationFrames;
var topLightsElement;
const slotSymbolSrcs = [
    "img/slotmachine-icon-0.png",
    "img/slotmachine-icon-1.png",
    "img/slotmachine-icon-2.png",
]

const MONEY_DIGITS = 19;
const BET_DIGITS = 6;
// Gameplay variables
var gameState = {
    money: 1200,
    bet: 10,
    committedBet: 0
};

// Audio players
var sfxData = {
    pullSfx: document.createElement('audio'),
    spinSfx: document.createElement('audio'),
    clickSfx: document.createElement('audio'),
    payoutSfx: document.createElement('audio')
}

function initSfx() {
    sfxData.pullSfx.src = "sfx/lever.ogg";
    sfxData.spinSfx.src = "sfx/spin.ogg";
    sfxData.clickSfx.src = "sfx/click.ogg";
    sfxData.payoutSfx.src = "sfx/payout.ogg";
    Object.keys(sfxData).forEach(e => {
        sfxData[e].controls = false;
        sfxData[e].autoplay = false;
        sfxData[e].loop = false;
        sfxData[e].load();
        document.body.appendChild(sfxData[e]);
    })
    sfxData.spinSfx.loop = true;
}

// Hacky function just to replay a css animation on trigger
function replayAnimatedElement(element, animationName=null, duration=null)
{
    let previous = element.style.animationName;
    function reset() {
        element.getAnimations().forEach(a => {
            if (a.effect instanceof KeyframeEffect) {
                a.cancel();
                a.play();
            }
        });
    }
    element.style.animationName = "";
    reset();

    if (animationName) {
        element.style.animationName = animationName;
    } else {
        element.style.animationName = previous;
    }
    if (duration) {
        element.style.animationDuration = duration;
    }
    element.style.animationPlayState = 'running';
    reset();
}


function addMoney(amount)
{
    gameState.money += amount;
    let moneyStr = "" + gameState.money;
    let moneyFill = "";
    while (moneyStr.length + moneyFill.length < MONEY_DIGITS)
        moneyFill += "0";
    let moneySpan = document.getElementById("money");
    let moneyFillSpan = document.getElementById("money-fill");
    moneySpan.textContent = moneyStr;
    moneyFillSpan.textContent = moneyFill;

    // Damage numbers effect on winning or losing
    if (amount != 0){
        let damageEffect = document.createElement('div');
        damageEffect.classList.add("money-damage-effect");
        if (amount > 0) {
            damageEffect.innerText = "+" + amount;
            damageEffect.style.color = "#0de70d"
        } else {
            damageEffect.innerHTML = "" + amount;
            damageEffect.style.color = "#db3c0c"
        }
        moneySpan.appendChild(damageEffect);
        window.setTimeout(()=>{damageEffect.remove()}, 1000);
    }

    // Money color based on health
    if (gameState.money <= 0)
    {
        moneySpan.style.backgroundColor = "#822"
    } else {
        moneySpan.style.backgroundColor = "#282"
    }
}

function addBet(amount)
{
    function scaleBet(base, currentBet)
    {
        let c = Math.floor(currentBet / 20) + 1;
        return base * c;
    }
    gameState.bet += scaleBet(amount, gameState.bet);
    if (gameState.bet < 0)
        gameState.bet = 0;
    if (gameState.bet > gameState.money)
        gameState.bet = gameState.money;
    let betStr = "" + gameState.bet;
    let betFill = "";
    while (betStr.length + betFill.length < BET_DIGITS)
        betFill += "0";
    let betSpan = document.getElementById("bet");
    let betFillSpan = document.getElementById("bet-fill");
    betSpan.textContent = betStr;
    betFillSpan.textContent = betFill;
}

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
    pullAnimationFrames = document.getElementsByClassName("slotmachine-pull-frame");
    payoutCoinEffectContainerElement = document.getElementById("payouteffect-container");
    topLightsElement = document.getElementById("slotmachine-top-lights");

    // Create slot symbol prototypes
    slotSymbolPrototypes = slotSymbolSrcs.map((s, i) => {
        let elem = document.createElement('img');
        elem.src = s;
        elem.classList.add("slotmachine-icon");
        elem.setAttribute("value", i);
        return elem;
    });

    // Create coin protoype
    coinEffectPrototype = document.createElement('img');
    coinEffectPrototype.src = "img/coin.png";
    coinEffectPrototype.classList.add("payout-effect-coin"); // CSS animations attach to this

    slotElements = document.getElementsByClassName("slotmachine-slot")
    for (let i = 0; i < slotElements.length; ++i)
    {
        let parent = slotElements[i];
        // Create 3 icons in each slot (1 visible, one above, one below)
        slotSymbols.push([]);
        for (let h = -1; h <= 1; ++h)
        {
            let icon = createIconElement(h);
            parent.appendChild(icon);
            slotSymbols[i].push(icon);
        }

        // Initialize each slot's running flag
        slotsRunning.push(false);
    }

    slotmachineTipElement = document.getElementById("slotmachine-tip")

    addMoney(0);
    addBet(0);
    initSfx();
}

function slotfun()
{
    let speed = 0.0;
    for (let i = 0; i < slotElements.length; ++i)
    {
        if (slotsRunning[i]) {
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

function pullHandleAnimation()
{
    // Play handle animation
    function playFrame(i, dir)
    {
        if (i >= pullAnimationFrames.length)
        {
            // Switch direction
            setTimeout(playFrame, 100, i - 2, -1);
            return;
        } else if (i < 0)
        {
            return;
        }

        pullAnimationFrames[i].style.opacity = 1.0;
        let last_i = i - dir;
        if (last_i >= 0 && last_i < pullAnimationFrames.length) {
            pullAnimationFrames[last_i].style.opacity = 0.0;
        }
        setTimeout(playFrame, 60, i + dir, dir);
    }

    playFrame(0, 1);
}

function payoutAnimation()
{
    // Spawn bunch of coins
    for (let i = 0; i < 10; ++i)
    {
        let x = 10 + Math.random()*70;
        let new_coin = coinEffectPrototype.cloneNode();
        new_coin.style.left = "" + x + "%";
        new_coin.style.animationDelay = "" + Math.random()*3000 + "ms";
        new_coin.style.rotate = "" + Math.random()*360 + "deg";
        payoutCoinEffectContainerElement.appendChild(new_coin);
        window.setTimeout(o => {new_coin.remove()}, 4000);
    }
    // Flicker the lights
    replayAnimatedElement(topLightsElement, 'flicker', '2s');
}

function handleWin()
{
    addMoney(gameState.committedBet * 5);
    payoutAnimation();
}

function stopSlot(i)
{
    slotsRunning[i] = false;
    if (slotsRunning.every(v => {return !v;}))
    {
        pullState = PullState.STOPPED;
        for (let i = 0; i < pullAnimationFrames.length; ++i)
        {
            pullAnimationFrames[i].style.animationPlayState = "paused";
        }

        // Check if all symbols are same
        if (slotSymbols.every(v => {
            return v[1].getAttribute("value") == slotSymbols[0][1].getAttribute("value")
        }))
        {
            handleWin()
            // SFX
            sfxData.payoutSfx.play();
        }
        // SFX
        sfxData.spinSfx.pause();
    }

    // SFX
    if (sfxData.clickSfx.currentTime > 0 && !sfxData.clickSfx.ended)
    {
        sfxData.clickSfx.currentTime = 0;
    } else {
        sfxData.clickSfx.play();
    }
}

// Callback for pulling the handle
function handlePull()
{
    slotmachineTipElement.style.visibility = 'hidden';

    if (pullState != PullState.STOPPED)
        return;

    if (gameState.money >= gameState.bet)
    {
        pullState = PullState.RUNNING
        // Transaction
        gameState.committedBet = gameState.bet;
        addMoney(-gameState.committedBet);

        // Animations
        pullHandleAnimation();
        replayAnimatedElement(topLightsElement, 'flash', '0.5s');

        // SFX
        sfxData.pullSfx.play();
        window.setTimeout(()=>{sfxData.spinSfx.play();}, 200);

        // Start all slots and stop them at some random time later
        slotsRunning = slotsRunning.map((v, i) => {
            window.setTimeout(o => {stopSlot(i)}, (Math.random()*2.0 + 2.0)*1000);
            return true;
        })
    }
}