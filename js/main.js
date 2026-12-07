let NombreUsuario = prompt("Hola! Cual es tu nombre?");
console.log(NombreUsuario);


let AnioDeNacimiento = parseInt(prompt ("En que anio naciste?"));
console.log(AnioDeNacimiento);


const Nacionalidad = prompt("Cual es tu nacionalidad?");
console.log(Nacionalidad);


const AnioActual = 2026;    
let Edad = AnioActual - AnioDeNacimiento;  

const MensajeFinal = "Hola " + NombreUsuario + ", tienes " + Edad + " años y tu nacionalidad es " + Nacionalidad + ".";
console.log(MensajeFinal);
alert(MensajeFinal);


