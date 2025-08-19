 var myAge = 25;
        document.getElementById('myAge').textContent = myAge;
        function compareAges() {
            var userAge = Number(document.getElementById('userAge').value);
            var result = document.getElementById('result');
            if (isNaN(userAge) || document.getElementById('userAge').value === "") {
                result.textContent = "Please enter a valid number for your age.";
            } else if (userAge > myAge) {
                result.textContent = "You are " + (userAge - myAge) + " years older than me.";
            } else if (userAge < myAge) {
                result.textContent = "I am " + (myAge - userAge) + " years older than you.";
            } else {
                result.textContent = "We are the same age!";
            }
        }