
function initBillboards()
{
    let animationDuration = 10;
    let billBoardSrcs = [
        'img/billboard-0.png',
        'img/billboard-1.png',
        'img/billboard-2.png',
        'img/billboard-3.png',
        'img/billboard-4.png',
        'img/billboard-5.png',
    ];
    let billBoardContainer = document.getElementById("BILLBOARDS");
    let billBoardContainer2 = document.getElementById("BILLBOARDS2");
    billBoardSrcs.forEach((src, i) => {
        let elem = document.createElement('img');
        elem.src = src;
        elem.classList.add('billboard');
        elem.style.animationDuration = animationDuration + "s";
        elem.style.animationDelay = animationDuration / billBoardSrcs.length * i + "s";
        billBoardContainer.appendChild(elem);

        let elem2 = elem.cloneNode();
        elem2.style.animationDirection = 'reverse';
        billBoardContainer2.appendChild(elem2);
    });
}