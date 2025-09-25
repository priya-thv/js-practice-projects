let input=document.querySelector('#numberInput');
let check=document.querySelector('#checkBtn');
let result=document.querySelector('#result');



check.addEventListener("click",()=>{
   let val=input.value;
   let num=Number(val);
   if(val==='' ){
    result.textContent="please enter a number"
   }else if(num%2===0){
    result.textContent="even"
   }else{
    result.textContent="odd";
   }
});