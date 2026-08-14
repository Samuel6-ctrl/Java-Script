console.log("hola mundo");

const familia = [
  {
    nombre: "María",
    parentesco: "madre",
    edad: 45,
    hobby: "leer"
  },
  {
    nombre: "Carlos",
    parentesco: "padre",
    edad: 48,
    hobby: "cocinar",
    trabajo: "ingeniero"
  },
  {
    nombre: "Lucía",
    parentesco: "hermana",
    edad: 22,
    hobby: "dibujar"
  },
  {
    nombre: "Pedro",
    parentesco: "hermano",
    edad: 19,
    hobby: "jugar videojuegos"
  },
  {
    nombre: "Sofía",
    parentesco: "abuela",
    edad: 68,
    hobby: "tejer"
  }
];

console.log(familia);
console.log("edad de la madre: " + familia[1].edad);
console.log("hobby del hermano: " + familia[3].hobby);
console.log("trabajo del padre: " + familia[1].trabajo);
console.log("edad de la abuela: " + familia[4].edad);
console.log("hobby de la hermana: " + familia[2].hobby); 