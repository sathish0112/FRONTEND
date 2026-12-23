document.getElementById('load-posts').addEventListener('click',() =>{
    fetch("https://jsonplaceholder.typicode.com/posts")
    .then((response)=>{
        return response.json();
    })
    .then((result)=>{
        let posts = result.slice(0,10);
        let container = document.getElementById('post-container');
        posts
    })
})