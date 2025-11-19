
window.onload = function myLoadFunction() {
	alert("The website just finished loading!");

	// The listener function here (registered after the DOM is ready)
	const button = document.getElementById("theGreen");
	
		button.addEventListener("click", function() {
			alert("woohoo!");
		
	})
};