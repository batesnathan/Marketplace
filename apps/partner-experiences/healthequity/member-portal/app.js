const accountData = {
  hsa: {
    title: 'Health Savings Account',
    summary:
      'Review balances, reimbursements, recent transactions, and investment activity in a simplified responsive shell.',
    balance: '$3,087.22',
    note: 'Invested: $1,012.48',
  },
  'dcfsa-2025': {
    title: 'Dependent Care FSA 2025',
    summary:
      'Historical dependent care funds are shown with claim deadlines and simple next-step actions.',
    balance: '$0.00',
    note: 'Claim it by 04/30/2026',
  },
  'dcfsa-2026': {
    title: 'Dependent Care FSA 2026',
    summary:
      'Active annual spending accounts can highlight availability windows, rules, and family-related tasks.',
    balance: '$348.02',
    note: 'Use from 01/01/2026 to 03/15/2027',
  },
  transit: {
    title: 'Transit',
    summary:
      'Commuter benefits fit well into the same account shell with card-order reminders and lightweight status messaging.',
    balance: 'Order by 04/10',
    note: 'Card order deadline: 08:59 PM PDT',
  },
  wellness: {
    title: 'Movement Money Full Time 2026',
    summary:
      'Wellness and incentive programs can reuse the same card, stats, and resource patterns with minimal variation.',
    balance: '$240.00',
    note: 'Use from 01/01/2026 to 12/15/2026',
  },
};

const buttons = document.querySelectorAll('[data-account]');
const fields = {
  title: document.querySelector('[data-field="title"]'),
  summary: document.querySelector('[data-field="summary"]'),
  balance: document.querySelector('[data-field="balance"]'),
  note: document.querySelector('[data-field="note"]'),
};

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.dataset.account;
    const data = accountData[key];
    if (!data) return;

    buttons.forEach((item) => item.classList.remove('is-active'));
    button.classList.add('is-active');

    fields.title.textContent = data.title;
    fields.summary.textContent = data.summary;
    fields.balance.textContent = data.balance;
    fields.note.textContent = data.note;
  });
});

const toggleButton = document.querySelector('.mobile-sidebar-toggle');
const shell = document.querySelector('#portalShell');

if (toggleButton && shell) {
  toggleButton.addEventListener('click', () => {
    const isOpen = shell.classList.toggle('sidebar-open');
    toggleButton.setAttribute('aria-expanded', String(isOpen));
  });
}
