document.getElementById('calculateBtn').addEventListener('click', function() {
  const price = parseFloat(document.getElementById('price').value) || 0;
  const gstRate = parseFloat(document.getElementById('gstRate').value) || 0;
  const taxType = document.querySelector('input[name="taxType"]:checked').value;

  let gstAmount = 0;
  let totalAmount = 0;

  if (taxType === 'exclusive') {
    gstAmount = (price * gstRate) / 100;
    totalAmount = price + gstAmount;
  } else {
    // inclusive
    gstAmount = price - (price * 100) / (100 + gstRate);
    totalAmount = price;
  }

  document.getElementById('gstAmount').innerText = '₹ ' + gstAmount.toFixed(2);
  document.getElementById('totalAmount').innerText = '₹ ' + totalAmount.toFixed(2);
});
