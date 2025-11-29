function calculateBill() {
    const unit = parseFloat(document.getElementById('unit').value);
    let result = 0;

    if (unit <= 100) {
        result = unit * 5;
    } 
    else if (unit <= 200) {
        result = (100 * 5) + (unit - 100) * 7;
    } 
    else {
        result = (100 * 5) + (100 * 7) + (unit - 200) * 10;
    }

    document.getElementById('result').textContent = 
        `Total Electricity Bill: Rs. ${result}`;
}
