let a = 12;


function factorial(number) {
    let arr = Array.from({ length: number }, (_, i) => i + 1);
    let c = arr.reduce((a, b) => a * b, 1);
    return c;
}


function facFor(number) {
    let fac = 1;
    for (let index = 1; index <= number; index++) {
        fac *= index;
    }
    return fac;
}

console.log(factorial(a)); 
console.log(facFor(a));    