var bgEffectsParent;

var cardFrontPrototypes = [];
var cardBackPrototype;

var cashFrontPrototype;
var cashBackPrototype;

function initCards() {
    bgEffectsParent = document.getElementById('BGEFFECTS');

    cardBackPrototype = document.createElement('img');
    cardBackPrototype.src = 'img/card-back.png';
    cardBackPrototype.classList.add("effect-card-back");
    cardFrontSrcs = [
        'img/card-spade-ace.png',
        'img/card-heart-jack.png',
        'img/card-club-6.png',
        'img/card-joker.png',
        'img/card-diamond-7.png'
    ];
    cardFrontPrototypes = cardFrontSrcs.map(src => {
        let elem = document.createElement('img');
        elem.src = src;
        elem.classList.add("effect-card-front");
        return elem;
    });

    cashBackPrototype = cardBackPrototype.cloneNode();
    cashBackPrototype.src = 'img/cash-back.png';
    cashFrontPrototype = cardFrontPrototypes[0].cloneNode();
    cashFrontPrototype.src = 'img/cash-front.png';

    // Cash
    for (let i = 0; i < 10; ++i)
    {
        let front = cashFrontPrototype;
        let back = cashBackPrototype;
        spawnCard(front, back, 5);
    }

    // Playing cards
    for (let i = 0; i < cardFrontPrototypes.length * 3; ++i)
    {
        let front = cardFrontPrototypes[i % cardFrontPrototypes.length];
        let back = cardBackPrototype;
        spawnCard(front, back, 10);
    }

}

function spawnCard(prototypeFront, prototypeBack, width) {
    let x = Math.random()*120 - 20;
    let y = Math.random()*-100 - 50;

    let fallEffect = document.createElement('div');
    fallEffect.classList.add('effect-card-fall');
    fallEffect.style.animationDuration = 4 + Math.random() * 10 + 's';
    fallEffect.style.width = "" + width + "%"
    let turnEffect = document.createElement('div');
    turnEffect.classList.add('effect-card-turn');
    turnEffect.style.animationDuration = 4 + Math.random() * 2 + 's';
    let cardDiv = document.createElement('div');
    cardDiv.classList.add('effect-card');
    let flipDuration = 4 + Math.random() * 3 + 's'; // Need to match 2 animations to this
    cardDiv.style.animationDuration = flipDuration;
    let cardBack = prototypeBack.cloneNode();
    let cardFront = prototypeFront.cloneNode(); 
    cardFront.style.animationDuration = flipDuration;

    fallEffect.appendChild(turnEffect);
    turnEffect.appendChild(cardDiv);
    cardDiv.appendChild(cardBack);
    cardDiv.appendChild(cardFront);
    bgEffectsParent.appendChild(fallEffect);

    fallEffect.style.left = "" + x + "%";
    fallEffect.style.top = "" + y + "%";
}