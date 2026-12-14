const prompt = require("prompt-sync")({ sigint: true });

let a = Number(prompt("Masukkan Angka: "));

if (a % 2 === 0) {

    console.log("Genap");
} else {

    console.log("Ganjil");
}
