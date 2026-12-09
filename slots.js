const PullState = {
    STOPPED: 0,
    RUNNING: 1,
}
var pullState = PullState.STOPPED;
var slotsRunning= [];
var slotElements;
var slotSymbolPrototypes;
var slotSymbols = [];
var pullAnimationFrames;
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
    pullAnimationFrames = document.getElementsByClassName("slotmachine-pull-frame");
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
    }
}

// Callback for pulling the handle
function handlePull()
{
    if (pullState == PullState.STOPPED)
    {
        pullState = PullState.RUNNING
        pullHandleAnimation();

        // Start all slots and stop them at some random time later
        slotsRunning = slotsRunning.map((v, i) => {
            window.setTimeout(o => {stopSlot(i)}, (Math.random()*2.0 + 1.0)*1000);
            return true;
        })
    }
}