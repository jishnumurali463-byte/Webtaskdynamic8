const form = document.getElementById("bmrForm");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", function (e) {
  e.preventDefault();

 
  resultDiv.innerHTML = `<span class="text-secondary">Calculating...</span>`;

  
    const age = parseInt(document.getElementById("age").value);
    const gender = document.getElementById("gender").value;
    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value);

    let bmr;

    if (gender === "male") {
      bmr = 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    } else if (gender === "female") {
      bmr = 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
    } else {
      resultDiv.innerHTML = `<span class="text-danger">Please select a valid gender</span>`;
      return;
    }

    resultDiv.innerHTML = 
      `Your Basal Metabolic Rate (BMR) is <span class="text-primary">${bmr.toFixed(2)}</span> calories/day.`;

});
