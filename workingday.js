 function checkDay() {
            let day = document.getElementById('dayInput').value.trim();
            let dayLower = day.toLowerCase();
            let resultText = '';
            if (dayLower === "saturday" || dayLower === "sunday") {
                resultText = capitalize(day) + " is a weekend.";
            } else if (["monday", "tuesday", "wednesday", "thursday", "friday"].includes(dayLower)) {
                resultText = capitalize(day) + " is a working day.";
            } else {
                resultText = "Please enter a valid day of the week.";
            }
            document.getElementById('result').textContent = resultText;
        }
        function capitalize(str) {
            return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
        }