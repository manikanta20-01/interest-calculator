function calculateSimpleInterest(P, R, T) {
  return (P * R * T) / 100;
}

function calculateCompoundInterest(P, R, T, n = 1) {
  return P * Math.pow((1 + (R / (n * 100))), n * T) - P;
}

document.getElementById("calcForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const principal = parseFloat(document.getElementById("principal").value);
  const rate = parseFloat(document.getElementById("rate").value);
  const startDate = new Date(document.getElementById("start_date").value);
  const endDate = new Date(document.getElementById("end_date").value);
  const compound = document.getElementById("compound").checked;

  // Time calculations
  const timeDays = (endDate - startDate) / (1000 * 60 * 60 * 24);
  const timeYears = timeDays / 365;

  let interest, total;

  if (compound) {
    interest = calculateCompoundInterest(principal, rate, timeYears);
  } else {
    interest = calculateSimpleInterest(principal, rate, timeYears);
  }
  total = principal + interest;

  const interestPerDay = interest / timeDays;

  document.getElementById("result").innerHTML = `
    <h3>📊 Result</h3>
    <p><b>Principal:</b> ₹${principal.toFixed(2)}</p>
    <p><b>Rate:</b> ${rate}% per year</p>
    <p><b>Duration:</b> ${timeYears.toFixed(2)} years (${timeDays} days)</p>
    <p><b>Interest:</b> ₹${interest.toFixed(2)}</p>
    <p><b>Interest Per Day:</b> ₹${interestPerDay.toFixed(2)}</p>
    <p><b>Total Amount:</b> ₹${total.toFixed(2)}</p>
  `;
});

/* Change color when scrolling inside result */
const resultBox = document.getElementById("result");
resultBox.addEventListener("scroll", () => {
  let scrollPercent = resultBox.scrollTop / (resultBox.scrollHeight - resultBox.clientHeight);
  // interpolate color between light grey -> light blue
  let red = 249 - Math.floor(50 * scrollPercent);
  let green = 249 - Math.floor(100 * scrollPercent);
  let blue = 249;
  resultBox.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`;
});
