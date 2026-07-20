const tableBody = document.getElementById('transaction-table-body');
const transactionForm = document.getElementById('transaction-form');
const totalBalanceEl = document.getElementById('total-balance');
const totalIncomeEl = document.getElementById('total-income');
const totalExpenseEl = document.getElementById('total-expense');
const userBadge = document.getElementById('user-status-badge');

let currentUserEmail = "";
let guestTransactions = JSON.parse(localStorage.getItem('guest_tx')) || [];
let isGuestMode = true;
