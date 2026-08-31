function calculateLoan() {

    let principal = parseFloat(
        document.getElementById("loanAmount").value
    );

    let annualRate = parseFloat(
        document.getElementById("interestRate").value
    );

    let months = parseInt(
        document.getElementById("loanPeriod").value
    );

    if (isNaN(principal) || isNaN(annualRate) || isNaN(months)) {

        document.getElementById("loanResult").innerHTML =
            "Please enter all loan details.";

        return;
    }

    let monthlyRate = annualRate / 12 / 100;

    let monthlyPayment;

    if (monthlyRate === 0) {

        monthlyPayment = principal / months;

    } else {

        monthlyPayment =
            principal *
            monthlyRate *
            Math.pow(1 + monthlyRate, months) /
            (Math.pow(1 + monthlyRate, months) - 1);
    }

    let totalPayment = monthlyPayment * months;

    let totalInterest = totalPayment - principal;

    document.getElementById("loanResult").innerHTML = `

        <h3>Loan Results</h3>

        <p>
        <strong>Monthly Payment:</strong>
        UGX ${monthlyPayment.toLocaleString()}
        </p>

        <p>
        <strong>Total Interest:</strong>
        UGX ${totalInterest.toLocaleString()}
        </p>

        <p>
        <strong>Total Amount Payable:</strong>
        UGX ${totalPayment.toLocaleString()}
        </p>
    `;
}


function calculateSavings() {

    let initial =
        parseFloat(document.getElementById("initialDeposit").value);

    let monthly =
        parseFloat(document.getElementById("monthlyContribution").value);

    let annualRate =
        parseFloat(document.getElementById("savingsRate").value);

    let months =
        parseInt(document.getElementById("savingMonths").value);

    if (
        isNaN(initial) ||
        isNaN(monthly) ||
        isNaN(annualRate) ||
        isNaN(months)
    ) {

        document.getElementById("savingsResult").innerHTML =
            "Please enter all savings details.";

        return;
    }

    let monthlyRate = annualRate / 12 / 100;

    let futureInitial =
        initial * Math.pow(1 + monthlyRate, months);

    let futureMonthly;

    if (monthlyRate === 0) {

        futureMonthly = monthly * months;

    } else {

        futureMonthly =
            monthly *
            ((Math.pow(1 + monthlyRate, months) - 1)
            / monthlyRate);
    }

    let finalAmount = futureInitial + futureMonthly;

    let totalDeposited = initial + (monthly * months);

    let interest = finalAmount - totalDeposited;

    document.getElementById("savingsResult").innerHTML = `

        <h3>Savings Results</h3>

        <p>
        <strong>Total Deposited:</strong>
        UGX ${totalDeposited.toLocaleString()}
        </p>

        <p>
        <strong>Interest Earned:</strong>
        UGX ${interest.toLocaleString()}
        </p>

        <p>
        <strong>Estimated Final Balance:</strong>
        UGX ${finalAmount.toLocaleString()}
        </p>
    `;
}


function convertCurrency() {

    let amount =
        parseFloat(document.getElementById("currencyAmount").value);

    let from =
        document.getElementById("fromCurrency").value;

    let to =
        document.getElementById("toCurrency").value;

    if (isNaN(amount)) {

        document.getElementById("currencyResult").innerHTML =
            "Please enter an amount.";

        return;
    }

    /*
       Example fixed rates for demonstration.
       For a real banking application,
       these should come from a trusted exchange-rate source.
    */

    const rates = {

        UGX: 1,
        USD: 3700,
        EUR: 4300,
        GBP: 5000

    };

    let amountInUGX = amount * rates[from];

    let convertedAmount =
        amountInUGX / rates[to];

    document.getElementById("currencyResult").innerHTML = `

        <h3>Conversion Result</h3>

        <p>
        ${amount.toLocaleString()} ${from}
        =
        <strong>
        ${convertedAmount.toLocaleString(undefined, {
            maximumFractionDigits: 2
        })} ${to}
        </strong>
        </p>

    `;
}