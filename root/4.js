const colors4 = ['gold','greenyellow','pink','magenta','mediumaquamarine','orangered','lightgrey'];

let i = -1;
let interv;

function keyUpOrDown(event) {
    if (!event.ctrlKey || !event.shiftKey || !event.altKey || !event.getModifierState('AltGraph')) return;
    if (i >= 0) return;

    const sect = document.createElement('section');
    sect.textContent = '';
    document.getElementsByClassName('part')[1].append(sect);

    i = 0;
    interv = setInterval(() => {
        const p = document.createElement('p');
        p.textContent = '​ '.repeat(Math.floor(Math.random()*35)*4) + '4';
        p.style.color = colors4[Math.floor(Math.random()*colors4.length)];
        sect.append(p);
        mainwrap.scrollTo({
            top: mainwrap.scrollHeight,
            behavior: 'smooth'
        });
        i++;
        if (i >= 100) {
            i = -1;
            clearInterval(interv);
        }
    }, 50);
}

document.addEventListener('keyup', (event) => keyUpOrDown(event));
document.addEventListener('keydown', (event) => keyUpOrDown(event));