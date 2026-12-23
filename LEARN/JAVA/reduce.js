const factors = [2,3,4,5,2]
const product = factors.reduce((acc,val)=>{
    let temp = acc * val;
    return temp
},1);

console.log(product)

