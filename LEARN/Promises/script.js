// var a = new Promise((resolve,reject)=>{
//     if (10%2!=0){
//         resolve("it is even")
//     } else {
//         reject ("it is not even")
//     }
// });

// a.then((response)=>{
//     console.log(response)
// }).catch((error)=>{
//     console.log(error)
// })

// console.log(a)

/** 
 * 1.add to cart
 * 2.proceed to payment
 * 3.after 3 seconds , Order confirmation
 * 4.after 5 seconds , Receive the Bill copy
*/
var proceedToPayment = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Please visit Payment Page now !!!!");
  }, 2000);
});
var orderConfirmation = new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve("Please has been confirmed")
    },3000);
})

var addToCart = new Promise((resolve, reject) => {
  resolve("Item added successfully");
});

addToCart
  .then((response) => {
    console.log(response);
    proceedToPayment
      .then((response1) => {
        // Proceed to payment
        console.log(response1);
      })
      .catch((err1) => {
        console.log(err1);
      });
  })
  .catch((error) => {
    console.log(error);
  });

