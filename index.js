const display = document.getElementById("display");

function appendToDisplay(input) {
    display.value += input;
}

function clearDisplay() {
  display.value = "";
}

function retrieveHistory(index) {
    if (history[index]) {
        display.value = history[index].result;
    }   
}


const history = [];
const HISTORY_LIMIT = 15;

function updateHistoryButtons() {
    for (let i = 0; i < HISTORY_LIMIT; i++) {
        const btn = document.getElementById(`history-${i}`);
        if (btn) {
            if (history[i]) {
                btn.textContent = `${history[i].expression} = ${history[i].result}`;
                btn.style.display = "block";
            } else {
                btn.textContent = "";
                btn.style.display = "none";
            }
        }
    }
}
function calculate() {
    try {  
        const expression = display.value;    
        let result = eval(display.value);
        // Limit to 2 decimal places if result is a float
        if (typeof result === "number" && !Number.isInteger(result)) {
            result = parseFloat(result.toFixed(8));
        }
        display.value = result;
        history.unshift({ expression, result });
        if (history.length > HISTORY_LIMIT) {
            history.pop();
        }
        updateHistoryButtons();
    }
    catch (error) {
        display.value = "Error";
    }
}