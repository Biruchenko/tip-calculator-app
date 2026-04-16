const billAmountInput = document.getElementById('bill-amount');
const numberOfPeopleInput = document.getElementById('people-number');
const billButtonPersent = document.querySelectorAll('.bill__button');
const customBill = document.getElementById('custom-bill');
const customInput = document.getElementById('custom-bill-amount');
const customConfirmBtn = document.getElementById('custom-bill-button');
const customBillCloseBtn = document.getElementById('custom-bill-close-btn');
const tipAmountValueResult = document.getElementById('tip-amount-value-result');
const totalAmountValueResult = document.getElementById(
	'total-amount-value-result',
);
const resetBtn = document.getElementById('reset-btn');

let selectedPercent = 0;
let billAmount = 0;

billButtonPersent.forEach((btn) => {
	btn.addEventListener('click', () => {
		const percent = btn.dataset.percent;
		if (percent === 'custom') {
			openCustomBill();
		} else {
			selectedPercent = parseInt(percent);
			billButtonPersent.forEach((btn) => btn.classList.remove('active'));
			btn.classList.add('active');
			calculateTip();
		}
	});
});

function openCustomBill() {
	customBill.style.display = 'flex';
	document.body.style.overflow = 'hidden';
}
function closeCustomBill() {
	customBill.style.display = 'none';
	document.body.style.overflow = '';
}
customBillCloseBtn.addEventListener('click', () => {
	closeCustomBill();
});

document.addEventListener('keydown', (e) => {
	if (e.key === 'Escape' && customBill.style.display === 'flex') {
		closeCustomBill();
	}
});

customBill.addEventListener('click', (e) => {
	if (e.target === customBill) {
		closeCustomBill();
	}
});

customConfirmBtn.addEventListener('click', () => {
	const customPercent = customInput.value;
	selectedPercent = parseInt(customPercent);
	customBill.style.display = 'none';
	document.body.style.overflow = '';
	calculateTip();
});

function formatCurrency(amount) {
	return '$' + amount.toFixed(2);
}

function calculateTip() {
	billAmount = parseFloat(billAmountInput.value);
	const numberOfPeople = parseInt(numberOfPeopleInput.value);

	if (!billAmount || !selectedPercent || !numberOfPeople) {
		tipAmountValueResult.textContent = '$0.00';
		totalAmountValueResult.textContent = '$0.00';
		return;
	}

	let tipAmount = (billAmount * selectedPercent) / 100;
	let totalAmount = billAmount + tipAmount;
	let perPersonAmount = totalAmount / numberOfPeople;
	let tipPerPerson = tipAmount / numberOfPeople;

	tipAmountValueResult.textContent = formatCurrency(tipPerPerson);
	totalAmountValueResult.textContent = formatCurrency(perPersonAmount);
}

billAmountInput.addEventListener('input', calculateTip);
numberOfPeopleInput.addEventListener('input', calculateTip);

function resetTipCalculator() {
	billAmountInput.value = '';
	numberOfPeopleInput.value = '';
	selectedPercent = 0;

	tipAmountValueResult.textContent = '$0.00';
	totalAmountValueResult.textContent = '$0.00';

	billButtonPersent.forEach((btn) => btn.classList.remove('active'));
}
resetBtn.addEventListener('click', resetTipCalculator);
