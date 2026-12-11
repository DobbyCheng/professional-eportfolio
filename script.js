'use strict';
// Original demonstration logic; all state stays in this browser tab.
function validateMtu(a, b, checking) {
  if (!a.trim() || !b.trim()) return ['insufficient', 'Insufficient information', 'Enter an MTU value for both endpoints.'];
  const positiveInteger = value => /^\+?\d+$/.test(value.trim()) && BigInt(value.trim()) > 0n;
  if (!positiveInteger(a) || !positiveInteger(b)) return ['invalid', 'Invalid input', 'Both MTU values must be positive integers.'];
  if (!checking) return ['bypassed', 'Comparison bypassed', 'Compatibility has not been established.'];
  if (BigInt(a.trim()) === BigInt(b.trim())) return ['compatible', 'Compatible', 'Both endpoint MTU values match.'];
  return ['mismatch', 'MTU mismatch', 'The endpoint MTU values differ.'];
}
const a = document.querySelector('#mtu-a');
const b = document.querySelector('#mtu-b');
const checking = document.querySelector('#checking');
function showResult(element, state, title, description) {
  element.dataset.state = state;
  element.querySelector('strong').textContent = title;
  element.querySelector('span').textContent = description;
}
function updateMtu() {
  const result = validateMtu(a.value, b.value, checking.checked);
  showResult(document.querySelector('#mtu-result'), ...result);
  document.querySelector('#connection').dataset.state = result[0];
  document.querySelector('#connection-icon').textContent = ({compatible:'=', mismatch:'≠', bypassed:'—', invalid:'!', insufficient:'?'})[result[0]];
}
[a,b,checking].forEach(input => input.addEventListener('input', updateMtu));
document.querySelector('#reset-mtu').addEventListener('click', () => { a.value='1600'; b.value='1450'; checking.checked=true; updateMtu(); });
const scenarios = {
  new: {states:['success','success','success','success','success'], details:['Request accepted.','Fictional resource created.','Creation and ownership recorded.','Workflow ownership confirmed.','Simulated resource cleaned up.'], result:['compatible','Resource cleaned up','Confirmed ownership permits cleanup of the newly created resource.']},
  existing: {states:['success','success','success','success','success'], details:['Request accepted.','Pre-existing resource identified.','Existing resource state recorded.','Pre-existing status confirmed.','Resource preserved; no removal.'], result:['compatible','Existing resource preserved','The workflow leaves the pre-existing resource intact.']},
  uncertain: {states:['success','success','success','inconclusive','skipped'], details:['Request accepted.','Operation simulated; ownership uncertain.','Uncertain ownership recorded.','Ownership could not be established.','Cleanup assessed and withheld; inspection required.'], result:['inconclusive','Inspection required','No automatic cleanup: resource ownership remains uncertain.']},
  unsupported: {states:['failed','skipped','skipped','skipped','skipped'], details:['Unsupported operation rejected.','Not executed.','No operation result to record.','Not performed.','Not performed.'], result:['failed','Request rejected','Validation failed. All remaining workflow stages were skipped.']}
};
const stages = [...document.querySelectorAll('#workflow li')];
const initialDetails = stages.map(stage => stage.querySelector('p').textContent);
const labels = {success:'Successful', failed:'Failed', skipped:'Skipped', inconclusive:'Inconclusive'};
function resetSimulation() {
  stages.forEach((stage,i) => { delete stage.dataset.state; stage.querySelector('.stage-status').textContent='Not run'; stage.querySelector('p').textContent=initialDetails[i]; });
  showResult(document.querySelector('#simulation-result'), 'ready','Ready to simulate','Select a scenario and run the workflow.');
}
document.querySelector('#run-simulation').addEventListener('click', () => {
  const scenario = scenarios[document.querySelector('#scenario').value];
  stages.forEach((stage,i) => { stage.dataset.state=scenario.states[i]; stage.querySelector('.stage-status').textContent=labels[scenario.states[i]]; stage.querySelector('p').textContent=scenario.details[i]; });
  showResult(document.querySelector('#simulation-result'), ...scenario.result);
});
document.querySelector('#scenario').addEventListener('change', resetSimulation);
document.querySelector('#reset-simulation').addEventListener('click', () => {document.querySelector('#scenario').value='new'; resetSimulation();});
updateMtu();
