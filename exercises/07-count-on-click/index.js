// This is a global variable
let counter = 0;

window.onload = function loadFunction() {
	// Here I set the screen to the initial value when the website is fully loaded
	document.getElementById('screen').innerHTML = "The counter value is " + counter;
}
// Called when the user clicks
window.increaseCounter = function increaseCounter() {
	// Increase the global counter by one
	counter++;
	// Update the screen with the new value
	document.getElementById('screen').innerHTML = "The counter value is " + counter;
}
// 1. Crear el elemento botón
let newButton = document.createElement("button");
// 2. Asignar texto al botón
newButton.innerHTML = "Decrease";
// 3. Opcional: Asignar un ID o clase para estilos CSS
newButton.id = "addNewButton";
document.body.appendChild(newButton);
// 4. Opcional: Añadir un evento de clic (onclick)
newButton.onclick = function () {
	counter--;
	// Actualizar la pantalla con el nuevo valor
	document.getElementById('screen').innerHTML = "The counter value is " + counter;
};



