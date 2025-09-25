// let clear=document.querySelector('#clear');
// let display=document.querySelector('#display')
// let numbers=document.querySelectorAll('.buttons .number');
// let operator=document.querySelectorAll('.buttons .operator');
// let equal=document.querySelector('#equals')
// let ans=0;
// let b='';
// let o='';
// let s="";

// function operations( a, b) {
//     if(o=='+'){
//         return a+b;
//     }
//     else if(o=='-'){
//         return a-b;
//     }else if(o=='/'){
//         if (b === 0) {  // ❌ Division by zero check
//             alert("Division by zero not allowed!");
//             return a;
//         }
//         return a / b;
//     }else if(o=='*'){
//         return a*b;
//     }
// }


// clear.addEventListener("click",()=>{
//     display.textContent='0';
//     s="";
//     ans=0;
//     b='';
//     o='';
// });

// let temp="";

// numbers.forEach((item)=>{
//     item.addEventListener("click",()=>{
//         let val=item.textContent;
//         s=s+val;
//         temp=temp+val;
//         display.textContent=s;
//     })
//     if(b===''){
//         ans+=Number(temp);
//     }
//     else{
//         if(b==='0' && o=='/'){
//             alert("division cannot be done by 0");
//         }

//         ans=operations(Number(b),Number(temp));
//     }
//     b=temp;
//     temp="";
//     o='';
// })

// operator.forEach((item)=>{
//     item.addEventListener("click",()=>{
//         let val=item.textContent;
//         if(o!==''){
//             alert("wrong input no two operator can be together");
//         }
//         if(b==='' || b==='0'){
//             alert("wrong input");
//         }else{
//             o=val;
//             s=s+val;
//             display.textContent=s;
//         }
        
//     })
// })

// equal.addEventListener("click",()=>{
//    display.textContent=String(ans);
// });

let clear = document.querySelector('#clear');
let display = document.querySelector('#display');
let numbers = document.querySelectorAll('.buttons .number');
let operators = document.querySelectorAll('.buttons .operator');
let equal = document.querySelector('#equals');

let ans = 0;    // Final result
let temp = "";  // Current number being typed
let o = "";     // Current operator
let s = "";     // Full string for display

// Function to perform calculations
function operations(a, b, operator) {
    if (operator === '+') return a + b;
    if (operator === '-') return a - b;
    if (operator === '*') return a * b;
    if (operator === '/') {
        if (b === 0) {
            alert("Division by zero not allowed!");
            return a;
        }
        return a / b;
    }
}

// Clear button logic
clear.addEventListener("click", () => {
    display.textContent = '0';
    s = "";
    ans = 0;
    temp = "";
    o = "";
});

// Handling number clicks
numbers.forEach(item => {
    item.addEventListener("click", () => {
        let val = item.textContent;
        temp += val;       // build current number
        s += val;          // update display string
        display.textContent = s;
    });
});

// Handling operator clicks
operators.forEach(item => {
    item.addEventListener("click", () => {
        if (temp === "") {
            alert("Enter a number first!");
            return;
        }

        if (o !== "") {
            alert("Two operators cannot be together!");
            return;
        }

        if (ans === 0) {
            ans = Number(temp); // store first number
        } else {
            ans = operations(ans, Number(temp), o); // apply previous operation
        }

        o = item.textContent; // store current operator
        s += o;
        display.textContent = s;
        temp = ""; // reset temp for the next number
    });
});

// Equals button logic
equal.addEventListener("click", () => {
    if (temp === "" || o === "") {
        alert("Incomplete expression!");
        return;
    }

    ans = operations(ans, Number(temp), o);
    display.textContent = ans;

    // Reset for next calculation
    s = String(ans);
    temp = "";
    o = "";
});
