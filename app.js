// Intentional bugs included

function getQuote() {
  const customerName = document.getElementById('name').value;

  // Bug: using undefined variable "customeName"
  console.log("Generating quote for " + customeName);

  fetch('https://api.example.comm/quote') // Bug: typo in domain
    .then(response => response.json())
    .then(data => {
      document.getElementById('quote').innerText = data.quote;
    })
    .catch(err => {
      console.error('Error fetching quote:', err);
    });
}
