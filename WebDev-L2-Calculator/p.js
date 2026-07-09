const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.textContent;

        if(value === "C"){
            display.value = "";
            return;
        }

        if(value === "⌫"){
            display.value = display.value.slice(0,-1);
            return;
        }

        if(value === "="){

            if(display.value.trim()===""){
                return;
            }

            try{

                if(display.value.includes("/0")){
                    display.value="Error";
                    return;
                }

                let result = eval(display.value);

                if(result===Infinity || result===-Infinity){
                    display.value="Error";
                }
                else{
                    display.value=result;
                }

            }

            catch{
                display.value="Error";
            }

            return;
        }

        if(display.value==="Error"){
            display.value="";
        }

        display.value += value;

    });

});