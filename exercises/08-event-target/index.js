window.onload = function loadFn() {
	let containerElm = document.getElementById("container");
	containerElm.addEventListener("click", function(event) {
		// Mostrar tipo de evento y etiqueta del elemento objetivo
		let message = `Event type: ${event.type}, Target element: ${event.target.tagName}`;
		alert(message);
	});
};
