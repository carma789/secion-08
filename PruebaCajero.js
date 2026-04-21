export default class PruebaCajero {

#saldo = 0;
#pin;

    constructor(pin, saldo ) {
        this.saldo = saldo;
    }
//clausula de validacion

dispensardinero(montoAretirar){
    if (montoAretirar > this.#saldo) {
        throw new Error("Fondos insufucientes"); 
    }
    //restar
this.#saldo = this.#saldo - montoAretirar


return montoAretirar

}
//isNaN es si es un numero tiene que ser numerico
set saldo(monto) {
   // if (isNaN (monto)) {
        //throw new Error("Debe ingresar datos numericos");
        
   // }
    this.#saldo = this.#saldo + monto

}


get saldo () {
    return this.#saldo;
}

}