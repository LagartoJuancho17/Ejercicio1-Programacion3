/*
Ejercicios

Consejos:
1. Para mostrar el resultado de cada ejercicio, escribí un console.log con el formato: console.log('Ex 1.', valor o función).
2. Investigá un poco sobre el uso de reduce.
3. Creá un archivo js llamado utils.js y colocá allí todas las funciones auxiliares. (Ej. 10 y 14)
*/


// 1) Importar el array songs usando módulos.

import songs from "./songs.js";
console.log("--EJERCICIO 1-- las canciones son: " , songs)
// 2. Usar la función map para crear un nuevo array con el título de cada canción en letras mayúsculas.

const songsMayusculas = songs.map(songs => songs.title.toUpperCase())
console.log("--EJERCICIO 2-- Las canciones en MAYUSCULAS son: " + songsMayusculas)
// 3. Usar la función filter para crear un nuevo array con todas las canciones lanzadas antes de 1975.

const before1975 = songs.filter((songs) => songs.year < 1975)
console.log(`--EJERCICIO 3-- Las canciones antes de 1975 son: ` , before1975)

// 4. Usar destructuring para crear una variable que almacene el título de la primera canción del array.

let primeraCancion = songs[0].title
console.log("--EJERCICIO 4-- El titulo de la primera cancion es: " , primeraCancion)

// 5. Usar la función find para obtener el objeto que representa la canción "Hotel California".

const encontrarHotel = songs.find((songs) => songs.title == "Hotel California")
console.log("--EJERCICIO 5--" , encontrarHotel)

// 6. Usar el operador rest para crear una función que reciba cualquier cantidad de argumentos y devuelva su suma. (Consejo: usar reduce)

//function(...var)
const numbers = [1,4,5,7,2,4,1]
const sumarTodo = (...numbers) => {
  return numbers.reduce((acumulador, valorActual)=>{
    return acumulador + valorActual;
  })
};

console.log("--EJERCICIO 6-- La suma de los numeros es: " , sumarTodo(1,9))

// 7. Usar la función map y template literals para crear un nuevo array con strings en el formato "Título - Artista (Año)" para cada canción.

const songsFormato = songs.map(songs => `${songs.title } - ${songs.artist} (${songs.year})`)
console.log("--EJERCICIO 7-- " , songsFormato)

// 8. Usar destructuring, la función filter y map para crear un nuevo array con los títulos de todas las canciones de The Beatles.

const cancionesTheBeatles = songs.filter((song) => {
  const {artist} = song
  return artist === 'The Beatles'
}).map((song) => song.title)

const sugarCancionesBeatles = songs.filter(({artist})=> artist === 'The Beatles').map(artist => artist.title)

console.log("--EJERCICIO 8-- " , cancionesTheBeatles, sugarCancionesBeatles)

// 9. Usar arrow functions y la función reduce para calcular la cantidad total de años entre las fechas de lanzamiento de todas las canciones. (Consejo: usar reduce)

const totalAnios = songs.reduce((acc, song) => acc + song.year, 0)
console.log("--EJERCICIO 9-- " , totalAnios)

// 10. Crear un módulo que exporte una función para calcular el promedio del año de lanzamiento de las canciones del array de entrada. (Consejo: usar reduce)

export const promediosAnios = songs.reduce((acc, song) => acc + song.year / songs.length, 0);
console.log("--EJERCICIO 10-- " , promediosAnios)

// 11. Usar la función find para obtener el objeto que representa la canción con el título más largo.

// const tituloMasLargo = songs.find(song => song.title.length === )

// 12. Usar destructuring y template literals para mostrar en consola el título, artista y año del primer elemento del array.

const {title, artist, year} = songs[0]
console.log(`--EJERCICIO 12-- ${title} - ${artist} (${year})`)


// 13. Usar el operador rest para crear un nuevo array sin el primer elemento.

const [, ...arraySinPrimero] = songs;
console.log("--EJERCICIO 13-- " , arraySinPrimero)

// 14. Importar la función filter() desde un módulo utils.js y usarla para crear un nuevo array con todas las canciones que tengan "Love" en el título.

import {filter} from "./utils.js"
const cancionesLove = filter(songs, song => song.title.includes("Love"))
console.log("--EJERCICIO 14-- Canciones con la palabra LOVE: " , cancionesLove)

// 15. Usar el método every() para verificar si todas las canciones tienen títulos de 5 o más caracteres.

const cancionesEvery = songs.every(song => song.title.length >= 5)
console.log("--EJERCICIO 15-- todas las canciones tienen titulos de 5 caracteres o mas? " , cancionesEvery)

// 16. Usar el método some() para verificar si hay alguna canción de los años 80.

const canciones80 = songs.some(song => song.year >= 1980 && song.year < 1990)
console.log("--EJERCICIO 16-- Hay alguna cancion de los 80?" , canciones80)

// 17. Usar un template literal para crear un string que diga "The Beatles lanzó Let It Be en 1970."


const cancion = songs.find(song => song.title === "Let It Be") //Estuve 30 minutos sin darme cuenta que es "It", no "it"
console.log(`--EJERCICIO 17-- ${cancion.artist} lanzó ${cancion.title} en ${cancion.year}`)

// 18. Usar el método map() para crear un nuevo array solo con los nombres de los artistas.

const artistas = songs.map(song => song.artist)
console.log("--EJERCICIO 18-- Los artistas son: " , artistas)

// 19. Crear una función llamada randomSong que devuelva una canción del array songs de forma aleatoria. Mostrar en consola la llamada a esta función 3 veces.

const randomSong = () => songs[Math.floor(Math.random() * songs.length)]
console.log("--EJERCICIO 19-- " , randomSong())
console.log(randomSong())
console.log(randomSong())

// 20. Escribir tu propia función usando al menos 3 conceptos.

const resumenArtista = (nombreBuscado) => {
  // Filter + Destructuring
  const filtradas = songs.filter(({ artist }) => artist === nombreBuscado);
  
  if (filtradas.length === 0) return `No se encontraron canciones de ${nombreBuscado}.`;
  // Map + Destructuring
  const titulos = filtradas.map(({ title }) => title).join(', ');
  // Template Literals
  return `El artista ${nombreBuscado} tiene ${filtradas.length} canciones grabadas: ${titulos}.`;
};
console.log("--EJERCICIO 20-- " , resumenArtista('The Beatles'));

// 21. Generar una canción tomando un artista random, un año random y un título random.

const generarCancionMix = () =>{
  const {artist} = randomSong();
  const {year} = randomSong();
  const {title} = randomSong();
  return {artist, year, title}
}
const cancionLoca = generarCancionMix();
console.log("--EJERCICIO 21-- ", cancionLoca)

//22. Mostrar el mensaje 'El clima en [ciudad] es de [temperatura] [unidad]'

const clima = {
  ciudad: "buenos Aires",
  temperatura: 30,
  unidad: "Grados Centígrados",
};

const mostrarClima = ({ciudad, temperatura, unidad}) => {
  return `El clima en ${ciudad} es de ${temperatura} ${unidad}`
};
console.log("--EJERCICIO 22-- ", mostrarClima(clima))

