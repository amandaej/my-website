function myFunction() {
  document.getElementById("demo").innerHTML = "Hello World";
}
function skiftBaggrund() {
  document.body.style.backgroundColor = "rgb(" + Math.random() * 255 + "," + Math.random() * 255 + "," + Math.random() * 255 + ")";
}
function visEllerSkjul() {
  const afsnit = document.getElementById("mitAfsnit");

  if (afsnit.style.display === "none") {
    afsnit.style.display = "block";
  } else {
    afsnit.style.display = "none";
  }
}
let count = 0;

function tælOp() {
  count++;
  document.getElementById("tæller").innerText = count;
}

function tælNed() {
  count--;
  document.getElementById("tæller").innerText = count;
}
function tælTegn() {
  const tekst = document.getElementById("inputTegn").value;
  const antal = tekst.length;
  document.getElementById("tegnAntal").innerText = antal;
}
function visTekst() {
  const tekst = document.getElementById("mitInput").value;
  document.getElementById("output").innerText = tekst;
}