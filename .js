function addToCart(productId){
  fetch('/add_to_cart/', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({'productId': productId})
  })
  alert("Added to cart");
}