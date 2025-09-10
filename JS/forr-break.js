// flow control statement
// break:terminates the loop execution,
// continue:pause the statement further statement will be executed
for(let i=0;i<=5;i++){
    if (i==3)continue; {
        console.log(i) 
    }
}
for(let i=0;i<=5;i++){
     console.log(i)
    if (i==3)
    {
        break;  
    }
}
// difference between  == and ===
// a==10
// b==20
// 10==20 will check the CSSMathValue
// x=10
// y=10
// x==y
// true
// === value and the datatype the value
// === 

let x=10;
let y=10;
if(x===y){
    console.log('the value and datatype same')
}
else
{
    console.log('mismatch')
}


// let x=10;
// let y='10';
// if(x===y){
//     console.log('the value and datatype same')
// }
// else
// {
//     console.log('mismatch')
// }
