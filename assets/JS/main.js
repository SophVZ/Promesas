const btnEjecutar=document.getElementById('btn-ejecutar')

function ejecutarTodo(){
//Ejercicio 1
console.log('Ejercicio 1')
class Persona {
    constructor(nombre, apellido, edad, ciudad){
        this.nombre=nombre;
        this.apellido=apellido;
        this.edad=edad;
        this.ciudad=ciudad;
    }
}

const solicitarPersona=()=>{
    console.log('creando promesa')
    return new Promise((resolve)=>{
        console.log('registrando promesa')
        setTimeout(()=>{
            const nuevaPersona= new Persona("Mario", "Bros", 30, "Mushroom kingdom")
            resolve(nuevaPersona)
        },2000)
        console.log('esperando respuesta')
    })
}

solicitarPersona().then((persona)=>{
    console.log('RESPUESTA', persona)
})

//Ejercicio 2, tiene un setTimeout para salir después del ejercicio 1
const horaSistema=()=>{
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log('Ejercicio 2');
            const ahora= new Date();
            const segundos=ahora.getSeconds();
            const horaActual=ahora.toLocaleTimeString();
            if ((segundos>30 && segundos%2===0) || (segundos<=30 && segundos%2!==0)){
                resolve(horaActual)
            } else {
                reject(`error, segundos: ${segundos}`)
            }
        },5000)
    })
}
horaSistema()
    .then((mensaje)=>console.log(mensaje))
    .catch((error)=>console.log(error))

//Ejercicio 3
const promesaPesada=()=>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            console.log('Ejercicio 3')
            console.log('creando promesa')
            
            let suma=0
            for(let i=0; i<500000000; i++){
                suma +=i
            }
            console.log('registrando promesa')
            console.log('esperando respuesta')
            resolve('Listo')
        },8000)
    })
}

promesaPesada().then((mensaje)=>{
    console.log(`RESPUESTA: ${mensaje}`)
    }
)

}

btnEjecutar.addEventListener('click', ejecutarTodo)