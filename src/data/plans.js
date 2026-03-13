const plans = [
  {
    name: 'Starter',
    price: 2900,
    cycle: 'per month',
    features: [
      { text: 'Gym Floor Access', ok: true },
      { text: 'Cardio Equipment', ok: true },
      { text: 'Locker Room', ok: true },
      { text: '2 Classes / Month', ok: true },
      { text: 'Personal Training', ok: false },
      { text: '24/7 Access', ok: false }
    ],
    badge: ''
  },
  {
    name: 'Pro Athlete',
    price: 5900,
    cycle: 'per month',
    features: [
      { text: 'Full Gym Access', ok: true },
      { text: 'Unlimited Classes', ok: true },
      { text: 'Locker + Towels', ok: true },
      { text: '24/7 Access', ok: true },
      { text: '2 PT Sessions/month', ok: true },
      { text: 'Nutrition Plan', ok: true }
    ],
    badge: 'Most Popular'
  },
  {
    name: 'Elite Beast',
    price: 9900,
    cycle: 'per month',
    features: [
      { text: 'Full Gym Access', ok: true },
      { text: 'Unlimited Classes', ok: true },
      { text: 'Priority 24/7 Access', ok: true },
      { text: 'Unlimited PT Sessions', ok: true },
      { text: 'Custom Nutrition Plan', ok: true },
      { text: 'Dedicated Elite Coach', ok: true }
    ],
    badge: ''
  }
];

export default plans;

