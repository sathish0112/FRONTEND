
const temperature = [25,28,30,31,32]
var result = temperature.map((p) => {
    let temp = p+2;
    return temp;
});

console.log(result);

const prices = [100,250,400,150,300];
var final_price = prices.map ((o) => {
    let  temp = o*2;
    return temp;
});

console.log(final_price)

const celsius = [0,10,20,30,40]
