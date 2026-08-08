// Comprehensive mock data matching exact dataset scores provided
export const MOCK_ROUTERS = [
  { routerId: 'R-1042', model: 'AC-1200', firmwareVersion: 'v2.0', building: 'Hostel-A', room: '305', userType: 'student', issueDate: '2024-11-20', healthScore: 3.11, topIssue: 'Severe Degradation (Score: 3.11)', complaintCount: 3 },
  { routerId: 'R-1010', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Lab-Complex', room: '302', userType: 'student', issueDate: '2025-01-14', healthScore: 3.56, topIssue: 'Frequent Disconnects (4 drops)', complaintCount: 4 },
  { routerId: 'R-1034', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Library', room: '412', userType: 'student', issueDate: '2024-09-02', healthScore: 3.81, topIssue: 'High Packet Loss (4.0%)', complaintCount: 2 },
  { routerId: 'R-1050', model: 'NX-500', firmwareVersion: 'v1.9', building: 'Hostel-B', room: '118', userType: 'staff', issueDate: '2024-02-08', healthScore: 4.82, topIssue: 'High Latency (126ms)', complaintCount: 1 },
  { routerId: 'R-1058', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Main-Block', room: '201', userType: 'student', issueDate: '2024-06-12', healthScore: 6.31, topIssue: 'Low Speed (10.9 Mbps)', complaintCount: 2 },
  { routerId: 'R-1002', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Hostel-A', room: '148', userType: 'student', issueDate: '2024-08-26', healthScore: 6.57, topIssue: 'High Packet Loss (3.4%)', complaintCount: 2 },
  { routerId: 'R-1026', model: 'NX-500', firmwareVersion: 'v1.9', building: 'Main-Block', room: '105', userType: 'staff', issueDate: '2024-03-11', healthScore: 7.22, topIssue: 'High Latency (134ms)', complaintCount: 1 },
  { routerId: 'R-1018', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Hostel-B', room: '210', userType: 'student', issueDate: '2024-05-19', healthScore: 8.64, topIssue: 'Frequent Disconnects (4 drops)', complaintCount: 3 },
  { routerId: 'R-1054', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Lab-Complex', room: '210', userType: 'staff', issueDate: '2024-10-05', healthScore: 86.9, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1007', model: 'NX-500', firmwareVersion: 'v1.9', building: 'Library', room: '141', userType: 'staff', issueDate: '2025-01-05', healthScore: 88.11, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1003', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Lab-Complex', room: '380', userType: 'staff', issueDate: '2024-08-13', healthScore: 88.98, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1037', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Hostel-A', room: '220', userType: 'student', issueDate: '2024-04-18', healthScore: 89.11, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1051', model: 'NX-500', firmwareVersion: 'v1.9', building: 'Lab-Complex', room: '118', userType: 'staff', issueDate: '2024-02-08', healthScore: 89.17, topIssue: 'Optimal Performance', complaintCount: 1 },
  { routerId: 'R-1008', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Hostel-A', room: '217', userType: 'staff', issueDate: '2024-03-22', healthScore: 89.45, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1030', model: 'NX-500', firmwareVersion: 'v2.0', building: 'Library', room: '102', userType: 'student', issueDate: '2024-11-01', healthScore: 89.91, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1031', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Hostel-B', room: '315', userType: 'student', issueDate: '2024-07-22', healthScore: 90.17, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1004', model: 'NX-500', firmwareVersion: 'v2.0', building: 'Hostel-A', room: '182', userType: 'staff', issueDate: '2024-12-14', healthScore: 90.22, topIssue: 'Optimal Performance', complaintCount: 1 },
  { routerId: 'R-1029', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Main-Block', room: '140', userType: 'staff', issueDate: '2024-05-02', healthScore: 90.6, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1045', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Hostel-A', room: '112', userType: 'student', issueDate: '2024-08-30', healthScore: 90.64, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1027', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Lab-Complex', room: '204', userType: 'student', issueDate: '2024-09-15', healthScore: 90.73, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1006', model: 'NX-500', firmwareVersion: 'v1.9', building: 'Main-Block', room: '277', userType: 'staff', issueDate: '2024-02-14', healthScore: 90.82, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1016', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Hostel-B', room: '401', userType: 'student', issueDate: '2024-10-12', healthScore: 90.82, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1038', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Library', room: '310', userType: 'staff', issueDate: '2024-01-25', healthScore: 91.03, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1036', model: 'NX-500', firmwareVersion: 'v2.0', building: 'Hostel-A', room: '208', userType: 'student', issueDate: '2024-06-30', healthScore: 91.14, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1011', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Lab-Complex', room: '109', userType: 'staff', issueDate: '2024-03-05', healthScore: 91.2, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1025', model: 'NX-500', firmwareVersion: 'v1.9', building: 'Main-Block', room: '105', userType: 'staff', issueDate: '2024-03-11', healthScore: 91.24, topIssue: 'Optimal Performance', complaintCount: 2 },
  { routerId: 'R-1028', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Hostel-A', room: '310', userType: 'student', issueDate: '2024-12-01', healthScore: 91.29, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1017', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Library', room: '205', userType: 'staff', issueDate: '2024-02-18', healthScore: 91.29, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1035', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Hostel-B', room: '104', userType: 'student', issueDate: '2024-05-28', healthScore: 91.29, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1020', model: 'NX-500', firmwareVersion: 'v2.0', building: 'Lab-Complex', room: '415', userType: 'staff', issueDate: '2024-08-01', healthScore: 91.42, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1057', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Main-Block', room: '309', userType: 'student', issueDate: '2024-11-15', healthScore: 91.48, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1012', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Hostel-A', room: '115', userType: 'student', issueDate: '2024-04-10', healthScore: 91.49, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1013', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Main-Block', room: '210', userType: 'staff', issueDate: '2024-01-19', healthScore: 91.9, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1014', model: 'NX-500', firmwareVersion: 'v1.9', building: 'Library', room: '118', userType: 'student', issueDate: '2024-06-05', healthScore: 91.94, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1046', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Hostel-B', room: '205', userType: 'staff', issueDate: '2024-09-28', healthScore: 92.42, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1041', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Lab-Complex', room: '130', userType: 'student', issueDate: '2024-07-14', healthScore: 92.73, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1015', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Hostel-A', room: '320', userType: 'student', issueDate: '2024-03-30', healthScore: 92.75, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1022', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Library', room: '215', userType: 'staff', issueDate: '2024-10-20', healthScore: 92.93, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1039', model: 'NX-500', firmwareVersion: 'v2.0', building: 'Hostel-B', room: '112', userType: 'student', issueDate: '2024-08-08', healthScore: 93.07, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1047', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Main-Block', room: '302', userType: 'staff', issueDate: '2024-05-15', healthScore: 93.26, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1053', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Lab-Complex', room: '401', userType: 'student', issueDate: '2024-02-28', healthScore: 93.27, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1033', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Library', room: '412', userType: 'student', issueDate: '2024-09-02', healthScore: 93.74, topIssue: 'Optimal Performance', complaintCount: 1 },
  { routerId: 'R-1032', model: 'NX-500', firmwareVersion: 'v1.9', building: 'Hostel-A', room: '104', userType: 'staff', issueDate: '2024-01-10', healthScore: 93.82, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1023', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Hostel-B', room: '308', userType: 'student', issueDate: '2024-06-18', healthScore: 93.85, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1048', model: 'NX-500', firmwareVersion: 'v2.0', building: 'Library', room: '220', userType: 'staff', issueDate: '2024-11-25', healthScore: 93.99, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1055', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Main-Block', room: '115', userType: 'student', issueDate: '2024-04-02', healthScore: 94.27, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1049', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Hostel-A', room: '215', userType: 'student', issueDate: '2024-07-01', healthScore: 94.4, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1019', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Lab-Complex', room: '105', userType: 'staff', issueDate: '2024-09-10', healthScore: 94.46, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1043', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Hostel-B', room: '410', userType: 'student', issueDate: '2024-03-15', healthScore: 94.46, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1059', model: 'NX-500', firmwareVersion: 'v1.9', building: 'Library', room: '305', userType: 'staff', issueDate: '2024-12-18', healthScore: 94.53, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1044', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Main-Block', room: '208', userType: 'student', issueDate: '2024-05-22', healthScore: 94.62, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1009', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Hostel-A', room: '110', userType: 'staff', issueDate: '2024-08-05', healthScore: 94.7, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1000', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Lab-Complex', room: '241', userType: 'student', issueDate: '2024-08-16', healthScore: 94.81, topIssue: 'Optimal Performance', complaintCount: 1 },
  { routerId: 'R-1001', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Lab-Complex', room: '380', userType: 'student', issueDate: '2025-03-08', healthScore: 95.07, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1021', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Hostel-B', room: '212', userType: 'student', issueDate: '2024-10-01', healthScore: 95.18, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1056', model: 'NX-500', firmwareVersion: 'v2.0', building: 'Library', room: '108', userType: 'staff', issueDate: '2024-01-30', healthScore: 95.27, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1024', model: 'AC-1200', firmwareVersion: 'v5.1', building: 'Main-Block', room: '402', userType: 'student', issueDate: '2024-06-25', healthScore: 95.39, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1052', model: 'TL-841N', firmwareVersion: 'v3.0', building: 'Hostel-A', room: '318', userType: 'staff', issueDate: '2024-04-14', healthScore: 95.89, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1005', model: 'DIR-615', firmwareVersion: 'v2.8', building: 'Hostel-B', room: '273', userType: 'student', issueDate: '2024-04-04', healthScore: 95.9, topIssue: 'Optimal Performance', complaintCount: 0 },
  { routerId: 'R-1040', model: 'NX-500', firmwareVersion: 'v1.9', building: 'Lab-Complex', room: '220', userType: 'staff', issueDate: '2024-09-08', healthScore: 95.98, topIssue: 'Optimal Performance', complaintCount: 0 }
];

export const MOCK_METRICS = {
  'R-1042': Array.from({ length: 24 }, (_, i) => ({
    routerId: 'R-1042',
    hour: `2026-08-06T${String(i).padStart(2, '0')}:00`,
    avgSpeedMbps: Number((11.7 + Math.sin(i / 2) * 2.5).toFixed(1)),
    latencyMs: Number((131.25 + Math.cos(i / 3) * 15).toFixed(1)),
    packetLossPct: Number((3.74 + Math.sin(i) * 0.8).toFixed(2)),
    disconnects: i % 5 === 0 ? 1 : 0,
    connectedDevices: 18 + (i % 6),
    signalDbm: -73.25
  })),
  'R-1010': Array.from({ length: 24 }, (_, i) => ({
    routerId: 'R-1010',
    hour: `2026-08-06T${String(i).padStart(2, '0')}:00`,
    avgSpeedMbps: Number((12.34 + Math.cos(i / 2) * 3).toFixed(1)),
    latencyMs: Number((135.38 + Math.sin(i / 4) * 18).toFixed(1)),
    packetLossPct: Number((3.56 + Math.cos(i) * 0.7).toFixed(2)),
    disconnects: i % 4 === 0 ? 1 : 0,
    connectedDevices: 22 + (i % 5),
    signalDbm: -73.62
  })),
  'R-1002': Array.from({ length: 24 }, (_, i) => ({
    routerId: 'R-1002',
    hour: `2026-08-06T${String(i).padStart(2, '0')}:00`,
    avgSpeedMbps: Number((11.67 + Math.sin(i / 2) * 2).toFixed(1)),
    latencyMs: Number((127.71 + Math.cos(i / 3) * 12).toFixed(1)),
    packetLossPct: Number((3.39 + Math.sin(i) * 0.5).toFixed(2)),
    disconnects: i % 4 === 0 ? 1 : 0,
    connectedDevices: 14 + (i % 4),
    signalDbm: -72.58
  })),
  'R-1000': Array.from({ length: 24 }, (_, i) => ({
    routerId: 'R-1000',
    hour: `2026-08-06T${String(i).padStart(2, '0')}:00`,
    avgSpeedMbps: 56.1,
    latencyMs: 27.08,
    packetLossPct: 0.53,
    disconnects: 0,
    connectedDevices: 9 + (i % 3),
    signalDbm: -50.5
  }))
};

export const MOCK_COMPLAINTS = {
  'R-1042': [
    { ticketId: 'T-912', routerId: 'R-1042', date: '2026-08-04', complaintText: 'Extremely poor speed and high packet loss during peak online exams.' },
    { ticketId: 'T-913', routerId: 'R-1042', date: '2026-08-01', complaintText: 'Wi-Fi disconnects every 20 minutes in Room 305.' }
  ],
  'R-1010': [
    { ticketId: 'T-903', routerId: 'R-1010', date: '2026-08-02', complaintText: 'Router restarts on its own multiple times a day.' },
    { ticketId: 'T-904', routerId: 'R-1010', date: '2026-07-26', complaintText: 'Router keeps disconnecting during online exam session.' },
    { ticketId: 'T-905', routerId: 'R-1010', date: '2026-07-30', complaintText: 'Wi-Fi drops every evening during online class.' },
    { ticketId: 'T-906', routerId: 'R-1010', date: '2026-08-05', complaintText: 'Video calls freeze constantly.' }
  ],
  'R-1002': [
    { ticketId: 'T-901', routerId: 'R-1002', date: '2026-08-02', complaintText: 'Video calls freeze constantly.' },
    { ticketId: 'T-902', routerId: 'R-1002', date: '2026-07-29', complaintText: 'No signal in the corner of the room.' }
  ],
  'R-1000': [
    { ticketId: 'T-930', routerId: 'R-1000', date: '2026-07-29', complaintText: 'Internet slow after 8pm.' }
  ]
};

export const MOCK_COPILOT_RESPONSES = {
  'R-1042': {
    routerId: 'R-1042',
    model: 'AC-1200',
    building: 'Hostel-A',
    room: '305',
    cause: 'Critical health degradation (Score 3.11) caused by sustained packet loss (3.74%) and extreme latency (131.25ms).',
    evidence: 'Average speed is 11.7 Mbps, average latency is 131.25ms, packet loss is 3.74% with 4.25 avg disconnects per day.',
    recommendedFix: 'Immediate hardware replacement of router R-1042 and check access switch uplink.',
    question: 'Why is router R-1042 performing badly?'
  },
  'R-1010': {
    routerId: 'R-1010',
    model: 'AC-1200',
    building: 'Lab-Complex',
    room: '302',
    cause: 'Frequent connection drops (4.21 drops) and high latency (135.38ms) causing video call freezes.',
    evidence: 'Average speed is 12.34 Mbps, latency is 135.38ms, packet loss is 3.56% with 4 active complaint tickets.',
    recommendedFix: 'Upgrade firmware to v5.2 and relocate router to reduce signal interference.',
    question: 'Why is R-1010 failing?'
  }
};
