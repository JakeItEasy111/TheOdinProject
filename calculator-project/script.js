let operator = ""; 
let num1 = ""; 
let num2 = ""; 
const display = document.querySelector("#display")

function add (i, j) {
    return +(i + j); 
}

function subtract(i, j) {
    return +(i - j); 
}

function multiply(i, j) {
    return +(i * j); 
}

function divide(i, j) {
    if (j != 0)
        return +(i / j); 
    else 
    {
        return 0; 
    }
}

function operate() {
    let result; 
    switch (operator) {
        case "+":
            result = add(Number(num1), Number(num2));
            break; 
        case "-":
            result = subtract(Number(num1), Number(num2));
            break; 
        case "*":
            result = multiply(Number(num1), Number(num2)); 
            break;
        case "/":
            result = divide(Number(num1), Number(num2)); 
            break;
        default:
            return; 
    }
    return result; 
}

//!! concatinates strings, doesn't add ints
function addDigit(digit) { 
    if (operator)
    {
        num2 += digit;
        display.textContent += digit; 
        console.log("Number 2: " + num2)
    }
    else
    {
        num1 += digit; 
        display.textContent += digit; 
        console.log("Number 1: " + num1)
    }
}

function addOperator(op) {
    if (operator)
    {
        if (!(num1 && num2))
        {
            return;
        }
        solve()
    }
    operator = op;
    display.textContent += op;

}

function clear() {
    operator = "";
    num1 = "";
    num2 = "";
    display.textContent = "";
}

function remove_last() {
    if (num2)
    {
        num2 = num2.substring(0, num2.length - 1); 
    }
    else if (operator)
    {
        operator = ""; 
    }
    else if (num1)
    {
        num1 = num1.substring(0, num1.length - 1); 
    }
    display.textContent = display.textContent.substring(0, display.textContent.length - 1); 
}

function addDecimal(){
    if(operator)
    {
        if (!num2){
            num2 += "0."
        }
        else {
            num2 += "."
        }
    } 
    else
    {
        num1 += "."
    }

    display.textContent += "."
}

function solve(){
    if(operator)
    {
        num1 = operate().toString();
        num2 = "";
        display.textContent = num1
        operator = ""  
    }
}
function initialize() 
{ 
    var num_buttons = document.querySelectorAll(".num");
    var operators = document.querySelectorAll(".operator");

    num_buttons.forEach(button => {
        const btn_num = button.textContent;
        button.addEventListener("click", () => { addDigit(btn_num)});
    });

    operators.forEach(button => {
        const operator = button.textContent;
        button.addEventListener("click", () => { addOperator(operator) });
    })

    var deci_point = document.querySelector("#deci");
    deci_point.addEventListener("click", () => { addDecimal()});

    var equal = document.querySelector("#equal");
    equal.addEventListener("click", () => { solve() });

    var clear_btn = document.querySelector("#clear");
    clear_btn.addEventListener("click", () => { clear() });

    var backspace = document.querySelector("#backspace");
    backspace.addEventListener("click", () => { remove_last() });
}

initialize()