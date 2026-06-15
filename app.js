console.log("Hello world");

//variable
const x = "Hola";
let y = 0;
console.log(x);
console.log(y);
y = 1;
const z = y * x;
console.log(x);
console.log(y);
console.log(z);

//objetos
const persona = {
    nombre: "Sara",
    edad: 18,
    saludar: function () {
        console.log("Hola, mi nombre es " + this.nombre);
    },
    apellidos: null
}

console.log(persona);
console.log(persona.nombre);
console.log(persona.apellidos);

const boleto = {
    folio: "12345",
    precio: 100,
    gandor: true
}

const boleto2 = {
    folio: "12345",
    precio: 100,
    gandor: true
}


if (boleto.ganador) {
    console.log("Felicidades, eres el ganador");
}
else {
    console.log("Lo siento, no eres eres el ganador");
}

//Arreglos

const numeros = [
    1, 2, 3, 4
];
console.log(numeros);
console.log(numeros[3]);
numeros[3] = 10;
console.log(numeros);
const numerosMulti = numeros.map(
    (numx) => {
        console.log(numx);
        return numx * 2;
    }
)
console.log(numerosMulti);

//Arreglos de objetos

const personas = [
    {
        nombre: "Sara",
        edad: 18,
        apellidos: "Tabarez"
    },
    {
        nombre: "Gali",
        edad: 18,
        apellidos: "Osorio"
    },
    {
        nombre: "Patricia",
        edad: 64,
        apellidos: "Sotelo"
    }
];

const tarjetas = personas.map(
    (obj) => {
        const tarjeta = `<div class="tarjeta>
                        <h2>${obj.nombre} ${obj.apellidos}</h2>
                        <p> Edad: ${obj.edad}</p>
                        <p>Mayor de edad: ${obj.edad >17 ? "Si" : "No"}
                        </div>`;
         return tarjeta;
         }
    )

    console.log(tarjetas.join(""));