fetch('product.json')
.then(answer => answer.json())
.then(data =>{

   const btn = document.querySelectorAll('.btn_add_cart');

   btn.fotEch(button =>{

        button.addEventListener('click' , (x) =>{
        const productID = x.target.getAttribute('data-id')
        const selcetedProduct = data.find( y => y.id == productID)


        savetoloact(selcetedProduct)

       })
   })

})


function savetoloact(product) {

   let cart = JSON.parse(localStorage.cart) || [];

   cart.push({... product , quantity : 1})
   localStorage.setItem('cart',JSON.stringify(cart))

   updateCart()

}


function updateCart(){

   let cart = JSON.parse(localStorage.cart) || [];
   

}