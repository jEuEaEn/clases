class carro{

    constructor(marca,color,ruedas){

        this.nombre = nombre;
        this.marca = marca;
        this.color = color;
        this.ruedas = ruedas;

    }

    mostrar(){

        console.log("marca de carro: " + this.marca +", color: " + this.color + ", ruedas: " + this.ruedas)

    }

}

let carro1 = new carro("ferrary", "rojo", "blandas")
let carro2 = new carro("Samsung", "gris", "medianas")
let carro3 = new carro("tesla", "blanco", "duroas")

console.log("carro1: ",carro1)
console.log("carro2: ",carro2)
console.log("carro3: ",carro3)