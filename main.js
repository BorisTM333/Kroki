let celKrokow = 10000;
let kroki = 0;
const krokiRano = 3500;
const krokiPoludnie = 2800;
const krokiWieczor = 4200;

kroki += krokiRano;
kroki += krokiPoludnie;
kroki += krokiWieczor;

let procentCelu = (kroki / celKrokow) * 100;

let nowyCel = celKrokow;
if (kroki > celKrokow) {
    nowyCel *= 1.1;
}

console.log("Kroki: "+ kroki);
console.log("Procent zrobionych kroków: "+ procentCelu.toFixed(0)+ "%");
if (kroki > celKrokow) {
    console.log("Nowy cel na jutro: "+ Math.round(nowyCel)+ " kroków");
} else {
    console.log("Cel nie został przekroczony. Cel na jutro pozostaje: "+ celKrokow +" kroków");
}