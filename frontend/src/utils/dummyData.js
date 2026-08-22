// Owner: Frontend Lead | Last modified: 2026-08-22

export const DUMMY_STATS = {
  total_complaints_today: 8247,
  active_hotspots: 34,
  alerts_fired_today: 12,
  funds_frozen_crores: 47.3,
  conversion_rate_fir: "2.2%",
  avg_prediction_lead_time_hours: 4.8,
  recovery_rate_projected: "25.0%",
  active_lea_deployments: 19
};

export const DUMMY_HOTSPOTS = [
  { id: 'hs-1', lat: 28.6139, lng: 77.2090, district: 'Central Delhi', state: 'Delhi', intensity: 0.95, risk_score: 0.92, crime_type: 'Digital Arrest Scam', predicted_window: 'Next 2-4 hrs' },
  { id: 'hs-2', lat: 28.7041, lng: 77.1025, district: 'Rohini', state: 'Delhi', intensity: 0.82, risk_score: 0.85, crime_type: 'Investment Fraud', predicted_window: 'Next 1-3 hrs' },
  { id: 'hs-3', lat: 26.8467, lng: 80.9462, district: 'Lucknow', state: 'Uttar Pradesh', intensity: 0.88, risk_score: 0.89, crime_type: 'KYC Update Mule Ring', predicted_window: 'Next 3-6 hrs' },
  { id: 'hs-4', lat: 26.4499, lng: 80.3319, district: 'Kanpur Nagar', state: 'Uttar Pradesh', intensity: 0.76, risk_score: 0.78, crime_type: 'Job Offer Fraud', predicted_window: 'Next 4-8 hrs' },
  { id: 'hs-5', lat: 27.1767, lng: 78.0081, district: 'Agra', state: 'Uttar Pradesh', intensity: 0.72, risk_score: 0.74, crime_type: 'OTP / SIM Swap', predicted_window: 'Next 2-5 hrs' },
  { id: 'hs-6', lat: 25.5941, lng: 85.1376, district: 'Patna', state: 'Bihar', intensity: 0.91, risk_score: 0.94, crime_type: 'Digital Arrest Scam', predicted_window: 'Immediate (1-2 hrs)' },
  { id: 'hs-7', lat: 24.7955, lng: 85.0002, district: 'Gaya', state: 'Bihar', intensity: 0.68, risk_score: 0.69, crime_type: 'Mule Account Cashout', predicted_window: 'Next 6-12 hrs' },
  { id: 'hs-8', lat: 25.2425, lng: 86.9842, district: 'Bhagalpur', state: 'Bihar', intensity: 0.65, risk_score: 0.67, crime_type: 'Part-Time Task Fraud', predicted_window: 'Next 5-10 hrs' },
  { id: 'hs-9', lat: 24.2170, lng: 86.6433, district: 'Deoghar', state: 'Jharkhand', intensity: 0.94, risk_score: 0.96, crime_type: 'Cyber Syndicate Mule Hub', predicted_window: 'Immediate (< 2 hrs)' },
  { id: 'hs-10', lat: 24.1800, lng: 86.3000, district: 'Giridih', state: 'Jharkhand', intensity: 0.85, risk_score: 0.88, crime_type: 'Phishing / Call Center', predicted_window: 'Next 2-4 hrs' },
  { id: 'hs-11', lat: 23.3441, lng: 85.3096, district: 'Ranchi', state: 'Jharkhand', intensity: 0.79, risk_score: 0.81, crime_type: 'Investment App Fraud', predicted_window: 'Next 3-6 hrs' },
  { id: 'hs-12', lat: 19.0760, lng: 72.8777, district: 'Mumbai Suburban', state: 'Maharashtra', intensity: 0.96, risk_score: 0.95, crime_type: 'Crypto Trading Fraud', predicted_window: 'Immediate (< 1 hr)' },
  { id: 'hs-13', lat: 18.5204, lng: 73.8567, district: 'Pune', state: 'Maharashtra', intensity: 0.84, risk_score: 0.87, crime_type: 'Corporate Impersonation', predicted_window: 'Next 2-4 hrs' },
  { id: 'hs-14', lat: 19.9975, lng: 73.7898, district: 'Nashik', state: 'Maharashtra', intensity: 0.63, risk_score: 0.65, crime_type: 'E-commerce Refund Fraud', predicted_window: 'Next 6-8 hrs' },
  { id: 'hs-15', lat: 12.9716, lng: 77.5946, district: 'Bengaluru Urban', state: 'Karnataka', intensity: 0.92, risk_score: 0.93, crime_type: 'Digital Arrest Scam', predicted_window: 'Next 1-3 hrs' },
  { id: 'hs-16', lat: 26.9124, lng: 75.7873, district: 'Jaipur', state: 'Rajasthan', intensity: 0.83, risk_score: 0.86, crime_type: 'Sextortion / Blackmail', predicted_window: 'Next 2-5 hrs' },
  { id: 'hs-17', lat: 27.5530, lng: 76.6346, district: 'Alwar', state: 'Rajasthan', intensity: 0.89, risk_score: 0.91, crime_type: 'Mule Account Ring', predicted_window: 'Immediate (< 2 hrs)' },
  { id: 'hs-18', lat: 22.5726, lng: 88.3639, district: 'Kolkata', state: 'West Bengal', intensity: 0.81, risk_score: 0.84, crime_type: 'Fake Stock Trading App', predicted_window: 'Next 3-6 hrs' },
  { id: 'hs-19', lat: 17.3850, lng: 78.4867, district: 'Hyderabad', state: 'Telangana', intensity: 0.87, risk_score: 0.89, crime_type: 'Loan App Harassment', predicted_window: 'Next 2-4 hrs' },
  { id: 'hs-20', lat: 23.0225, lng: 72.5714, district: 'Ahmedabad', state: 'Gujarat', intensity: 0.78, risk_score: 0.80, crime_type: 'Credit Card Fraud Ring', predicted_window: 'Next 4-8 hrs' }
];

export const DUMMY_ALERTS = [
  {
    id: 'ALT-9801',
    timestamp: '2026-08-22T12:30:00Z',
    state: 'Delhi',
    district: 'Central Delhi',
    lat: 28.6139,
    lng: 77.2090,
    risk_score: 0.94,
    severity: 'High',
    crime_type: 'Digital Arrest Scam',
    amount_at_risk: 4500000,
    predicted_window: 'Next 2-4 hrs',
    target_banks: ['State Bank of India', 'HDFC Bank'],
    mule_accounts: 3,
    status: 'Active',
    blockchain_tx: '0x8f3c4e912b7a905d61e4d3c87e21a5b6c7d8e9f0123456789abcdef012345678',
    recommendation: 'Immediate alert dispatch to Connaught Place LEA patrol & freeze nodal accounts.'
  },
  {
    id: 'ALT-9802',
    timestamp: '2026-08-22T12:15:00Z',
    state: 'Maharashtra',
    district: 'Mumbai Suburban',
    lat: 19.0760,
    lng: 72.8777,
    risk_score: 0.91,
    severity: 'High',
    crime_type: 'Crypto Trading Fraud',
    amount_at_risk: 12800000,
    predicted_window: 'Immediate (< 1 hr)',
    target_banks: ['ICICI Bank', 'Axis Bank'],
    mule_accounts: 7,
    status: 'Active',
    blockchain_tx: '0x9a4d3e821c6b814e52f3c2b76d10a4b5c6d7e8f90123456789abcdef01234567',
    recommendation: 'Trigger automated layer-2 freeze via CFCFRMS gateway.'
  },
  {
    id: 'ALT-9803',
    timestamp: '2026-08-22T11:45:00Z',
    state: 'Jharkhand',
    district: 'Deoghar',
    lat: 24.2170,
    lng: 86.6433,
    risk_score: 0.96,
    severity: 'High',
    crime_type: 'Cyber Syndicate Mule Hub',
    amount_at_risk: 7400000,
    predicted_window: 'Immediate (< 2 hrs)',
    target_banks: ['Punjab National Bank', 'Bank of India'],
    mule_accounts: 12,
    status: 'Active',
    blockchain_tx: '0x1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f012345',
    recommendation: 'Deploy Cyber Commandos unit to ATM clusters near Jasidih junction.'
  },
  {
    id: 'ALT-9804',
    timestamp: '2026-08-22T11:10:00Z',
    state: 'Bihar',
    district: 'Patna',
    lat: 25.5941,
    lng: 85.1376,
    risk_score: 0.89,
    severity: 'High',
    crime_type: 'Digital Arrest Scam',
    amount_at_risk: 3200000,
    predicted_window: 'Next 1-2 hrs',
    target_banks: ['State Bank of India', 'Canara Bank'],
    mule_accounts: 4,
    status: 'Active',
    blockchain_tx: '0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d',
    recommendation: 'Notify Kankarbagh police circle & lock target ATM switch routes.'
  },
  {
    id: 'ALT-9805',
    timestamp: '2026-08-22T10:40:00Z',
    state: 'Uttar Pradesh',
    district: 'Lucknow',
    lat: 26.8467,
    lng: 80.9462,
    risk_score: 0.86,
    severity: 'High',
    crime_type: 'KYC Update Mule Ring',
    amount_at_risk: 2100000,
    predicted_window: 'Next 3-6 hrs',
    target_banks: ['Union Bank of India', 'Bank of Baroda'],
    mule_accounts: 5,
    status: 'Active',
    blockchain_tx: '0x5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f',
    recommendation: 'Flag suspect accounts in Samanvaya database.'
  },
  {
    id: 'ALT-9806',
    timestamp: '2026-08-22T10:05:00Z',
    state: 'Rajasthan',
    district: 'Alwar',
    lat: 27.5530,
    lng: 76.6346,
    risk_score: 0.91,
    severity: 'High',
    crime_type: 'Mule Account Ring',
    amount_at_risk: 1850000,
    predicted_window: 'Immediate (< 2 hrs)',
    target_banks: ['State Bank of India'],
    mule_accounts: 6,
    status: 'Active',
    blockchain_tx: '0x7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b',
    recommendation: 'Cross-border LEA alert dispatched to Haryana & Rajasthan Cyber Cells.'
  },
  {
    id: 'ALT-9807',
    timestamp: '2026-08-22T09:30:00Z',
    state: 'Karnataka',
    district: 'Bengaluru Urban',
    lat: 12.9716,
    lng: 77.5946,
    risk_score: 0.87,
    severity: 'High',
    crime_type: 'Digital Arrest Scam',
    amount_at_risk: 8900000,
    predicted_window: 'Next 1-3 hrs',
    target_banks: ['HDFC Bank', 'ICICI Bank', 'Kotak Mahindra'],
    mule_accounts: 9,
    status: 'Resolved',
    blockchain_tx: '0x9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d',
    recommendation: 'CFCFRMS freeze successfully executed. ₹82 Lakhs saved.'
  },
  {
    id: 'ALT-9808',
    timestamp: '2026-08-22T09:00:00Z',
    state: 'West Bengal',
    district: 'Kolkata',
    lat: 22.5726,
    lng: 88.3639,
    risk_score: 0.79,
    severity: 'Medium',
    crime_type: 'Fake Stock Trading App',
    amount_at_risk: 1500000,
    predicted_window: 'Next 3-6 hrs',
    target_banks: ['State Bank of India'],
    mule_accounts: 2,
    status: 'Active',
    blockchain_tx: '0xb1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2',
    recommendation: 'Notify Salt Lake Sector V Cyber PS for surveillance.'
  },
  {
    id: 'ALT-9809',
    timestamp: '2026-08-22T08:20:00Z',
    state: 'Uttar Pradesh',
    district: 'Kanpur Nagar',
    lat: 26.4499,
    lng: 80.3319,
    risk_score: 0.74,
    severity: 'Medium',
    crime_type: 'Job Offer Fraud',
    amount_at_risk: 950000,
    predicted_window: 'Next 4-8 hrs',
    target_banks: ['Punjab National Bank'],
    mule_accounts: 2,
    status: 'Active',
    blockchain_tx: '0xd3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4',
    recommendation: 'Monitor CSP kiosk withdrawal thresholds.'
  },
  {
    id: 'ALT-9810',
    timestamp: '2026-08-22T07:45:00Z',
    state: 'Jharkhand',
    district: 'Giridih',
    lat: 24.1800,
    lng: 86.3000,
    risk_score: 0.85,
    severity: 'High',
    crime_type: 'Phishing / Call Center',
    amount_at_risk: 3600000,
    predicted_window: 'Next 2-4 hrs',
    target_banks: ['State Bank of India', 'Bank of India'],
    mule_accounts: 5,
    status: 'Resolved',
    blockchain_tx: '0xf5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6',
    recommendation: 'Local SP team raided identified POS agent point.'
  },
  {
    id: 'ALT-9811',
    timestamp: '2026-08-22T07:15:00Z',
    state: 'Delhi',
    district: 'Rohini',
    lat: 28.7041,
    lng: 77.1025,
    risk_score: 0.81,
    severity: 'High',
    crime_type: 'Investment Fraud',
    amount_at_risk: 5100000,
    predicted_window: 'Next 1-3 hrs',
    target_banks: ['HDFC Bank'],
    mule_accounts: 4,
    status: 'Active',
    blockchain_tx: '0x17a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8',
    recommendation: 'Issue instant account debit block via CFMC bridge.'
  },
  {
    id: 'ALT-9812',
    timestamp: '2026-08-22T06:30:00Z',
    state: 'Maharashtra',
    district: 'Pune',
    lat: 18.5204,
    lng: 73.8567,
    risk_score: 0.83,
    severity: 'High',
    crime_type: 'Corporate Impersonation',
    amount_at_risk: 6200000,
    predicted_window: 'Next 2-4 hrs',
    target_banks: ['Axis Bank', 'IndusInd Bank'],
    mule_accounts: 6,
    status: 'Active',
    blockchain_tx: '0x39c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0',
    recommendation: 'Direct coordination with Pune Cyber Crime unit initiated.'
  },
  {
    id: 'ALT-9813',
    timestamp: '2026-08-22T05:50:00Z',
    state: 'Bihar',
    district: 'Gaya',
    lat: 24.7955,
    lng: 85.0002,
    risk_score: 0.68,
    severity: 'Medium',
    crime_type: 'Mule Account Cashout',
    amount_at_risk: 820000,
    predicted_window: 'Next 6-12 hrs',
    target_banks: ['Gramin Bank'],
    mule_accounts: 2,
    status: 'Active',
    blockchain_tx: '0x5b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c',
    recommendation: 'Track Aadhaar-enabled Payment System (AePS) merchant points.'
  },
  {
    id: 'ALT-9814',
    timestamp: '2026-08-22T05:00:00Z',
    state: 'Rajasthan',
    district: 'Jaipur',
    lat: 26.9124,
    lng: 75.7873,
    risk_score: 0.82,
    severity: 'High',
    crime_type: 'Sextortion / Blackmail',
    amount_at_risk: 1400000,
    predicted_window: 'Next 2-5 hrs',
    target_banks: ['State Bank of India'],
    mule_accounts: 3,
    status: 'Resolved',
    blockchain_tx: '0x7d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e',
    recommendation: 'Suspect IP geolocated and mapped to Bharatpur cell.'
  },
  {
    id: 'ALT-9815',
    timestamp: '2026-08-22T04:15:00Z',
    state: 'Telangana',
    district: 'Hyderabad',
    lat: 17.3850,
    lng: 78.4867,
    risk_score: 0.88,
    severity: 'High',
    crime_type: 'Loan App Harassment',
    amount_at_risk: 3100000,
    predicted_window: 'Next 2-4 hrs',
    target_banks: ['HDFC Bank', 'ICICI Bank'],
    mule_accounts: 4,
    status: 'Active',
    blockchain_tx: '0x9f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a',
    recommendation: 'Integrated freeze sent to nodal officer via WhatsApp API bot.'
  }
];

export const DUMMY_TREND_DATA = [
  { day: 'Mon', complaints: 7420, predicted_withdrawals: 3100, money_saved_lakh: 420 },
  { day: 'Tue', complaints: 7980, predicted_withdrawals: 3450, money_saved_lakh: 510 },
  { day: 'Wed', complaints: 8150, predicted_withdrawals: 3620, money_saved_lakh: 580 },
  { day: 'Thu', complaints: 7890, predicted_withdrawals: 3380, money_saved_lakh: 490 },
  { day: 'Fri', complaints: 8640, predicted_withdrawals: 3950, money_saved_lakh: 680 },
  { day: 'Sat', complaints: 9120, predicted_withdrawals: 4210, money_saved_lakh: 790 },
  { day: 'Sun (Today)', complaints: 8247, predicted_withdrawals: 3750, money_saved_lakh: 640 }
];

export const DUMMY_STATE_BREAKDOWN = [
  { state: 'Uttar Pradesh', hotspots: 8, risk_index: 89, active_mules: 45 },
  { state: 'Maharashtra', hotspots: 6, risk_index: 85, active_mules: 38 },
  { state: 'Delhi NCR', hotspots: 5, risk_index: 92, active_mules: 42 },
  { state: 'Jharkhand', hotspots: 5, risk_index: 94, active_mules: 56 },
  { state: 'Bihar', hotspots: 4, risk_index: 81, active_mules: 31 },
  { state: 'Rajasthan', hotspots: 3, risk_index: 79, active_mules: 28 },
  { state: 'Karnataka', hotspots: 3, risk_index: 76, active_mules: 22 }
];

export const DUMMY_AUDIT_LOGS = [
  {
    tx_hash: '0x8f3c4e912b7a905d61e4d3c87e21a5b6c7d8e9f0123456789abcdef012345678',
    action_type: 'ALERT_CREATED',
    actor_role: 'system_ml_pipeline',
    actor_email: 'ai-engine@i4c.gov.in',
    timestamp: '2026-08-22T12:30:00Z',
    status: 'committed',
    channel: 'crimetrace-channel',
    payload_summary: 'Created Alert ALT-9801 (Central Delhi, Risk 0.94, ₹45L)'
  },
  {
    tx_hash: '0x9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d',
    action_type: 'ALERT_RESOLVED',
    actor_role: 'lea_officer',
    actor_email: 'officer@up.police.gov.in',
    timestamp: '2026-08-22T11:50:22Z',
    status: 'committed',
    channel: 'crimetrace-channel',
    payload_summary: 'Resolved Alert ALT-9807 (Bengaluru Urban, ₹82L frozen)'
  },
  {
    tx_hash: '0xa4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5',
    action_type: 'INTEL_REPORT_GENERATED',
    actor_role: 'admin',
    actor_email: 'admin@i4c.gov.in',
    timestamp: '2026-08-22T11:15:04Z',
    status: 'committed',
    channel: 'crimetrace-channel',
    payload_summary: 'Generated tactical report for UP State (Period: 7 Days)'
  },
  {
    tx_hash: '0x1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f012345',
    action_type: 'AUTO_FREEZE_TRIGGERED',
    actor_role: 'smart_contract_26184',
    actor_email: 'fabric-chaincode@i4c.gov.in',
    timestamp: '2026-08-22T11:45:10Z',
    status: 'committed',
    channel: 'crimetrace-channel',
    payload_summary: 'Triggered CFCFRMS freeze API for 12 mule accounts in Deoghar'
  },
  {
    tx_hash: '0xf5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6',
    action_type: 'ALERT_RESOLVED',
    actor_role: 'admin',
    actor_email: 'admin@i4c.gov.in',
    timestamp: '2026-08-22T10:12:45Z',
    status: 'committed',
    channel: 'crimetrace-channel',
    payload_summary: 'Resolved Alert ALT-9810 (Giridih raid complete)'
  }
];

export const DEMO_USERS = {
  'admin@i4c.gov.in': {
    email: 'admin@i4c.gov.in',
    name: 'I4C Command Admin',
    role: 'admin',
    department: 'MHA / I4C CIS Division',
    designation: 'Joint Director (Cyber Analytics)'
  },
  'officer@up.police.gov.in': {
    email: 'officer@up.police.gov.in',
    name: 'Inspector Vikram Rathore',
    role: 'lea',
    department: 'Uttar Pradesh Police Cyber Cell',
    designation: 'Cyber Crime Investigation Unit'
  },
  'nodal@sbi.co.in': {
    email: 'nodal@sbi.co.in',
    name: 'Priya Sundaram',
    role: 'bank',
    department: 'State Bank of India',
    designation: 'Chief Nodal Officer - Fraud Prevention'
  }
};

/**
 * Universal dummy data provider matching the exact shape of backend endpoints
 */
export function getDummyData(endpoint, options = {}) {
  const cleanEndpoint = endpoint.split('?')[0];

  if (cleanEndpoint.includes('/auth/login')) {
    const email = options?.email || 'admin@i4c.gov.in';
    const user = DEMO_USERS[email] || DEMO_USERS['admin@i4c.gov.in'];
    return {
      access_token: 'ct_demo_jwt_token_26184_' + btoa(user.role + ':' + user.email),
      token_type: 'bearer',
      role: user.role,
      user
    };
  }

  if (cleanEndpoint.includes('/auth/me')) {
    return DEMO_USERS['admin@i4c.gov.in'];
  }

  if (cleanEndpoint.includes('/heatmap/live')) {
    return DUMMY_HOTSPOTS;
  }

  if (cleanEndpoint.includes('/heatmap/history')) {
    return {
      trend: DUMMY_TREND_DATA,
      state_breakdown: DUMMY_STATE_BREAKDOWN
    };
  }

  if (cleanEndpoint.includes('/alerts/stats')) {
    return {
      total: DUMMY_ALERTS.length,
      high_risk: DUMMY_ALERTS.filter(a => a.severity === 'High').length,
      active: DUMMY_ALERTS.filter(a => a.status === 'Active').length,
      resolved: DUMMY_ALERTS.filter(a => a.status === 'Resolved').length,
      funds_frozen_lakh: 4730
    };
  }

  if (cleanEndpoint.includes('/resolve')) {
    return {
      success: true,
      message: 'Alert marked as resolved and committed to blockchain',
      tx_hash: '0x' + Math.random().toString(16).substring(2) + Math.random().toString(16).substring(2)
    };
  }

  if (cleanEndpoint.includes('/alerts')) {
    return {
      items: DUMMY_ALERTS,
      total: DUMMY_ALERTS.length,
      page: 1,
      limit: 20
    };
  }

  if (cleanEndpoint.includes('/reports/generate')) {
    return {
      report_id: 'RPT-2026-UP-7D',
      state: 'Uttar Pradesh',
      date_from: '2026-08-15',
      date_to: '2026-08-22',
      generated_at: new Date().toISOString(),
      top_hotspots: ['Lucknow', 'Kanpur Nagar', 'Agra', 'Varanasi', 'Noida'],
      total_predicted_withdrawals: 842,
      estimated_funds_at_risk_crores: 19.8,
      recommended_deployment_zones: [
        'Zone A: Hazratganj - Charbagh ATM cluster (Lucknow)',
        'Zone B: Mall Road banking hubs (Kanpur)',
        'Zone C: Sanjay Place commercial center (Agra)'
      ],
      mule_ring_signatures: [
        'Layered UPI burst transfers under ₹50,000 threshold within 15 min of complaint',
        'AePS micro-ATM withdrawals at CSP outlets near district borders'
      ],
      blockchain_tx: '0xa4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5'
    };
  }

  if (cleanEndpoint.includes('/audit/logs')) {
    return {
      logs: DUMMY_AUDIT_LOGS,
      total: DUMMY_AUDIT_LOGS.length,
      page: 1,
      limit: 20
    };
  }

  return { message: 'Mock data fallback response', data: [] };
}
