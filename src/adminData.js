import { courses } from './data';

export const initialEnquiries = [
  {
    id: 'ENQ-101',
    name: 'Aarav Patel',
    phone: '+91 98765 12345',
    email: 'aarav.p@gmail.com',
    course: 'JEE Main + Advanced',
    category: 'Engineering',
    createdAt: '2025-11-24T10:42:00Z',
    status: 'Enrolled',
    notes: 'Interested in morning classroom batch. Parent visited campus.',
    source: 'Website Form'
  },
  {
    id: 'ENQ-102',
    name: 'Diya Shah',
    phone: '+91 98765 22221',
    email: 'diya.shah@gmail.com',
    course: 'NEET Complete Program',
    category: 'Medical',
    createdAt: '2025-11-24T10:15:00Z',
    status: 'Enrolled',
    notes: 'Inquired about weekend test series and scholarship concession.',
    source: 'Website Form'
  },
  {
    id: 'ENQ-103',
    name: 'Siddharth Rao',
    phone: '+91 98765 99991',
    email: 'sid.rao@gmail.com',
    course: 'JEE Main + Advanced',
    category: 'Engineering',
    createdAt: '2025-11-24T09:30:00Z',
    status: 'New',
    notes: 'Looking for trial lecture for Physics with Prof. Kunal Mehta.',
    source: 'Walk-in'
  },
  {
    id: 'ENQ-104',
    name: 'Kabir Joshi',
    phone: '+91 98765 33331',
    email: 'kabir.j@gmail.com',
    course: 'Class 11–12 Science',
    category: 'School',
    createdAt: '2025-11-23T16:20:00Z',
    status: 'Contacted',
    notes: 'Follow-up call done. Parent requested syllabus brochure.',
    source: 'Phone Call'
  },
  {
    id: 'ENQ-105',
    name: 'Pooja Solanki',
    phone: '+91 98765 00001',
    email: 'pooja.s@gmail.com',
    course: 'NEET Repeater Batch',
    category: 'Medical',
    createdAt: '2025-11-23T14:10:00Z',
    status: 'New',
    notes: 'Scored 540 marks in NEET 2024. Aiming for 650+ in upcoming session.',
    source: 'Website Form'
  },
  {
    id: 'ENQ-106',
    name: 'Anaya Mehta',
    phone: '+91 98765 44441',
    email: 'anaya.m@gmail.com',
    course: 'Foundation Classes 8–10',
    category: 'School',
    createdAt: '2025-11-22T11:05:00Z',
    status: 'Enrolled',
    notes: 'Admitted for Class 10 Foundation Maths & Science batch.',
    source: 'Referral'
  },
  {
    id: 'ENQ-107',
    name: 'Karan Dave',
    phone: '+91 98765 11112',
    email: 'karan.d@gmail.com',
    course: 'GUJCET Preparation',
    category: 'Engineering',
    createdAt: '2025-11-22T08:50:00Z',
    status: 'Contacted',
    notes: 'Inquired about crash course timing and test schedule.',
    source: 'Website Form'
  },
  {
    id: 'ENQ-108',
    name: 'Sneha Rathod',
    phone: '+91 98765 22223',
    email: 'sneha.r@gmail.com',
    course: 'Foundation Classes 8–10',
    category: 'School',
    createdAt: '2025-11-21T17:15:00Z',
    status: 'New',
    notes: 'Wants weekend hybrid batch details for Class 9 mathematics.',
    source: 'Website Form'
  }
];

export const initialStudents = [
  {
    id: 'STU-2401',
    studentId: 'BP-2401',
    name: 'Aarav Patel',
    phone: '+91 98765 12345',
    email: 'aarav.p@gmail.com',
    parentName: 'Rajesh Patel',
    course: 'JEE Main + Advanced',
    className: 'Class 12',
    batch: 'JEE Alpha Morning (Room 101)',
    attendance: 92,
    score: 86,
    feeTotal: 48000,
    feePaid: 36000,
    feeDue: 12000,
    status: 'Active',
    joinedDate: '15 June 2025'
  },
  {
    id: 'STU-2402',
    studentId: 'BP-2402',
    name: 'Diya Shah',
    phone: '+91 98765 22221',
    email: 'diya.shah@gmail.com',
    parentName: 'Bhavin Shah',
    course: 'NEET Complete Program',
    className: 'Class 12',
    batch: 'NEET Target Medical (Room 102)',
    attendance: 96,
    score: 94,
    feeTotal: 52000,
    feePaid: 52000,
    feeDue: 0,
    status: 'Active',
    joinedDate: '10 June 2025'
  },
  {
    id: 'STU-2403',
    studentId: 'BP-2403',
    name: 'Kabir Joshi',
    phone: '+91 98765 33331',
    email: 'kabir.j@gmail.com',
    parentName: 'Sanjay Joshi',
    course: 'Class 11–12 Science',
    className: 'Class 11',
    batch: 'Science Champions (Room 201)',
    attendance: 88,
    score: 78,
    feeTotal: 36000,
    feePaid: 36000,
    feeDue: 0,
    status: 'Active',
    joinedDate: '01 July 2025'
  },
  {
    id: 'STU-2404',
    studentId: 'BP-2404',
    name: 'Anaya Mehta',
    phone: '+91 98765 44441',
    email: 'anaya.m@gmail.com',
    parentName: 'Nilesh Mehta',
    course: 'Foundation Classes 8–10',
    className: 'Class 10',
    batch: 'Foundation Spark (Room 204)',
    attendance: 95,
    score: 91,
    feeTotal: 24000,
    feePaid: 24000,
    feeDue: 0,
    status: 'Active',
    joinedDate: '20 July 2025'
  },
  {
    id: 'STU-2405',
    studentId: 'BP-2405',
    name: 'Mira Desai',
    phone: '+91 98765 55551',
    email: 'mira.desai@gmail.com',
    parentName: 'Kirit Desai',
    course: 'GUJCET Preparation',
    className: 'Class 12',
    batch: 'GUJCET Fastrack (Lab 1)',
    attendance: 84,
    score: 82,
    feeTotal: 18000,
    feePaid: 12000,
    feeDue: 6000,
    status: 'Fee due',
    joinedDate: '15 August 2025'
  },
  {
    id: 'STU-2406',
    studentId: 'BP-2406',
    name: 'Rohan Verma',
    phone: '+91 98765 66661',
    email: 'rohan.v@gmail.com',
    parentName: 'Manoj Verma',
    course: 'NEET Repeater Batch',
    className: 'Repeater',
    batch: 'NEET Intensive Repeater (Room 105)',
    attendance: 91,
    score: 89,
    feeTotal: 44000,
    feePaid: 44000,
    feeDue: 0,
    status: 'Active',
    joinedDate: '05 July 2025'
  },
  {
    id: 'STU-2407',
    studentId: 'BP-2407',
    name: 'Tanvi Trivedi',
    phone: '+91 98765 77771',
    email: 'tanvi.t@gmail.com',
    parentName: 'Bharat Trivedi',
    course: 'JEE Main + Advanced',
    className: 'Class 11',
    batch: 'JEE Evening Batch (Room 101)',
    attendance: 89,
    score: 75,
    feeTotal: 48000,
    feePaid: 32000,
    feeDue: 16000,
    status: 'Fee due',
    joinedDate: '10 July 2025'
  },
  {
    id: 'STU-2408',
    studentId: 'BP-2408',
    name: 'Devansh Bhatt',
    phone: '+91 98765 88881',
    email: 'devansh.b@gmail.com',
    parentName: 'Pradeep Bhatt',
    course: 'NEET Complete Program',
    className: 'Class 11',
    batch: 'NEET Medical Beginners (Room 103)',
    attendance: 93,
    score: 88,
    feeTotal: 52000,
    feePaid: 52000,
    feeDue: 0,
    status: 'Active',
    joinedDate: '12 July 2025'
  }
];

export const initialFaculty = [
  {
    id: 'FAC-01',
    name: 'Dr. Neha Shah',
    subject: 'Biology · NEET Lead',
    qualification: 'MBBS, MD (Gold Medallist)',
    experience: '12 years experience',
    batches: 4,
    studentsCount: 380,
    rating: '4.9/5',
    status: 'In Class (Room 102)',
    phone: '+91 98765 40001',
    email: 'dr.neha@brightpathacademy.in',
    image: 'https://images.unsplash.com/photo-1580894732444-8ecded7900cd?auto=format&fit=crop&w=700&q=85'
  },
  {
    id: 'FAC-02',
    name: 'Prof. Kunal Mehta',
    subject: 'Physics · JEE Lead',
    qualification: 'M.Tech, IIT Roorkee',
    experience: '15 years experience',
    batches: 5,
    studentsCount: 460,
    rating: '4.9/5',
    status: 'Available in Staff Room',
    phone: '+91 98765 40002',
    email: 'kunal.mehta@brightpathacademy.in',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=85'
  },
  {
    id: 'FAC-03',
    name: 'Ms. Riya Desai',
    subject: 'Mathematics · Foundation Head',
    qualification: 'M.Sc. Mathematics, B.Ed.',
    experience: '10 years experience',
    batches: 4,
    studentsCount: 310,
    rating: '4.8/5',
    status: 'In Class (Room 201)',
    phone: '+91 98765 40003',
    email: 'riya.desai@brightpathacademy.in',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=85'
  },
  {
    id: 'FAC-04',
    name: 'Dr. Amit Sharma',
    subject: 'Chemistry · Organic & Physical',
    qualification: 'Ph.D. Chemistry, CSIR NET',
    experience: '11 years experience',
    batches: 4,
    studentsCount: 340,
    rating: '4.8/5',
    status: 'Doubt Clearing Desk',
    phone: '+91 98765 40004',
    email: 'amit.sharma@brightpathacademy.in',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85'
  },
  {
    id: 'FAC-05',
    name: 'Mr. Vivek Patel',
    subject: 'Mental Ability & Foundation Science',
    qualification: 'B.Tech, NTSE Mentor',
    experience: '8 years experience',
    batches: 3,
    studentsCount: 220,
    rating: '4.7/5',
    status: 'Available',
    phone: '+91 98765 40005',
    email: 'vivek.p@brightpathacademy.in',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85'
  }
];

export const initialBatches = [
  {
    id: 'BAT-01',
    name: 'JEE Alpha Morning',
    course: 'JEE Main + Advanced',
    instructor: 'Prof. Kunal Mehta',
    timing: '8:00 AM – 11:30 AM',
    days: 'Mon, Wed, Fri, Sat',
    room: 'Room 101',
    enrolled: 38,
    capacity: 40,
    status: 'Live Now'
  },
  {
    id: 'BAT-02',
    name: 'NEET Target Medical',
    course: 'NEET Complete Program',
    instructor: 'Dr. Neha Shah',
    timing: '9:00 AM – 1:00 PM',
    days: 'Daily (Mon – Sat)',
    room: 'Room 102',
    enrolled: 42,
    capacity: 45,
    status: 'Live Now'
  },
  {
    id: 'BAT-03',
    name: 'Science Champions (11th)',
    course: 'Class 11–12 Science',
    instructor: 'Ms. Riya Desai',
    timing: '2:00 PM – 4:30 PM',
    days: 'Tue, Thu, Sat',
    room: 'Room 201',
    enrolled: 35,
    capacity: 40,
    status: 'Upcoming Today'
  },
  {
    id: 'BAT-04',
    name: 'Foundation Spark (8-10)',
    course: 'Foundation Classes 8–10',
    instructor: 'Ms. Riya Desai & Mr. Vivek Patel',
    timing: '4:30 PM – 7:00 PM',
    days: 'Mon to Fri',
    room: 'Room 204',
    enrolled: 28,
    capacity: 35,
    status: 'Upcoming Today'
  },
  {
    id: 'BAT-05',
    name: 'GUJCET Fastrack',
    course: 'GUJCET Preparation',
    instructor: 'Prof. Kunal Mehta',
    timing: '5:00 PM – 8:00 PM',
    days: 'Mon, Wed, Fri',
    room: 'Lab 1 / Hybrid',
    enrolled: 30,
    capacity: 40,
    status: 'Upcoming Today'
  },
  {
    id: 'BAT-06',
    name: 'NEET Intensive Repeater',
    course: 'NEET Repeater Batch',
    instructor: 'Dr. Neha Shah & Dr. Amit Sharma',
    timing: '8:30 AM – 2:30 PM',
    days: 'Daily (Mon – Sat)',
    room: 'Room 105',
    enrolled: 25,
    capacity: 30,
    status: 'Live Now'
  }
];

export const initialTransactions = [
  {
    id: 'TXN-901',
    studentName: 'Diya Shah',
    studentId: 'BP-2402',
    course: 'NEET Complete Program',
    amount: 52000,
    method: 'UPI (Google Pay)',
    date: '2025-11-24',
    status: 'Paid',
    reference: 'UPI/2411993421'
  },
  {
    id: 'TXN-902',
    studentName: 'Anaya Mehta',
    studentId: 'BP-2404',
    course: 'Foundation Classes 8–10',
    amount: 24000,
    method: 'Net Banking',
    date: '2025-11-23',
    status: 'Paid',
    reference: 'HDFC/884192019'
  },
  {
    id: 'TXN-903',
    studentName: 'Aarav Patel',
    studentId: 'BP-2401',
    course: 'JEE Main + Advanced',
    amount: 18000,
    method: 'UPI (PhonePe)',
    date: '2025-11-23',
    status: 'Paid',
    reference: 'UPI/7710928391'
  },
  {
    id: 'TXN-904',
    studentName: 'Mira Desai',
    studentId: 'BP-2405',
    course: 'GUJCET Preparation',
    amount: 12000,
    method: 'Debit Card',
    date: '2025-11-20',
    status: 'Paid',
    reference: 'POS/99201928'
  },
  {
    id: 'TXN-905',
    studentName: 'Rohan Verma',
    studentId: 'BP-2406',
    course: 'NEET Repeater Batch',
    amount: 44000,
    method: 'Cheque / Clearing',
    date: '2025-11-18',
    status: 'Paid',
    reference: 'CHQ/449102'
  },
  {
    id: 'TXN-906',
    studentName: 'Tanvi Trivedi',
    studentId: 'BP-2407',
    course: 'JEE Main + Advanced',
    amount: 16000,
    method: 'Pending Invoice',
    date: 'Due: 05 Dec 2025',
    status: 'Pending',
    reference: 'INV-2025-084'
  },
  {
    id: 'TXN-907',
    studentName: 'Mira Desai',
    studentId: 'BP-2405',
    course: 'GUJCET Preparation',
    amount: 6000,
    method: 'Pending 2nd Instalment',
    date: 'Due: 30 Nov 2025',
    status: 'Pending',
    reference: 'INV-2025-085'
  }
];

export const enrolmentData = {
  2025: [
    ['Jan', 54], ['Feb', 72], ['Mar', 62], ['Apr', 88],
    ['May', 70], ['Jun', 100], ['Jul', 82], ['Aug', 115],
    ['Sep', 93], ['Oct', 105], ['Nov', 88], ['Dec', 40]
  ],
  2024: [
    ['Jan', 40], ['Feb', 55], ['Mar', 48], ['Apr', 70],
    ['May', 65], ['Jun', 85], ['Jul', 72], ['Aug', 95],
    ['Sep', 80], ['Oct', 90], ['Nov', 75], ['Dec', 35]
  ]
};

export const notificationsList = [
  { id: 1, text: 'New admission enquiry from Siddharth Rao for JEE Main.', time: '10 mins ago', type: 'enquiry' },
  { id: 2, text: 'Fee instalment reminder sent to 8 students with dues.', time: '1 hour ago', type: 'fee' },
  { id: 3, text: 'Physics class by Prof. Kunal Mehta starts in 15 mins in Room 204.', time: '2 hours ago', type: 'class' },
  { id: 4, text: 'Diya Shah completed full fee payment of ₹52,000.', time: 'Yesterday', type: 'payment' }
];
