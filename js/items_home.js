fetch('products.json')
.then(responce => responce.json())
.then(data => {
    const swiper_items_sale = document.getElementById('swiper_items_sale');
    const swiper_electronics = document.getElementById('swiper_electronics');
    const swiper_appliances =document.getElementById('swiper_appliances');
    const swiper_mobiles =document.getElementById('swiper_mobiles');
    const cart = JSON.parse(localStorage.getItem('cart'));
     

    data.forEach(product => {

        const itemincart = cart.some(item => item.id === product.id)

        const percent_desc = Math.floor((product.old_price - product.price) / product.old_price * 100);

        if(product.old_price){
            swiper_items_sale.innerHTML += `

            <div class="swiper-slide product">
                    <span class="sale_present">%${percent_desc}</span>

                    <div class="img_product">
                        <a href="#"><img src="${product.img}" alt=""></a>
                    </div>
                

                <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i> 
                    <i class="fa-solid fa-star"></i>
                </div>

                <p class="name_product"><a href="#">${product.name}</a></p>

                    <div class="price">
                        <p><span>$${product.price}</span></p>
                        <p class="old_price">$${product.old_price}</p>
                    </div>

                    <div class="icons">
                        <span class="btn_add_cart ${itemincart ? 'active' : ""}"  data-id = ${product.id}>
                            <i class="fa-solid fa-cart-shopping"></i>${itemincart ? 'Item in cart' : 'add to cart'}
                        </span>
                        <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                    </div>
            </div>
            
            
            `
        }    

    });



    data.forEach(product => {

        const itemincart = cart.some(item => item.id === product.id)

        if(product.catetory == 'electronics'){

            const old_price_pr = product.old_price ? `<p class="old_price">$${product.old_price}</p>` : '';
            const percent_des = product.old_price ? `<span class="sale_present">%${Math.floor((product.old_price - product.price) / product.old_price * 100)}</span> ` : '';



            swiper_electronics.innerHTML += `

            <div class="swiper-slide product">

                     ${percent_des}

                    <div class="img_product">
                        <a href="#"><img src="${product.img}" alt=""></a>
                    </div>
                

                <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                </div>

                <p class="name_product"><a href="#">${product.name}</a></p>

                    <div class="price">
                        <p><span>$${product.price}</span></p>
                         ${old_price_pr}
                    </div>

                    <div class="icons">
                         <span class="btn_add_cart ${itemincart ? 'active' : ""}"  data-id = ${product.id}>
                            <i class="fa-solid fa-cart-shopping"></i>${itemincart ? 'Item in cart' : 'add to cart'}
                        </span>
                        <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                    </div>
            </div>
            
            `

        }

    })




    data.forEach(product => {

        const itemincart = cart.some(item => item.id === product.id)

        if(product.catetory == 'appliances'){

            const old_price_pr = product.old_price ? `<p class="old_price">$${product.old_price}</p>` : '';
            const percent_des = product.old_price ? `<span class="sale_present">%${Math.floor((product.old_price - product.price) / product.old_price * 100)}</span> ` : '';



            swiper_appliances.innerHTML += `

            <div class="swiper-slide product">

                     ${percent_des}

                    <div class="img_product">
                        <a href="#"><img src="${product.img}" alt=""></a>
                    </div>
                

                <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                </div>

                <p class="name_product"><a href="#">${product.name}</a></p>

                    <div class="price">
                        <p><span>$${product.price}</span></p>
                         ${old_price_pr}
                    </div>

                    <div class="icons">
                        <span class="btn_add_cart ${itemincart ? 'active' : ""}"  data-id = ${product.id}>
                            <i class="fa-solid fa-cart-shopping"></i>${itemincart ? 'Item in cart' : 'add to cart'}
                        </span>
                        <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                    </div>
            </div>
            
            `

        }

    })




    data.forEach(product => {

        const itemincart = cart.some(item => item.id === product.id)

        if(product.catetory == 'mobiles'){

            const old_price_pr = product.old_price ? `<p class="old_price">$${product.old_price}</p>` : '';
            const percent_des = product.old_price ? `<span class="sale_present">%${Math.floor((product.old_price - product.price) / product.old_price * 100)}</span> ` : '';



            swiper_mobiles.innerHTML += `

            <div class="swiper-slide product">

                     ${percent_des}

                    <div class="img_product">
                        <a href="#"><img src="${product.img}" alt=""></a>
                    </div>
                

                <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                </div>

                <p class="name_product"><a href="#">${product.name}</a></p>

                    <div class="price">
                        <p><span>$${product.price}</span></p>
                         ${old_price_pr}
                    </div>

                    <div class="icons">
                       <span class="btn_add_cart ${itemincart ? 'active' : ""}"  data-id = ${product.id}>
                            <i class="fa-solid fa-cart-shopping"></i>${itemincart ? 'Item in cart' : 'add to cart'}
                        </span>
                        <span class="icon_product"><i class="fa-regular fa-heart"></i></span>
                    </div>
            </div>
            
            `

        }

    })



})







