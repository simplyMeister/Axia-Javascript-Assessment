 function checkEvenOdd() {
            var num = Number(document.getElementById('numberInput').value);
            var result = document.getElementById('result');
            if (isNaN(num) || document.getElementById('numberInput').value === "") {
                result.textContent = "Please enter a valid number.";
            } else if (num % 2 === 0) {
                result.textContent = num + " is an even number.";
            } else {
                result.textContent = num + " is an odd number.";
            }
        }