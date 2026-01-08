function parent(){
    let a = 20;
    function child(){
        let b = 40;
    console.log(a+b);
    document.writeln("This is javascript");
    
    }
    return child
}
parent()();
a = 30;
b = 70;
let x = (a,b)=>console.log(a+b);
let y = (a,b)=>{return a + b };

console.log(x(a,b));
// document.writeln(x(a,b));