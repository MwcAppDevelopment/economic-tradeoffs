const lessons = [
  {
    title: 'Scarcity and Choice',
    text: 'Resources are limited, so every decision means giving up something else. That sacrificed option is your opportunity cost.'
  },
  {
    title: 'Supply and Demand',
    text: 'Prices often move to balance what producers want to sell and what buyers want to buy.'
  },
  {
    title: 'Incentives',
    text: 'People and firms change behavior when rewards, penalties, or constraints change.'
  },
  {
    title: 'Productivity and Growth',
    text: 'Long-run growth depends on producing more output with the same inputs through skills, technology, and capital.'
  },
  {
    title: 'Inflation and Employment',
    text: 'Policies that boost demand can reduce unemployment in the short run, but may also increase inflation pressure.'
  }
];

const scenarios = {
  taxPolicy: {
    name: 'Tax Policy Trade-off',
    controls: [
      { id: 'taxRate', label: 'Tax Rate (%)', min: 0, max: 60, step: 1, defaultValue: 25 },
      { id: 'publicSpendEfficiency', label: 'Public Spending Efficiency', min: 0, max: 100, step: 1, defaultValue: 60 }
    ],
    evaluate: ({ taxRate, publicSpendEfficiency }) => {
      const businessInvestment = clamp(100 - taxRate * 1.1 + publicSpendEfficiency * 0.2, 0, 100);
      const publicServices = clamp(taxRate * 1.0 + publicSpendEfficiency * 0.5, 0, 100);
      const inequalityReduction = clamp(taxRate * 0.8 + publicSpendEfficiency * 0.3, 0, 100);

      return {
        metrics: [
          { label: 'Business Investment', value: businessInvestment, direction: 'higher-better' },
          { label: 'Public Services', value: publicServices, direction: 'higher-better' },
          { label: 'Inequality Reduction', value: inequalityReduction, direction: 'higher-better' }
        ],
        explanation:
          'Higher taxes can fund stronger public services and redistribution, but can dampen private investment if rates rise too far.'
      };
    }
  },
  climatePolicy: {
    name: 'Climate Regulation Trade-off',
    controls: [
      { id: 'carbonPrice', label: 'Carbon Price ($/ton)', min: 0, max: 200, step: 5, defaultValue: 50 },
      { id: 'greenSubsidy', label: 'Green Subsidy Level', min: 0, max: 100, step: 1, defaultValue: 40 }
    ],
    evaluate: ({ carbonPrice, greenSubsidy }) => {
      const emissionsReduction = clamp(carbonPrice * 0.45 + greenSubsidy * 0.55, 0, 100);
      const shortRunConsumerCost = clamp(carbonPrice * 0.35 - greenSubsidy * 0.2 + 20, 0, 100);
      const cleanTechJobs = clamp(greenSubsidy * 0.7 + carbonPrice * 0.2 + 10, 0, 100);

      return {
        metrics: [
          { label: 'Emissions Reduction', value: emissionsReduction, direction: 'higher-better' },
          { label: 'Short-run Consumer Cost', value: shortRunConsumerCost, direction: 'lower-better' },
          { label: 'Clean-tech Jobs', value: cleanTechJobs, direction: 'higher-better' }
        ],
        explanation:
          'Pricing carbon and subsidizing green innovation can cut emissions, but consumer prices may rise in the short run before efficiency gains appear.'
      };
    }
  },
  monetaryPolicy: {
    name: 'Interest Rate Trade-off',
    controls: [
      { id: 'interestRate', label: 'Interest Rate (%)', min: 0, max: 12, step: 0.25, defaultValue: 4 },
      { id: 'consumerConfidence', label: 'Consumer Confidence', min: 0, max: 100, step: 1, defaultValue: 55 }
    ],
    evaluate: ({ interestRate, consumerConfidence }) => {
      const inflationPressure = clamp(75 - interestRate * 5 + consumerConfidence * 0.25, 0, 100);
      const unemploymentRisk = clamp(20 + interestRate * 5 - consumerConfidence * 0.2, 0, 100);
      const creditGrowth = clamp(95 - interestRate * 6 + consumerConfidence * 0.2, 0, 100);

      return {
        metrics: [
          { label: 'Inflation Pressure', value: inflationPressure, direction: 'lower-better' },
          { label: 'Unemployment Risk', value: unemploymentRisk, direction: 'lower-better' },
          { label: 'Credit Growth', value: creditGrowth, direction: 'higher-better' }
        ],
        explanation:
          'Raising interest rates can cool inflation but often slows borrowing and growth, increasing unemployment risk if policy becomes too restrictive.'
      };
    }
  }
};

const lessonGrid = document.getElementById('lesson-grid');
const scenarioSelect = document.getElementById('scenario');
const controlsEl = document.getElementById('controls');
const metricsEl = document.getElementById('metrics');
const explanationEl = document.getElementById('explanation');

for (const lesson of lessons) {
  const card = document.createElement('article');
  card.className = 'lesson-card';
  card.innerHTML = `<h3>${lesson.title}</h3><p>${lesson.text}</p>`;
  lessonGrid.appendChild(card);
}

for (const [key, scenario] of Object.entries(scenarios)) {
  const option = document.createElement('option');
  option.value = key;
  option.textContent = scenario.name;
  scenarioSelect.appendChild(option);
}

scenarioSelect.addEventListener('change', renderScenario);

function renderScenario() {
  const scenario = scenarios[scenarioSelect.value];
  controlsEl.innerHTML = '';

  for (const control of scenario.controls) {
    const group = document.createElement('div');
    group.className = 'control-group';

    const label = document.createElement('label');
    label.setAttribute('for', control.id);

    const labelText = document.createElement('span');
    labelText.textContent = control.label;

    const valueText = document.createElement('span');
    valueText.id = `${control.id}-value`;
    valueText.textContent = control.defaultValue;

    label.appendChild(labelText);
    label.appendChild(valueText);

    const input = document.createElement('input');
    input.type = 'range';
    input.id = control.id;
    input.min = control.min;
    input.max = control.max;
    input.step = control.step;
    input.value = control.defaultValue;

    input.addEventListener('input', () => {
      valueText.textContent = input.value;
      renderResults();
    });

    group.appendChild(label);
    group.appendChild(input);
    controlsEl.appendChild(group);
  }

  renderResults();
}

function renderResults() {
  const scenario = scenarios[scenarioSelect.value];
  const values = {};

  for (const control of scenario.controls) {
    const input = document.getElementById(control.id);
    values[control.id] = Number(input.value);
  }

  const result = scenario.evaluate(values);
  metricsEl.innerHTML = '';

  for (const metric of result.metrics) {
    const item = document.createElement('div');
    item.className = 'metric';

    const rating = quality(metric.value, metric.direction);
    const width = `${Math.round(metric.value)}%`;

    item.innerHTML = `
      <div class="metric-header">
        <span>${metric.label}</span>
        <strong>${metric.value.toFixed(1)}</strong>
      </div>
      <div class="meter">
        <div class="meter-fill ${rating}" style="width:${width}"></div>
      </div>
    `;

    metricsEl.appendChild(item);
  }

  explanationEl.textContent = result.explanation;
}

function quality(value, direction) {
  if (direction === 'higher-better') {
    if (value >= 70) return 'good';
    if (value >= 40) return 'warn';
    return 'bad';
  }

  if (value <= 30) return 'good';
  if (value <= 60) return 'warn';
  return 'bad';
}

function clamp(num, min, max) {
  return Math.max(min, Math.min(max, num));
}

scenarioSelect.value = 'taxPolicy';
renderScenario();
