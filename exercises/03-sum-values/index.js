// Adding the function to the window makes it globally available
window.calculateSumListener = function () {
	// Return the value of the input #firstNumber
	let stringA = document.getElementById("firstNumber").value;
	// Return the value of the input #secondNumber
	let stringB = document.getElementById("secondNumber").value;
	// Convert values to numbers and compute sum
	let firstNumber = parseInt(stringA);
	let secondNumber = parseInt(stringB);
	let sum = firstNumber + secondNumber;
	// Write the sum into the third input with id "resultNumber"
	let resultInput = document.getElementById("resultNumber");

	resultInput.value = sum;

	return sum;
};
