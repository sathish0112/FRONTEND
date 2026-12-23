const scores = [34,78,49,92,50,28,65];
final = scores.filter((x) =>{
    if (x > 50 ){
        return x;
    }
})

console.log(final)

const balances = [1200,-450,0,3400,-120,850]
let output = balances.filter((x) =>{
    if (x > 0) {
        return x
    }
})

console.log(output)

const inventory = [
    { item: "Pen", price: 20, inStock: true },
    { item: "Notebook", price: 80, inStock: false },
    { item: "Marker", price: 45, inStock: true },
    { item: "Eraser", price: 10, inStock: false },
    { item: "Stapler", price: 120, inStock: true }
];

const result = inventory.filter((o) => {
    if (o.inStock == true){
        return o
    }
})

console.log(result)