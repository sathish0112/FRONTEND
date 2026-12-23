var URL = "https://dummyjson.com/products?limit=10&skip=10&select=title,price,category"

fetch(URL, { method: "GET" })

  .then((response) => {
    return response.json();
  })
  .then((result) => {
    let products = result.products;
    let container = document.createElement("div");
    container.classList.add("container");

    products.forEach((item) => {
      let id = item.id;
      let title = item.title;
      let price = item.price;
      let category = item.category;

      //creating cards
      let card = document.createElement("div");
      card.classList.add("card");


      card.innerHTML = `
      <div>
        <h3>${id}</h3>
        <p>${title}</p>
        <h1>${price}</h1>
        <p>${category}</p>
      </div>
      `;
      container.appendChild(card);
    });
    document.body.append(container);
  })
  .catch((err) => {
    console.log(err, "unable to contact sever");
  })