//jean salas - bootcamp tecsup

//menu de la cafteria
const menu = ["americano", "cappuccino", "mokaccino", "capuchino" ];
//quien recibe el pedido del cliente?
function recibePedido(producto){
    return new Promise((resolve, reject) => {
        //cuanto se tarda en hacer el pedido?
        setTimeout(() => {
            //esta el producot?
            if(menu.includes(producto)){
                resolve(`pedido recivido: ${producto}`);
            }else{
                reject(`no tenemos ${producto}`);
            }
        }, 5000);
    });
}
//una vez creado la promesa hacemos uso del async await y del famoso then -> pero vamos a preparar el cafe
function prepararCoffee(mensaje){
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            //cual es el nombre del prondut
            const producto = mensaje.split("")[1];
            //si falla?
            const fallo = Math.random();
            if(fallo < 0.2)
            {
                reject("la maquina se rompio");
            }else{
                resolve(`cofee listo!!!!: ${producto}`);
            }
        }, 3000);
    });
}
//hacemos el pedido
async function hacerPedido(producto){
    try{
        const pedidoRecibido = await recibePedido(producto);

        //prepara cafe
        const cafeListo = await prepararCoffee(pedidoRecibido);
        //entrega el pedido
        console.log(`Entregado: ${cafeListo}`);

        //nuevo pedido
        //hacerPedido("latte");
    }catch(err){
        console.log(err);
    }
}
//pedidos
console.log("Abriendo cafeteria!!!!!!!");
console.log("quiero un americano");
hacerPedido("americano");
console.log("quiero chocolate");
hacerPedido("chocolate");

console.log("quiero un mokaccino");
hacerPedido("mokaccino");

console.log("quiero un capuchino");
hacerPedido("capuchino");
