const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');
const search = document.getElementById('search');

// Update this to point to your API
const API_URL = 'http://localhost:4000/api/expenses';
// const API_URL = `http://localhost:${process.env.PORT}/api/expenses`;

// 1. Fetch transactions from backend
async function getTransactions() {
  const res = await fetch(API_URL);
  const data = await res.json();
  
  // The backend returns { data: [...] }
  const transactions = data.data;

  // Clear list and UI
  list.innerHTML = '';
  transactions.forEach(addTransactionDOM);
  updateValues(transactions);
}

// 2. Add transaction to DOM
function addTransactionDOM(transaction) {
  // Get sign
  const sign = transaction.amount < 0 ? '-' : '+';
  const item = document.createElement('li');

  // Add class based on value
  item.classList.add(transaction.amount < 0 ? 'minus' : 'plus');

  item.innerHTML = `
    ${transaction.title || 'Expense'} 
    <span>${sign}₹${Math.abs(transaction.amount)}</span> 
    <button class="delete-btn" onclick="removeTransaction('${transaction._id}')">x</button>
  `;

  list.appendChild(item);
}

// 3. Update the balance, income and expense
function updateValues(transactions) {
  const amounts = transactions.map(transaction => transaction.amount);

  const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);
  
  const income = amounts
    .filter(item => item > 0)
    .reduce((acc, item) => (acc += item), 0)
    .toFixed(2);

  const expense = (
    amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) *
    -1
  ).toFixed(2);

  balance.innerText = `₹${total}`;
  money_plus.innerText = `+₹${income}`;
  money_minus.innerText = `-₹${expense}`;
}

// 4. Add new transaction via API
async function addTransaction(e) {
  e.preventDefault();

  if (text.value.trim() === '' || amount.value.trim() === '') {
    alert('Please add a text and amount');
    return;
  }

  const transaction = {
    // Note: We are using 'category' as text for now to match your model
    title: text.value, 
    amount: +amount.value,
    date: new Date()
  };

  try {
    const res = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(transaction)
    });

    if(res.ok) {
       // Refresh list
       getTransactions();
       text.value = '';
       amount.value = '';
    }
  } catch (err) {
    console.error(err);
  }
}

// 5. Delete transaction via API
async function removeTransaction(id) {
    try {
        await fetch(`${API_URL}/${id}`, {
            method: 'DELETE'
        });
        // Reload the list
        getTransactions();
    } catch (err) {
        console.error(err);
    }
}


//function to get search results
// 🔍 Search Functionality
async function searchExpenses(e) {
    const searchTerm = e.target.value.trim();

    // 1. If empty, reset to show ALL transactions
    if (searchTerm === '') {
        getTransactions();
        return;
    }

    // 2. Fetch from Search API
    try {
        const res = await fetch(`${API_URL}/search?q=${searchTerm}`);
        const data = await res.json();

        // 3. Clear current list
        list.innerHTML = '';

        // 4. Handle Results
        if (data.data.length === 0) {
            list.innerHTML = '<p style="text-align:center; color:#777;">No matches found</p>';
        } else {
            // Re-use your existing DOM function to draw the items!
            data.data.forEach(addTransactionDOM);
        }
    } catch (err) {
        console.error('Search failed:', err);
    }
}
// Event Listeners
form.addEventListener('submit', addTransaction);
search.addEventListener('input', searchExpenses);

// Initial Load
getTransactions();