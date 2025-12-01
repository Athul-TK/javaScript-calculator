


//1. display numbers in text input bon
function displayNumber(num){

    result.value+=num

} 


//2. clear text box
function clearBox(){
    result.value=""
}


//3. evaluate expersion


function evaluateExp(){
    result.value=eval(result.value)
}

//4.remove last item fromtext box

function removeLastitem(){
    result.value=result.value.slice(0,-1)
}