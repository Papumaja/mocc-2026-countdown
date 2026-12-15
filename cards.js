var bgEffectsParent;

var cardFrontPrototypes = [];
var cardBackPrototype;

var cashFrontPrototypes = [];
var cashBackPrototypes = [];

function cardProtoFromImgSrc(src, cls)
{
    let elem = document.createElement('img');
    elem.src = src;
    elem.classList.add(cls);
    return elem;
}

function initCards() {
    bgEffectsParent = document.getElementById('BGEFFECTS');

    cardBackPrototype = cardProtoFromImgSrc('img/card-back.png', 'effect-card-back');
    cardFrontSrcs = [
        'img/card-spade-ace.png',
        'img/card-heart-jack.png',
        'img/card-club-6.png',
        'img/card-joker.png',
        'img/card-diamond-7.png'
    ];
    cardFrontPrototypes = cardFrontSrcs.map(src => {
        return cardProtoFromImgSrc(src, 'effect-card-front');
    });

    cashBackSrcs = [
        'img/markka-back-50.png',
        'img/markka-back-100.png',
    ]
    cashFrontSrcs = [
        'img/markka-front-50.png',
        'img/markka-front-100.png',
    ]
    cashBackPrototypes = cashBackSrcs.map(src => {
        return cardProtoFromImgSrc(src, 'effect-card-back')
    })
    cashFrontPrototypes = cashFrontSrcs.map(src => {
        return cardProtoFromImgSrc(src, 'effect-card-front')
    })

    // Cash
    for (let i = 0; i < 10; ++i)
    {
        let j = i % cashFrontPrototypes.length;
        let front = cashFrontPrototypes[j];
        let back = cashBackPrototypes[j];
        spawnCard(front, back, 10);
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