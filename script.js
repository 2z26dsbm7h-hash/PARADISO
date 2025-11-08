// Basic interactivity: switch product image on color swatch click, update PayPal form fields
document.querySelectorAll('.swatch').forEach(btn=>{
  btn.addEventListener('click', e=>{
    const src = btn.getAttribute('data-src');
    const color = btn.getAttribute('data-color');
    document.getElementById('productImage').src = src;
    document.getElementById('item_name').value = 'AWAKENING Tee - ' + color;
    // change amount if you want different pricing per color
  });
});

const qty = document.getElementById('qty');
qty.addEventListener('change', ()=> {
  document.getElementById('item_quantity').value = qty.value;
});

// keep PayPal quantity in sync when size or qty changed
document.getElementById('size').addEventListener('change', ()=> {
  // size currently not sent to PayPal (PayPal HTML form single item). For variant support, merchant should use their own store or custom integration.
});
