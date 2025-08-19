function findSeason() {
            let month = document.getElementById('monthInput').value.trim();
            let monthLower = month.toLowerCase();
            let season = '';
            if (["september", "october", "november"].includes(monthLower)) {
                season = "Autumn";
            } else if (["december", "january", "february"].includes(monthLower)) {
                season = "Winter";
            } else if (["march", "april", "may"].includes(monthLower)) {
                season = "Spring";
            } else if (["june", "july", "august"].includes(monthLower)) {
                season = "Summer";
            } else {
                document.getElementById('result').textContent = "Please enter a valid month.";
                return;
            }
            // Capitalize the first letter for output
            let displayMonth = month.charAt(0).toUpperCase() + month.slice(1).toLowerCase();
            document.getElementById('result').textContent = displayMonth + " is in " + season + ".";
        }