// Sidebar
const burgerBtn = document.querySelector('.burger_btn')
const sidebar = document.querySelector('.nav_sidebar')
const overlay = document.querySelector('.overlay')
const closeBtn = document.querySelector('.nav_close')

if(burgerBtn && sidebar && overlay && closeBtn) {
  burgerBtn.addEventListener('click', function() {
    sidebar.classList.add('sidebar__active')
    overlay.classList.add('active')
  })

  closeBtn.addEventListener('click', function() {
    sidebar.classList.remove('sidebar__active')
    overlay.classList.remove('active')
  })

  overlay.addEventListener('click', function() {
    sidebar.classList.remove('sidebar__active')
    overlay.classList.remove('active')
  })
}

// Category Arrows
const prevBtn = document.querySelector('.arrow__prev')
const nextBtn = document.querySelector('.arrow__next')
const categoryList = document.querySelector('.category_lists')

if(prevBtn && nextBtn && categoryList) {
  nextBtn.addEventListener('click', () => {
    categoryList.scrollLeft += 250
  })
  prevBtn.addEventListener('click', () => {
    categoryList.scrollLeft -= 250
  })
}

// Tabs
const tabs = document.querySelectorAll('.tab')
const tabContents = document.querySelectorAll('.tab__content')

if(tabs.length > 0 && tabContents.length > 0) {
  tabs.forEach(tab => {
    tab.addEventListener('click', function() {
      tabs.forEach(t => t.classList.remove('active'))
      tabContents.forEach(c => c.classList.remove('active'))
      this.classList.add('active')
      document.getElementById(this.dataset.tab).classList.add('active')
    })
  })
}

// Deals Timer
function startTimer(endTime, ids) {
  const daysEl = document.getElementById(ids.days)
  const hoursEl = document.getElementById(ids.hours)
  const minsEl = document.getElementById(ids.mins)
  const secsEl = document.getElementById(ids.secs)

  if(!daysEl || !hoursEl || !minsEl || !secsEl) return

  setInterval(function() {
    const now = new Date().getTime()
    const diff = endTime - now

    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))
    const secs = Math.floor((diff % (1000 * 60)) / 1000)

    daysEl.innerHTML = String(days).padStart(2, '0')
    hoursEl.innerHTML = String(hours).padStart(2, '0')
    minsEl.innerHTML = String(mins).padStart(2, '0')
    secsEl.innerHTML = String(secs).padStart(2, '0')
  }, 1000)
}

startTimer(new Date('June 30, 2026').getTime(), {
  days: 'days1', hours: 'hours1', mins: 'minutes1', secs: 'seconds1'
})

startTimer(new Date('July 30, 2026').getTime(), {
  days: 'days2', hours: 'hours2', mins: 'minutes2', secs: 'seconds2'
})

// Pagination
const pageBtns = document.querySelectorAll('.page__btn')

if(pageBtns.length > 0) {
  pageBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      pageBtns.forEach(b => b.classList.remove('active'))
      this.classList.add('active')
    })
  })
}

// Quantity Counter
const qtyMinus = document.querySelector('.qty_minus')
const qtyPlus = document.querySelector('.qty_plus')
const qtyValue = document.querySelector('.qty_value')

if(qtyMinus && qtyPlus && qtyValue) {
  qtyPlus.addEventListener('click', function() {
    let current = parseInt(qtyValue.innerHTML)
    qtyValue.innerHTML = current + 1
  })

  qtyMinus.addEventListener('click', function() {
    let current = parseInt(qtyValue.innerHTML)
    if(current > 1) {
      qtyValue.innerHTML = current - 1
    }
  })
}

// Size Buttons
const sizeBtns = document.querySelectorAll('.product_size')

if(sizeBtns.length > 0) {
  sizeBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      sizeBtns.forEach(b => b.classList.remove('active'))
      this.classList.add('active')
    })
  })
}



// Cart page 

const cart_price = document.querySelectorAll('.body_price')
const cart_quantity = document.querySelectorAll('.body_quantity')
const cart_subtotal = document.querySelectorAll('.body_subtotal')
const total_amount = document.querySelector('.total_amount')
const final_amount = document.querySelector('.final_amount')

function updateSubTotal() {
  cart_price.forEach((price, index) => {
    const priceVal = parseFloat(price.innerHTML.replace(/[^0-9.]/g, ''))
    const qtyVal = parseInt(cart_quantity[index].value)
    const subtotal = priceVal * qtyVal
    cart_subtotal[index].innerHTML = '₹' + subtotal.toFixed(2)
  })
  cart_subtotal_amount()
}

function cart_subtotal_amount() {

  let final_subtotal = 0

  cart_subtotal.forEach(total => {
    const cart_amount = parseFloat(total.innerHTML.replace(/[^0-9.]/g, ''))
    final_subtotal += cart_amount  // add each row to total
  })

  // Update AFTER loop finishes
  const shipping = 99

  if(total_amount) {
    total_amount.innerHTML = '₹' + final_subtotal.toFixed(2)
  }

  if(final_amount) {
    final_amount.innerHTML = '₹' + (final_subtotal + shipping).toFixed(2)
  }
}

if(cart_price.length > 0) {
  updateSubTotal()

  cart_quantity.forEach(qty => {
    qty.addEventListener('input', function() {
      updateSubTotal()
    })
  })
}

// Delete row
const deleteButtons = document.querySelectorAll('.delete_btn')

if(deleteButtons.length > 0) {
  deleteButtons.forEach(button => {
    button.addEventListener('click', function() {
      this.closest('tr').remove()
      updateSubTotal()  // recalculate after removing row
    })
  })
}




// Account Page

const accNavItems = document.querySelectorAll('.acc_nav_item')
const rightContents = document.querySelectorAll('.right_content')

if (accNavItems.length>0){
  accNavItems.forEach(item=>{
    item.addEventListener('click',function(){
      accNavItems.forEach(i=>i.classList.remove('active'))
      rightContents.forEach(c=> c.classList.remove('active'))

      this.classList.add('active')

      const target = this.querySelector('a').dataset.tab
      document.getElementById(target).classList.add('active')

    })
  })
}