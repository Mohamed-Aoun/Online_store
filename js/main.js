let category_nav_list = document.querySelector('.category_nav_list');


function open_categ_list(){

    category_nav_list.classList.toggle('active')
}


let cart = document.querySelector('.cart');

function carthd() {
    cart.classList.toggle('active')
}



let nav_links = document.querySelector('.nav_links')

function open_nav_links() {
    nav_links.classList.toggle('active')

}



fetch('products.json')
.then(responce => responce.json())
.then(data => {

    const addToCartButtons = document.querySelectorAll('.btn_add_cart');

    addToCartButtons.forEach (button =>{
        button.addEventListener('click' , (event) => {
            const productId = event.target.getAttribute('data-id')
            const selcetedProduct = data.find(product => product.id == productId)

            addtocart(selcetedProduct)

            const allMatchingButtons = document.querySelectorAll(`.btn_add_cart[data-id = '${productId}']`)

            allMatchingButtons.forEach (btn => {
                btn.classList.add('active')
                btn.innerHTML = '<i class="fa-solid fa-cart-shopping"></i> Item in cart '
            })
            
        })
    })

})

function addtocart(product){

    let cart = JSON.parse(localStorage.getItem('cart')) || []

    cart.push({... product , quantity: 1})
    localStorage.setItem('cart' , JSON.stringify(cart))

    updateCart()
}



function updateCart(){
    const cartItemsContainer = document.getElementById('cart_items')

    const cart = JSON.parse(localStorage.getItem('cart')) || []


    var pricecarttoral = 0
    var Coun_item = 0

   

    

    cartItemsContainer.innerHTML = '';
    cart.forEach((item , index) => {

        let total_price_Item = item.price * item.quantity ;

        pricecarttoral += item.price * item.quantity;
        Coun_item += item.quantity;



       

        cartItemsContainer.innerHTML +=`

        <div class="items_cart">
            <img src="${item.img}" alt="">
            <div class="content">
                <h4>${item.name}</h4>
                <p class="price_cart">$${total_price_Item}</p>
                <div class="quantity_control">
                    <button data-index = '${index}' class="decrease_quantity">-</button>
                    <span class="quantity">${item.quantity}</span>
                    <button data-index = '${index}' class="Increase_quantity">+</button>
                </div>
            </div>

            <button class="delete_item"  data-index = "${index}" ><i class="fas fa-trash-alt"></i></button>
            
        </div>
        
        `
    })


    const count_item_header = document.getElementsByClassName('count-item-header')[0]
    const Coun_item_cart = document.getElementsByClassName('Coun_item_cart')[0]
    const price_cart_toral = document.getElementsByClassName('price_cart_toral')[0]


    count_item_header.innerHTML = Coun_item
    Coun_item_cart.innerHTML = Coun_item
    price_cart_toral.innerHTML = `$ ${pricecarttoral}`


    




    const btndecreasequantity = document.querySelectorAll('.decrease_quantity')
    const btnIncreasequantity = document.querySelectorAll('.Increase_quantity')

    btndecreasequantity.forEach(btn => {
         btn.addEventListener('click' , (event) =>{
            const product = event.target.getAttribute('data-index')
            decreaseQuantity(product)

        })

    })


    btnIncreasequantity.forEach(btn => {
         btn.addEventListener('click' , (event) =>{
            const product = event.target.getAttribute('data-index')
            IncreaseQuantity(product)

        })

    })

    function IncreaseQuantity(index) {
        let cart = JSON.parse(localStorage.getItem('cart')) || []
        
            cart[index].quantity += 1
       
        localStorage.setItem('cart' , JSON.stringify(cart))
        updateCart()

    }
    
    function decreaseQuantity(index) {
        let cart = JSON.parse(localStorage.getItem('cart')) || []

        if(cart[index].quantity > 1){
        cart[index].quantity -= 1
         }

        localStorage.setItem('cart' , JSON.stringify(cart))
        updateCart()

    }



    

    const deleteitem = document.querySelectorAll('.delete_item')

    deleteitem.forEach(btn => {
        btn.addEventListener('click' , (event) =>{
            const deleteID = event.target.closest('button').getAttribute('data-index')
            removefromcart(deleteID) 

        })

    })

}


 function removefromcart(index){

        const cart = JSON.parse(localStorage.getItem('cart')) || []
        const removeitem = cart.splice(index , 1)[0]
        localStorage.setItem('cart' ,JSON.stringify(cart));
        updateCart()

        updatebuttonsState(removeitem.id)
        
    }


    function updatebuttonsState(productID){
        const allMatchingButtons = document.querySelectorAll(`.btn_add_cart[data-id ="${productID}"]`)
        allMatchingButtons.forEach(button => {
            button.classList.remove('active')
            button.innerHTML = '<i class="fa-solid fa-cart-shopping"></i> add to cart'

        })

    }


updateCart()




























