let input = document.getElementById("input");
let box = document.getElementById("box");




function kk() {
        box.innerHTML=`<h2>سعر البطيخه ${ Math.round((((input.value-5.5)/2.8722813232690143)*116.25900594)+237.97619047619028)} جنيه</h2>`
}

