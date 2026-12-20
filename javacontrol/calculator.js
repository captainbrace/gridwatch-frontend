function updateCalculator() {
  const checked = document.querySelectorAll('.appliance:checked');
  let watts = 0;
  checked.forEach((el) => (watts += Number(el.value)));

  const hours = Number(document.getElementById('hoursRange').value);
  const wh = watts * hours;
  const batteryAh = Math.ceil((wh / 12) / 0.8);

  document.getElementById('hoursLabel').textContent = hours;
  document.getElementById('totalWatts').textContent = `${watts} W`;
  document.getElementById('totalWh').textContent = `${wh} Wh`;
  document.getElementById('batteryAh').textContent = `${batteryAh} Ah`;
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.appliance').forEach((el) => el.addEventListener('change', updateCalculator));
  document.getElementById('hoursRange').addEventListener('input', updateCalculator);
  updateCalculator();
});