let account = {accountNumber: 123456, balance: 1000}; // Non-encapsulated object

console.log(account.accountNumber,account.balance); // Accessing account number directly
account.balance = -500; // Modifying balance directly eans write


function openAccount(accountNumber, initialBalance) {
    console.log("Opening account with number:", accountNumber, "and initial balance:", initialBalance);

    let balance = initialBalance; // Private variable

    return { // Exposing functions , not he data directly
        displayInfo: function() {
            if (balance < 0) {
                console.log("Warning: Negative balance!");
            }
            console.log("Account Number:", accountNumber, "Balance:", balance);
        },
        
        deposit: function(amount) {
            accountNumber = accountNumber; // Accessing account number from closure
            console.log("Depositing amount:", amount, "to account number:", accountNumber);
            balance += amount; // Modifying private variable
        }

    }
}

let encapsulatedAccount = openAccount(123456, 1000);
console.log(encapsulatedAccount.accountNumber, encapsulatedAccount.initialBalance); // undefined, cannot access directly

encapsulatedAccount.displayInfo(); // Accessing account info through method
encapsulatedAccount.deposit(500); // Depositing money through method
encapsulatedAccount.displayInfo(); // Displaying updated account info

console.log(encapsulatedAccount.deposit); // undefined, cannot access directly