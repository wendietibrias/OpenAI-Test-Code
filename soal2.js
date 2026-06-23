const transactions = [
  { id: 1, buyer: 'Ayu',   category: 'Buku',       amount: 85000  },
  { id: 2, buyer: 'Budi',  category: 'Elektronik', amount: 450000 },
  { id: 3, buyer: 'Ayu',   category: 'Buku',       amount: 60000  },
  { id: 4, buyer: 'Citra', category: 'Elektronik', amount: 320000 },
  { id: 5, buyer: 'Dani',  category: 'Buku',       amount: 75000  },
  { id: 6, buyer: 'Budi',  category: 'Fashion',    amount: 130000 },
];

/**
 * a. Total seluruh pendapatan
 */
function totalRevenue(transactions) {
  return transactions.reduce(
    (total, transaction) => total + transaction.amount,
    0
  );
}

/**
 * b. Total pendapatan per kategori
 */
function revenueByCategory(transactions) {
  const categoryMap = transactions.reduce((result, transaction) => {
    result[transaction.category] =
      (result[transaction.category] || 0) + transaction.amount;

    return result;
  }, {});

  return Object.entries(categoryMap).map(([category, amount]) => ({
    category,
    amount
  }));
}

/**
 * c. Pembeli yang melakukan lebih dari satu transaksi
 */
function repeatBuyers(transactions) {
  const buyerCount = transactions.reduce((result, transaction) => {
    result[transaction.buyer] =
      (result[transaction.buyer] || 0) + 1;

    return result;
  }, {});

  return Object.keys(buyerCount).filter(
    buyer => buyerCount[buyer] > 1
  );
}

/**
 * d. Kategori dengan pendapatan tertinggi
 * Menggunakan kembali revenueByCategory()
 */
function topCategory(transactions) {
  return revenueByCategory(transactions)
    .sort((a, b) => b.amount - a.amount);
}

// ======================
// Hasil
// ======================

console.log(totalRevenue(transactions));

console.log(revenueByCategory(transactions));

console.log(repeatBuyers(transactions));

console.log(topCategory(transactions));
module.exports = { repeatBuyers,totalRevenue,revenueByCategory,topCategory }