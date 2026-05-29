const display =
document.getElementById("display");

const buttons =
document.querySelectorAll("button");

let currentInput = "";

buttons.forEach(button => {

  button.addEventListener("click", () => {

    const value = button.innerText;

    if(value === "C"){

      currentInput = "";

      display.value = "";

    }

    else if(value === "="){

      try{

        currentInput =
        eval(currentInput);

        display.value =
        currentInput;

      }

      catch{

        display.value = "Error";
      }

    }

    else{

      currentInput += value;

      display.value =
      currentInput;
    }

  });

});

/* Keyboard Support */

document.addEventListener("keydown",
(event) => {

  const key = event.key;

  if(
    "0123456789+-*/.".includes(key)
  ){

    currentInput += key;

    display.value = currentInput;
  }

  else if(key === "Enter"){

    try{

      currentInput =
      eval(currentInput);

      display.value =
      currentInput;

    }

    catch{

      display.value = "Error";
    }

  }

  else if(key === "Backspace"){

    currentInput =
    currentInput.slice(0,-1);

    display.value =
    currentInput;
  }

  else if(key === "Escape"){

    currentInput = "";

    display.value = "";
  }

});