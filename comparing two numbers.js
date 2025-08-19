let a = 4;
        let b = 3;
        // Part A – Using if...else
        let resultA = '';
        if (a > b) {
            resultA = a + ' is greater than ' + b;
        } else if (a < b) {
            resultA = a + ' is less than ' + b;
        } else {
            resultA = a + ' is equal to ' + b;
        }
        document.getElementById('partA').textContent = 'Part A: ' + resultA;

        // Part B – Using the Ternary Operator
        let resultB = a > b ? (a + ' is greater than ' + b) : (a < b ? (a + ' is less than ' + b) : (a + ' is equal to ' + b));
        document.getElementById('partB').textContent = 'Part B: ' + resultB;