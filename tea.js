let cards = document.querySelector('.cards')

let pics = ['osaka-canal.jpg', "osaka.jpeg", "osaka-summer.jpg", "meow.gif"]
let texts = ['Osaka, Japan', 'untitled']

for (let i = 0; i < pics.length; i+=1) {
    let img = document.createElement('img');
    img.src = pics[i]

    let text = document.createElement('p')
    text.className = 'text'
    text.innerHTML = texts[i]

    let card = document.createElement('div')
    card.className = 'card'

    card.appendChild(img)
    card.appendChild(text)

    cards.appendChild(card)
}