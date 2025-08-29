const pi = 3.14;

let shape = prompt("شکل بتاۂ و (circle, rectangle, or triangle):").toLowerCase();

if (shape === "circle") {
    let radius = parseFloat(prompt("داہرہ کا ريڈيس بتاو نا"));
    let area = pi * radius * radius;
    alert(`دايہرے کا ريڈيس ${area.toFixed(2)} square units ہۓ.`);
} else if (shape === "rectangle") {
    let length = parseFloat(prompt("يار ريکٹينگل کی لمبايی کون بتايے گا:"));
    let width = parseFloat(prompt("ريکٹينگل کی چوڈاہی ميرا باب بتايے گا:"));
    let area = length * width;
    alert(`ريکٹينگل کا زاويہ يہ ${area.toFixed(2)} square units ہۓ.`);
} else if (shape === "triangle") {
    let base = parseFloat(prompt("تکوون کی بيس پتا کروں:"));
    let height = parseFloat(prompt("تکوون کی لمبای تو بتانا "));
    let area = (base * height) / 2;
    alert(`تکوون کی چوڑاہی يہ ${area.toFixed(2)} square units ہۓ`);
} else {
    alert("او جا تجہے کچہہ پتا ہی نہيں ہۓ.");
}