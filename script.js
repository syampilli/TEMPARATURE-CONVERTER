function roundToTwo(num) {
  return Math.round(num * 100) / 100;
}

document.getElementById('convertBtn').addEventListener('click', () => {
  const tempInput = document.getElementById('tempInput').value.trim();
  const unitRadios = document.getElementsByName('unit');
  const resultDiv = document.getElementById('result');
  resultDiv.classList.remove('error');
  resultDiv.textContent = '';

  if (tempInput === '' || isNaN(tempInput)) {
    resultDiv.textContent = 'Please enter a valid number!';
    resultDiv.classList.add('error');
    return;
  }

  const temp = parseFloat(tempInput);
  let inputUnit = null;
  for (const radio of unitRadios) {
    if (radio.checked) {
      inputUnit = radio.value;
      break;
    }
  }

  let celsius, fahrenheit, kelvin;

  switch(inputUnit) {
    case 'C':
      celsius = temp;
      fahrenheit = roundToTwo((temp * 9/5) + 32);
      kelvin = roundToTwo(temp + 273.15);
      break;
    case 'F':
      celsius = roundToTwo((temp - 32) * 5/9);
      fahrenheit = temp;
      kelvin = roundToTwo(celsius + 273.15);
      break;
    case 'K':
      celsius = roundToTwo(temp - 273.15);
      fahrenheit = roundToTwo((celsius * 9/5) + 32);
      kelvin = temp;
      break;
    default:
      resultDiv.textContent = 'Please select a unit!';
      resultDiv.classList.add('error');
      return;
  }

  let output = `Converted temperatures from ${temp}°${inputUnit}:<br>`;
  if(inputUnit !== 'C') output += `Celsius: ${celsius} °C<br>`;
  if(inputUnit !== 'F') output += `Fahrenheit: ${fahrenheit} °F<br>`;
  if(inputUnit !== 'K') output += `Kelvin: ${kelvin} K`;

  resultDiv.innerHTML = output;
});
