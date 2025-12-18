const buttons=document.querySelectorAll("button");
const inputBox= document.querySelector(".inputBox");

let val1;
let operand;
let val2;
const historyStack =[];


buttons.forEach((btn)=>{
    btn.addEventListener("click",()=>{
        if(btn.id==='='){
            if(inputBox.innerHTML.includes='.'){
                val2 = parseFloat(inputBox.innerHTML);
            }
            else{
                val2 = parseInt(inputBox.innerHTML);
            }
            calculate(val1,val2, operand);
        }
        else if(btn.id==='clear'){
            backspace();
        }
        else if(btn.id==='AC')
            inputBox.innerHTML='';
        else if(btn.classList.contains('operators')){
            if(inputBox.innerHTML.includes='.'){
            val1=parseFloat(inputBox.innerHTML);
            }
            else{
            val1=parseInt(inputBox.innerHTML);
            }
            operand = btn.id;
            inputBox.innerHTML='';
            historyStack.push(btn.id);
        }
        else{
            inputBox.innerHTML = inputBox.innerHTML + (btn.id);
            historyStack.push(btn.id);
        }
        console.log(historyStack)
    })
});

function backspace(){
    historyStack.length;
    if( historyStack.length>0){
    historyStack.pop();
    lastEl= historyStack[historyStack.length-1];
    if(lastEl=== '+' || lastEl=== '-' || lastEl=== '/' || lastEl=== 'x' || lastEl=== '%')
        historyStack.pop();
    inputBox.innerHTML = historyStack.join('');
    }
}


function calculate(v1,v2, sign){
    switch(sign){
        case '+':
            result= v1+v2;
            break;
            case '-':
            result= v1-v2;
            break;
            case 'x':
            result= v1*v2;
            break;
            case '/':
                if(v2===0){
                    alert("Cannot divide by zero");
                    result ="ERROR";
                }
                else
                result= v1/v2;
            break;
            case '%':
            result= v1%v2;
            break;
    }
    inputBox.innerHTML = result;
}