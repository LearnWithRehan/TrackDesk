import React, { useState } from 'react';
import './Billing.css';

const pricingPlans = [
  {
    name: 'Free',
    price: 0,
    duration: '/user/month',
    description: 'You are in free plan',
    storageUsage: 'You have used 0% of Storage',
    buttonText: 'CONTINUE WITH FREE',
    badgeTitle: 'Free Plan',
    features: [
      'Limited Users',
      'Computer Activity Monitoring',
      'Timesheet & Attendance Tracking',
      'Employee Screenshots Every 10 Minutes',
      'Last 14 days screenshot retention',
      'Email Support',
    ],
  },
  {
    name: 'Plus',
    price: 4999,
    duration: '/user/year',
    description: 'Billed Yearly',
    storageUsage: 'For long teams optimizing their work productivity for the long term',
    buttonText: 'CONTINUE WITH PLUS',
    badgeTitle: 'Best Value',
    features: [
      'Unlimited tracking',
      'Unlimited teams',
      'Computer Activity Monitoring',
      'Timesheet & Attendance Tracking',
      'Unlimited Storage',
      'Employee work screenshots every 5 minutes',
      'Up to 2 Teams',
      'Last 3 months screenshot retention',
      'Live Support',
    ],
  },
  {
    name: 'Pro',
    price: 7999,
    duration: '/user/year',
    description: 'Billed Yearly',
    storageUsage: 'For long teams optimizing their work productivity for the long term',
    buttonText: 'CONTINUE WITH PRO',
    badgeTitle: 'Premium',
    features: [
      'Everything in Plus',
      'Advanced Reporting',
      'Premium Support',
    ],
  },
];

const compareFeatures = [
  { name: 'Unlimited time tracking', values: [true, true, true] },
  { name: 'Real-time tracking', values: [true, true, true] },
  { name: 'Timesheet', values: [false, true, true] },
  { name: 'Timesheet approvals', values: [true, true, true] },
  { name: 'Add time entry for others', values: [false, false, true] },
  { name: 'Request time entry', values: [false, false, true] },
  { name: 'Break tracking', values: [true, true, true] },
  { name: 'Inactivity reminders', values: [false, false, true] },
  { name: 'Online/offline tracking', values: [false, false, true] },
];

const compareFeaturesTimetracking = [
  { name: 'App usage tracking', values: [true, true, true] },
  { name: 'Activity level tracking', values: [true, true, true] },
  { name: 'Daily activity monitoring', values: [false, true, true] },
  { name: 'Screenshot modes', values: [true, true, true] },
  { name: 'Screenshot frequency', values: [false, false, true] },
  { name: 'Screenshot data retention', values: [false, false, true] },
  { name: 'Activity description', values: [true, true, true] },
];

const Productivity = [
  {name: 'Productivity insights', values: [true,true,true] },
]

const Management = [
  { name: 'Unlimited members and teams', values: [true, true, true] },
  { name: 'Project management', values: [true, true, true] },
  { name: 'Project groups', values: [false, true, true] },
  { name: 'Task management', values: [true, true, true] },
  { name: 'Leave and holiday management', values: [false, false, true] },
  { name: 'Attendance management', values: [false, false, true] },
  { name: 'Shift Scheduling', values: [true, true, true] },
]

const Reporting = [
  { name: 'Hours tracked', values: [true, true, true] },
  { name: 'Timeline', values: [true, true, true] },
  { name: 'Activity level reports', values: [false, true, true] },
  { name: 'Attendance', values: [true, true, true] },
  { name: 'Statistics', values: [false, false, true] },
  { name: 'Task reports', values: [false, false, true] },
  { name: 'Leave reports', values: [true, true, true] },
]

const Reportingsec = [
  { name: 'Chat', values: [true, true, true] },
  { name: 'Chat and file history', values: [true, true, true] },
  { name: 'Chatbot', values: [false, true, true] },
  
]



const Billing = () => {
  const [activePlan, setActivePlan] = useState('monthly');
  const [showCompareTable, setShowCompareTable] = useState(false);
  const [selectedPlanCard, setSelectedPlanCard] = useState('Free'); // default selection

  return (
    <div className="billing-container">
      <h2 className="billing-title">Pricing Plans</h2>

      <div className="billing-toggle">
        <button
          className={`billing-toggle-btn ${activePlan === 'monthly' ? 'active' : ''}`}
          onClick={() => setActivePlan('monthly')}
        >
          Monthly
        </button>
        <button
          className={`billing-toggle-btn ${activePlan === 'yearly' ? 'active' : ''}`}
          onClick={() => setActivePlan('yearly')}
        >
          Yearly
        </button>
      </div>

      <div className="billing-plans">
        {pricingPlans.map((plan, index) => (
          <div className="billing-card" key={index}>
            <div className="badge">{plan.badgeTitle}</div>
            <h3 className="billing-plan-name">{plan.name}</h3>
            <div className="billing-price">
              ₹ {plan.price} <span>{plan.duration}</span>
            </div>
            <p className="billing-description">{plan.description}</p>
            <p className="billing-storage">{plan.storageUsage}</p>
            <button className="billing-btn">{plan.buttonText}</button>
            <ul className="billing-features">
              {plan.features.map((feature, i) => (
                <li key={i}>✔️ {feature}</li> 
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="companeandviewplan">
        <h1
          className="comparetitle"
          style={{ cursor: 'pointer', color: '#05445e' }}
          onClick={() => setShowCompareTable(!showCompareTable)}
        >
          Compare & View Plans with Full Details
        </h1>
      </div>

      {/* Compare Table + Side Cards */}
      {showCompareTable && (
        <div className="compare-section">
          {/* Left side - Compare Table */}
          <div className="compare-table">
            <h2 style={{ textAlign: 'left', color: '#1d1d4c', marginBottom: '10px' }}>PLANS</h2>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Time Tracking</th>
                    <th>Free</th>
                    <th>Plus</th>
                    <th>Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {compareFeatures.map((feature, index) => (
                    <tr key={index}>
                      <td>{feature.name}</td>
                      {feature.values.map((val, i) => (
                        <td key={i} className={val ? 'check' : 'cross'}>
                          {val ? '✔' : '✖'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Time Tracking</th>
                    <th>Free</th>
                    <th>Plus</th>
                    <th>Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {compareFeaturesTimetracking.map((feature, index) => (
                    <tr key={index}>
                      <td>{feature.name}</td>
                      {feature.values.map((val, i) => (
                        <td key={i} className={val ? 'check' : 'cross'}>
                          {val ? '✔' : '✖'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Productivity</th>
                    <th>Free</th>
                    <th>Plus</th>
                    <th>Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {Productivity.map((feature, index) => (
                    <tr key={index}>
                      <td>{feature.name}</td>
                      {feature.values.map((val, i) => (
                        <td key={i} className={val ? 'check' : 'cross'}>
                          {val ? '✔' : '✖'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Management</th>
                    <th>Free</th>
                    <th>Plus</th>
                    <th>Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {Management.map((feature, index) => (
                    <tr key={index}>
                      <td>{feature.name}</td>
                      {feature.values.map((val, i) => (
                        <td key={i} className={val ? 'check' : 'cross'}>
                          {val ? '✔' : '✖'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
             <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Reporting</th>
                    <th>Free</th>
                    <th>Plus</th>
                    <th>Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {Reporting.map((feature, index) => (
                    <tr key={index}>
                      <td>{feature.name}</td>
                      {feature.values.map((val, i) => (
                        <td key={i} className={val ? 'check' : 'cross'}>
                          {val ? '✔' : '✖'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody> 
              </table>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Reporting</th>
                    <th>Free</th>
                    <th>Plus</th>
                    <th>Premium</th>
                  </tr>
                </thead>
                <tbody>
                  {Reportingsec.map((feature, index) => (
                    <tr key={index}>
                      <td>{feature.name}</td>
                      {feature.values.map((val, i) => (
                        <td key={i} className={val ? 'check' : 'cross'}>
                          {val ? '✔' : '✖'}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right side - Plan Cards */}
          {/* <div className="side-plan-cards">
            {['Free', 'Plus', 'Premium'].map((plan) => (
              <div
                key={plan}
                className={`plan-card ${selectedPlanCard === plan ? 'selected' : ''}`}
                onClick={() => setSelectedPlanCard(plan)}
              >
                {plan === 'Plus' && (
                  <div className="best-value-badge">✨ Best Value</div>
                )}
                <h3>{plan}</h3>
                <button className="plan-select-btn">
                  {selectedPlanCard === plan ? 'Selected' : 'Try plan for free'}
                </button>
              </div>
            ))}
          </div> */}
        </div>
      )}
    </div>
  );
};

export default Billing;
