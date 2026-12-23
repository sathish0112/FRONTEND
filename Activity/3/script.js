var URL = "https://searchpincode.in/api/v1/search?q=chennai&limit=50";

async function getDetails() {
    const response = await fetch(URL)
    const result = await response.json()
    console.log(result)
}getDetails()