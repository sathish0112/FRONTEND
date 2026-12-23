
// var loginbtn = document.getElementById("login")
// loginbtn.addEventListener("click", () => {
//     var username = document.getElementbyId("username")
//     var password = document.getElementbyId("password")
//     username = username.value
//     password = password.value
//     window.localStorage.setItem("myuser", username)
// });

try {
    const a = 10
    console.log(a)
    console.log(b)
} catch(err){
    console.log("something went wrong");

 }

const data =`{"name" : "data"}`;
let temp = JSON.parse(data);
console.log(temp)