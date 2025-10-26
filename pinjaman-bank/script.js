document.getElementById('submit-btn').addEventListener('click', function() {

  const P = parseFloat(document.getElementById('amount').value);
  const annualRate = parseFloat(document.getElementById('rate').value);
  const n = parseInt(document.getElementById('duration').value);
  const result = document.getElementById('result');

  if (isNaN(P) || isNaN(n) || isNaN(annualRate)) {
    result.textContent = "⚠️ Mohon isi jumlah pinjaman dan pilih durasi dengan benar!";
    result.style.color = "red";
    return;
  }

  // Hitung suku bunga bulanan (r)
  const r = (annualRate / 12) / 100;

  // Rumus: P * (r(1+r)^n) / ((1+r)^n - 1)
  const monthlyPayment = P * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);

  result.style.color = "#004d40";
  result.textContent = `Pinjaman Bulanan Anda Sebesar: ${monthlyPayment.toLocaleString('id-ID', { 
  style: 'currency', 
  currency: 'IDR' 
})}`;

});
