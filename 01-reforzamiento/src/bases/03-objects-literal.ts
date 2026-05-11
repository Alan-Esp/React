interface person {
    firstName: string;
    lastname: string;
    age: number;
    email: string;
    address?: Address;

    }

interface Address{
    street: string;
    city: string;
}

const ironman : person = {   
    firstName: 'Tony',
    lastname: 'Stark',
    age: 45,
    email: 'tony.stark@example.com',
    address: {
        street: '10880 Malibu Point',
        city: 'Malibu'
    }
};



//! const spiderMan = ironman; esto no es correcto, porque se asigna la referencia del objeto, no una copia del mismo 


console.log(ironman); // { firstName: 'Tony', lastname: 'Stark', age: 45, email: '





// const spiderMan = { ...ironman }; // Esto es correcto, porque se crea una copia del objeto utilizando el operador spread

//const spiderMan = structuredClone(ironman); // Esto es correcto, porque se crea una copia del objeto utilizando la función structuredClone 
//
//spiderMan.firstName = 'Peter';
//spiderMan.lastname = 'Parker';
//spiderMan.age = 18;
//spiderMan.address!.city = 'New York';
//
//
//console.log(spiderMan, ironman); // { firstName: 'Peter', lastname: 'Parker', age: 45, email: '


//*USANDO F2 PARA RENOMBRAR PROPIEDADES EN TODO EL PROYECTO



