
const hero = document.querySelector('.hero');

const ruby = document.querySelector('.ruby');
const emerald = document.querySelector('.emerald');
const sapphire = document.querySelector('.sapphire');

ruby.addEventListener('mouseenter', () => {
    hero.style.backgroundImage = "url('ruby.jpg')";
});
emerald.addEventListener('mouseenter', () => {
    hero.style.backgroundImage = "url('emerald.jpg')";
});
sapphire.addEventListener('mouseenter', () => {
    hero.style.backgroundImage = "url('sapphire.jpg')";
});

[ruby, emerald, sapphire].forEach(el =>
    el.addEventListener('mouseleave', () => {
        hero.style.backgroundImage = "url('cutting.jpg')";
    })
);
