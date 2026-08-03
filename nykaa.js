// function showCategory(category){
//     document.getElementById('clothes').style.display='none';
//     document.getElementById('bags').style.display='none';

//       document.getElementById(category).style.display='block';
// // } 
// // function showicons(icons){
// //     document.getElementById('wishlist').style.display='none';
// //     document.getElementById('cart-count').style.display='none';
// //     document.getElementById('account').style.display='none';

// //       document.getElementById(icons).style.display='block';
// // } 
// function showSection(section){
//   let allSections = ['clothes', 'bags', 'wishlist', 'cart', 'account'];

//   allSections.forEach(function(sec){
//     let element = document.getElementById(sec);
//     if(element){
//       element.style.display = 'none';
//     }
//   });

//   document.getElementById(section).style.display = 'block';
// }
function showSection(section) {
  let allSections = ['clothes', 'bags', 'wishlist', 'cart', 'account'];

  allSections.forEach(function(sec) {
    let element = document.getElementById(sec);
    if (element) {
      element.style.display = 'none';
    }
  });

  document.getElementById(section).style.display = 'block';
}
let cart =[];
function addToCart(name, price) {
  cart.push({name:name, price:price});
  alert(name + "added to cart!");
  displayCart();
}
function display(){
  let cartDiv =
  document.getElementById("cart");
  cartDiv.innerHTML = " <h2> your cart</h2> ";

  // cart.forEach(item => {
  //   cartDiv.innerHTML += '<p>$ {item.name}
  // - ${item.price} </p>;
  // })
}
