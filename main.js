import PruebaCajero from "./PruebaCajero.js";


const cj = new PruebaCajero(1234, 80000);

console.log("saldo actual", cj.saldo   );
//cj.setSaldo(2000);
cj.saldo = 10000;

console.log("saldo actual despues del depocito", cj.saldo  );