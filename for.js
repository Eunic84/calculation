const display = document.getElementById("showcase" );

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay(){
    display.value = "";
}

function calculateResult() {
 try {
    display.value = eval(display.value);
} 
catch (error) { display.value = "Error"; 
    
}
}