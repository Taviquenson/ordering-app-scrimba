import menu from './data.js'

const menuSection = document.getElementById('menu-section')
const orderSection = document.getElementById('order-section')
const payForm = document.getElementById('pay-form')
const formPopup = document.getElementById('form-popup')
let orderArr = []
let paid = false


menuSection.addEventListener('click', function(e){
    if (e.target.dataset.id) { // if one of the item buttons is clicked
        // remember that dataset stores strings and thus, id is a string
        const itemID = Number(e.target.dataset.id)
        const item = menu.find(item => item.id === itemID)
        orderArr.push(item)
        paid = false
        render()
    }
})

orderSection.addEventListener('click', function(e){
    if (e.target.dataset.id) { // if one of the item buttons is clicked
        // remember that dataset stores strings and thus, id is a string
        const idxToRemove = Number(e.target.dataset.id)
        for (let i = 0; i < orderArr.length; i++) {
            if (orderArr[i].id === idxToRemove) {
                orderArr.splice(i, 1); // Removes 1 element starting from i
                break;
            }
        }
        render()
    }
    if (e.target.id === 'complete-order-btn') {
        formPopup.style.display = 'block';
    }
})

payForm.addEventListener('submit', function(e){
    e.preventDefault()
    payForm.reset();
    formPopup.style.display = 'none';
    paid = true;
    orderArr = []
    render();
})


function getMenu() {
    return menu.map(function(item) {
        return `
<div class="item">
    <p class="item-emoji">${item.emoji}</p>
    <div class="description">
        <p class="name">${item.name}</p>
        <p class="ingredients">${item.ingredients.join()}</p>
        <p class="price">$${item.price}</p>
    </div>
    <button class="item-btn" data-id="${item.id}">+</button>
</div>
<hr class="item-break">`
    }).join('')
}

function getOrders() { 
    let ordersHTML = '';
    orderArr.forEach(function(item){
        ordersHTML += `<li class="order-item">
    <p class="order-name">${item.name}</p>
    <button class="remove-btn" data-id="${item.id}">remove</button>
    <p class="order-price">$${item.price}</p>
</li>`
    });
    return ordersHTML;
}

function getOrderTotal() {
    if (orderArr.length > 0) { // so reduce won't operate on empty array
        const total = orderArr.reduce((total, item) => total + item.price, 0);
        return `<p class="order-name order-total-text">Total price:</p>
<p class="order-price">$${total}</p>`
    }
}

function render() {
    menuSection.innerHTML = getMenu();  // render menu section

    if (paid){
        // alt order section to display after paying
        orderSection.innerHTML = `<div class="farewell-div">
                <p class="farewell-text">Thanks, James! Your order is on its way!</p>
            </div>`;
    }
    else {
        orderSection.innerHTML = `<p class="order-title">Your order</p> 
            <ul id="order-list">
                
            </ul>
            <hr class="order-break">
            <div class="order-item" id="order-total">
        
            </div>  
            <button id="complete-order-btn">Complete order</button>`;
        const orderList = document.getElementById('order-list')
        const orderTotal = document.getElementById('order-total')
        orderList.innerHTML = getOrders();
        orderTotal.innerHTML = getOrderTotal();
    }
    
    if (orderArr.length === 0) {    // if there are 0 items, make order section invisible
        orderSection.classList.add('invisible');
    } else {
        orderSection.classList.remove('invisible');
    }
    
    if (orderArr.length === 0 && paid) {    // if payment completed, make alt order section visible
        orderSection.classList.remove('invisible');
    }
}

render()
