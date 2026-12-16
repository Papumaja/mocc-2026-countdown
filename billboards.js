
function initBillboards()
{
    let animationDuration = 10;
    let billBoardSrcs = [
        'img/billboard-0.png',
        'img/billboard-1.png',
        'img/billboard-5.png',
        'img/billboard-2.png',
        'img/billboard-4.png',
        'img/billboard-3.png',
    ];
    function createBillboard(spawn_idx, img_idx, direction)
    {
        let elem = document.createElement('img');
        elem.src = billBoardSrcs[img_idx];
        elem.classList.add('billboard');
        elem.style.animationDuration = animationDuration + "s";
        elem.style.animationDelay = animationDuration / billBoardSrcs.length * spawn_idx + "s";
        elem.style.animationDirection = direction;
        return elem;
    }
    let billBoardContainerRight = document.getElementById("BILLBOARDS");
    let billBoardContainerLeft = document.getElementById("BILLBOARDS2");
    for (let i = 0; i < billBoardSrcs.length; ++i) {
        billBoardContainerRight.appendChild(createBillboard(i, i, 'normal'));
        billBoardContainerLeft.appendChild(createBillboard(billBoardSrcs.length - 1 - i, i, 'reverse'));
    };
}