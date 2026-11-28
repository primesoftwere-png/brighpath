import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, ClipboardList, Users, BookOpen, IndianRupee,
  CalendarDays, GraduationCap, Search, Download, Plus, X,
  CheckCircle2, Filter, ArrowUpRight, ArrowRight, Clock,
  Phone, Mail, MapPin, TrendingUp, ChevronDown, Bell,
  Trash2, Eye, Check, Briefcase
} from 'lucide-react';
import { courses, money } from './data';
import {
  initialEnquiries, initialStudents, initialFaculty,
  initialBatches, initialTransactions, enrolmentData, notificationsList
} from './adminData';

const API = 'http://localhost:5000/api';

export default function Admin() {
  const [tab, setTab] = useState('Overview');
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [students, setStudents] = useState(initialStudents);
  const [coursesList, setCoursesList] = useState(courses);
  const [facultyList, setFacultyList] = useState(initialFaculty);
  const [batchesList, setBatchesList] = useState(initialBatches);
  const [transactions, setTransactions] = useState(initialTransactions);
  const [apiState, setApiState] = useState('Demo data');
  const [toast, setToast] = useState('');

  // Search & Filters
  const [globalSearch, setGlobalSearch] = useState('');
  const [enquiryFilter, setEnquiryFilter] = useState('All');
  const [enquiryCourseFilter, setEnquiryCourseFilter] = useState('All');
  const [studentCategoryFilter, setStudentCategoryFilter] = useState('All');
  const [studentFeeFilter, setStudentFeeFilter] = useState('All');
  const [courseCategoryFilter, setCourseCategoryFilter] = useState('All');
  const [chartYear, setChartYear] = useState('2025');
  const [showNotifs, setShowNotifs] = useState(false);

  // Modals
  const [activeModal, setActiveModal] = useState(null); // 'add-student', 'add-enquiry', 'add-course', 'add-batch', 'record-payment', 'view-student', 'view-enquiry'
  const [selectedItem, setSelectedItem] = useState(null);

  // Form states
  const [newStudent, setNewStudent] = useState({ name: '', phone: '', email: '', parentName: '', course: courses[0]?.title || '', className: 'Class 12', batch: 'JEE Alpha Morning (Room 101)', feePaid: 20000 });
  const [newEnquiry, setNewEnquiry] = useState({ name: '', phone: '', email: '', course: courses[0]?.title || '', category: 'Engineering', notes: '', status: 'New', source: 'Phone Call' });
  const [newCourse, setNewCourse] = useState({ title: '', category: 'Engineering', duration: '12 months', mode: 'Classroom', price: 45000, tag: 'New Batch', desc: '', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85' });
  const [newBatch, setNewBatch] = useState({ name: '', course: courses[0]?.title || '', instructor: 'Prof. Kunal Mehta', timing: '9:00 AM – 12:00 PM', days: 'Mon, Wed, Fri', room: 'Room 101', capacity: 40 });
  const [newPayment, setNewPayment] = useState({ studentId: 'BP-2401', amount: 12000, method: 'UPI (Google Pay)', notes: 'Instalment clearance' });

  // Load from API if connected
  useEffect(() => {
    Promise.all([
      fetch(API + '/enquiries').then(r => r.json()),
      fetch(API + '/students').then(r => r.json()),
      fetch(API + '/courses').then(r => r.json())
    ]).then(([e, s, c]) => {
      if (Array.isArray(e) && e.length > 0) setEnquiries(e);
      if (Array.isArray(s) && s.length > 0) setStudents(s);
      if (Array.isArray(c) && c.length > 0) setCoursesList(c);
      setApiState('API connected');
    }).catch(() => {
      setApiState('Demo data (offline)');
    });
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
  };

  // Nav configuration
  const nav = [
    ['Overview', LayoutDashboard],
    ['Enquiries', ClipboardList, enquiries.filter(e => e.status === 'New').length],
    ['Students', Users],
    ['Courses', BookOpen, coursesList.length],
    ['Batches', CalendarDays],
    ['Faculty', Briefcase],
    ['Fees', IndianRupee]
  ];

  // Filtered Enquiries
  const filteredEnquiries = useMemo(() => {
    return enquiries.filter(e => {
      const matchFilter = enquiryFilter === 'All' || e.status === enquiryFilter;
      const matchCourse = enquiryCourseFilter === 'All' || e.course === enquiryCourseFilter;
      const matchSearch = (e.name + ' ' + (e.phone || '') + ' ' + (e.course || '')).toLowerCase().includes(globalSearch.toLowerCase());
      return matchFilter && matchCourse && matchSearch;
    });
  }, [enquiries, enquiryFilter, enquiryCourseFilter, globalSearch]);

  // Filtered Students
  const filteredStudents = useMemo(() => {
    return students.filter(s => {
      const matchCat = studentCategoryFilter === 'All' || (s.course && s.course.toLowerCase().includes(studentCategoryFilter.toLowerCase()));
      const matchFee = studentFeeFilter === 'All' || (studentFeeFilter === 'Fee due' ? s.feeDue > 0 : s.feeDue === 0);
      const matchSearch = (s.name + ' ' + (s.studentId || '') + ' ' + (s.phone || '') + ' ' + (s.course || '')).toLowerCase().includes(globalSearch.toLowerCase());
      return matchCat && matchFee && matchSearch;
    });
  }, [students, studentCategoryFilter, studentFeeFilter, globalSearch]);

  // Filtered Courses
  const filteredCourses = useMemo(() => {
    return coursesList.filter(c => {
      const matchCat = courseCategoryFilter === 'All' || c.category === courseCategoryFilter;
      const matchSearch = (c.title + ' ' + c.desc).toLowerCase().includes(globalSearch.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [coursesList, courseCategoryFilter, globalSearch]);

  // Actions
  const handleAddStudent = async (e) => {
    e.preventDefault();
    const courseObj = coursesList.find(c => c.title === newStudent.course) || coursesList[0];
    const totalFee = courseObj?.price || 48000;
    const paid = Number(newStudent.feePaid) || 0;
    const idNum = 2400 + students.length + 1;
    const created = {
      id: 'STU-' + idNum,
      studentId: 'BP-' + idNum,
      name: newStudent.name,
      phone: newStudent.phone,
      email: newStudent.email || `${newStudent.name.toLowerCase().replace(/\s+/g, '.')}@gmail.com`,
      parentName: newStudent.parentName || 'Parent / Guardian',
      course: newStudent.course,
      className: newStudent.className,
      batch: newStudent.batch,
      attendance: 100,
      score: 85,
      feeTotal: totalFee,
      feePaid: paid,
      feeDue: Math.max(0, totalFee - paid),
      status: totalFee - paid > 0 ? 'Fee due' : 'Active',
      joinedDate: 'Today'
    };

    setStudents([created, ...students]);
    try {
      await fetch(API + '/students', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStudent)
      });
    } catch {}

    setActiveModal(null);
    showToast(`Student ${created.name} registered with ID ${created.studentId}`);
    setNewStudent({ name: '', phone: '', email: '', parentName: '', course: courses[0]?.title || '', className: 'Class 12', batch: 'JEE Alpha Morning (Room 101)', feePaid: 20000 });
  };

  const handleAddEnquiry = async (e) => {
    e.preventDefault();
    const created = {
      id: 'ENQ-' + (100 + enquiries.length + 1),
      name: newEnquiry.name,
      phone: newEnquiry.phone,
      email: newEnquiry.email || '—',
      course: newEnquiry.course,
      category: newEnquiry.category,
      createdAt: new Date().toISOString(),
      status: newEnquiry.status,
      notes: newEnquiry.notes || 'Enquiry recorded via admin desk.',
      source: newEnquiry.source
    };

    setEnquiries([created, ...enquiries]);
    try {
      await fetch(API + '/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEnquiry)
      });
    } catch {}

    setActiveModal(null);
    showToast(`Enquiry added for ${created.name}`);
    setNewEnquiry({ name: '', phone: '', email: '', course: courses[0]?.title || '', category: 'Engineering', notes: '', status: 'New', source: 'Phone Call' });
  };

  const handleAddCourse = (e) => {
    e.preventDefault();
    const created = {
      id: coursesList.length + 1,
      title: newCourse.title,
      category: newCourse.category,
      duration: newCourse.duration,
      mode: newCourse.mode,
      price: Number(newCourse.price),
      tag: newCourse.tag || 'Enrolling Now',
      desc: newCourse.desc || 'Comprehensive curriculum with expert guidance and study materials.',
      image: newCourse.image
    };
    setCoursesList([...coursesList, created]);
    setActiveModal(null);
    showToast(`Course "${created.title}" published to website`);
    setNewCourse({ title: '', category: 'Engineering', duration: '12 months', mode: 'Classroom', price: 45000, tag: 'New Batch', desc: '', image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85' });
  };

  const handleAddBatch = (e) => {
    e.preventDefault();
    const created = {
      id: 'BAT-0' + (batchesList.length + 1),
      name: newBatch.name,
      course: newBatch.course,
      instructor: newBatch.instructor,
      timing: newBatch.timing,
      days: newBatch.days,
      room: newBatch.room,
      enrolled: 1,
      capacity: Number(newBatch.capacity) || 40,
      status: 'Upcoming Today'
    };
    setBatchesList([...batchesList, created]);
    setActiveModal(null);
    showToast(`Batch "${created.name}" created successfully`);
    setNewBatch({ name: '', course: courses[0]?.title || '', instructor: 'Prof. Kunal Mehta', timing: '9:00 AM – 12:00 PM', days: 'Mon, Wed, Fri', room: 'Room 101', capacity: 40 });
  };

  const handleRecordPayment = (e) => {
    e.preventDefault();
    const st = students.find(s => s.studentId === newPayment.studentId) || students[0];
    const amt = Number(newPayment.amount);

    const updatedStudents = students.map(s => {
      if (s.studentId === newPayment.studentId) {
        const newPaid = s.feePaid + amt;
        const newDue = Math.max(0, s.feeTotal - newPaid);
        return { ...s, feePaid: newPaid, feeDue: newDue, status: newDue === 0 ? 'Active' : 'Fee due' };
      }
      return s;
    });

    const newTxn = {
      id: 'TXN-' + (900 + transactions.length + 1),
      studentName: st.name,
      studentId: st.studentId,
      course: st.course,
      amount: amt,
      method: newPayment.method,
      date: new Date().toISOString().slice(0, 10),
      status: 'Paid',
      reference: 'RCPT/' + Date.now().toString().slice(-8)
    };

    setStudents(updatedStudents);
    setTransactions([newTxn, ...transactions]);
    setActiveModal(null);
    showToast(`Payment of ₹${amt.toLocaleString('en-IN')} recorded for ${st.name}`);
  };

  const cycleEnquiryStatus = (id) => {
    setEnquiries(enquiries.map(item => {
      if (item.id === id) {
        const next = item.status === 'New' ? 'Contacted' : item.status === 'Contacted' ? 'Enrolled' : 'New';
        showToast(`Status changed to ${next} for ${item.name}`);
        return { ...item, status: next };
      }
      return item;
    }));
  };

  const deleteEnquiry = (id) => {
    setEnquiries(enquiries.filter(e => e.id !== id));
    showToast('Enquiry removed');
  };

  const deleteStudent = (studentId) => {
    setStudents(students.filter(s => s.studentId !== studentId));
    showToast(`Student record ${studentId} removed`);
  };

  // CSV Exporter
  const exportStudentsCSV = () => {
    const headers = ['Student ID', 'Name', 'Phone', 'Email', 'Parent Name', 'Program', 'Class', 'Attendance %', 'Test Score', 'Fee Total', 'Fee Paid', 'Fee Due', 'Status'];
    const rows = students.map(s => [
      s.studentId, `"${s.name}"`, s.phone, s.email, `"${s.parentName}"`, `"${s.course}"`, s.className, s.attendance, s.score, s.feeTotal, s.feePaid, s.feeDue, s.status
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'brightpath_students_directory.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Student directory exported to CSV');
  };

  // Calculations for KPI Cards
  const totalFeesCollected = transactions.filter(t => t.status === 'Paid').reduce((acc, t) => acc + t.amount, 0) + 4000000;
  const totalFeesDue = students.reduce((acc, s) => acc + (s.feeDue || 0), 0);

  return (
    <div className="admin-layout">
      {/* Sidebar Navigation */}
      <aside className="admin-sidebar">
        <Link to="/" className="logo admin-logo">
          <span className="logo-icon"><GraduationCap /></span>
          <span>brightpath<span className="logo-dot">.</span><small>ACADEMY ADMIN</small></span>
        </Link>
        <div className="side-caption">ACADEMY MANAGEMENT</div>

        {nav.map(([n, IconComponent, count]) => (
          <button
            key={n}
            className={tab === n ? 'active' : ''}
            onClick={() => { setTab(n); setGlobalSearch(''); }}
          >
            <IconComponent size={17} />
            <span>{n}</span>
            {count > 0 && <i>{count}</i>}
          </button>
        ))}

        <div className="admin-side-stats">
          <small>CURRENT ENROLMENT</small>
          <b>1,284 Students</b>
          <div className="progress"><i style={{ width: '84%' }} /></div>
          <span>84% Centre Capacity</span>
        </div>

        <div className="side-profile">
          <span>BP</span>
          <div>
            <b>BrightPath Academy</b>
            <small>admin@brightpath.in</small>
          </div>
          <ChevronDown size={14} />
        </div>
      </aside>

      {/* Main Admin Area */}
      <main className="admin-main">
        {/* Header Bar */}
        <header className="admin-header">
          <div>
            <div className="eyebrow dark"><span /> MONDAY, 24 NOVEMBER 2025 · AHMEDABAD CAMPUS</div>
            <h1>{tab === 'Overview' ? 'Good morning, BrightPath.' : tab}</h1>
            <p>
              {tab === 'Overview' && 'Comprehensive academy operations, real-time enquiries, and performance analytics.'}
              {tab === 'Enquiries' && 'Track, filter, and convert admission enquiries from the website and counselling desk.'}
              {tab === 'Students' && 'Complete student roster, attendance metrics, test performances, and fee profiles.'}
              {tab === 'Courses' && 'Manage programs, course pricing, duration, and website catalogue details.'}
              {tab === 'Batches' && 'Daily classroom schedule, batch occupancy, timings, and faculty allocations.'}
              {tab === 'Faculty' && 'Core educators, assigned batches, qualifications, and lecture schedules.'}
              {tab === 'Fees' && 'Fee collections, instalment reminders, dues tracking, and payment receipts.'}
            </p>
          </div>

          <div className="admin-header-actions">
            {/* Global Search */}
            <div className="admin-search-wrapper">
              <Search size={15} />
              <input
                type="text"
                placeholder="Search students, enquiries, courses..."
                value={globalSearch}
                onChange={e => setGlobalSearch(e.target.value)}
              />
              {globalSearch && <button onClick={() => setGlobalSearch('')}><X size={13} /></button>}
            </div>

            {/* Notifications Bell */}
            <div className="notif-wrapper">
              <button className="icon-btn" onClick={() => setShowNotifs(!showNotifs)} title="Notifications">
                <Bell size={18} />
                <span className="notif-dot">{notificationsList.length}</span>
              </button>
              {showNotifs && (
                <div className="notif-dropdown">
                  <div className="notif-head">
                    <b>Notifications & Activity</b>
                    <small>{notificationsList.length} unread</small>
                  </div>
                  <div className="notif-body">
                    {notificationsList.map(n => (
                      <div key={n.id} className="notif-item">
                        <span className="notif-icon">●</span>
                        <div>
                          <p>{n.text}</p>
                          <small>{n.time}</small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <span className="api-pill"><i />{apiState}</span>
            <Link to="/" className="view-website">View website <ArrowUpRight size={13} /></Link>
          </div>
        </header>

        {/* ==============================================================
            TAB: OVERVIEW (DASHBOARD)
            ============================================================== */}
        {tab === 'Overview' && (
          <>
            {/* Action Bar */}
            <div className="dashboard-action-bar">
              <span>Quick Academy Actions:</span>
              <button className="btn btn-orange" onClick={() => setActiveModal('add-student')}><Plus size={14} /> New Student</button>
              <button className="btn btn-blue" onClick={() => setActiveModal('add-enquiry')}><ClipboardList size={14} /> Record Enquiry</button>
              <button className="btn btn-outline" onClick={() => setActiveModal('record-payment')}><IndianRupee size={14} /> Record Fee Payment</button>
              <button className="btn btn-outline" onClick={() => setActiveModal('add-batch')}><CalendarDays size={14} /> Add Batch</button>
            </div>

            {/* KPI Cards */}
            <div className="kpi-grid">
              <div className="kpi-card">
                <div><span>Total Students Enrolled</span><Users /></div>
                <b>1,284</b>
                <small><em>↗</em> +8.4% growth this month</small>
              </div>
              <div className="kpi-card">
                <div><span>New Enquiries</span><ClipboardList /></div>
                <b>{enquiries.length}</b>
                <small><em>↗</em> 4 require immediate follow-up</small>
              </div>
              <div className="kpi-card">
                <div><span>Active Batches Running</span><GraduationCap /></div>
                <b>{batchesList.length}</b>
                <small>Across Engineering, Medical & School</small>
              </div>
              <div className="kpi-card">
                <div><span>Total Fees Collected</span><IndianRupee /></div>
                <b>₹{(totalFeesCollected / 100000).toFixed(2)}L</b>
                <small><em>↗</em> 86% of quarterly target</small>
              </div>
            </div>

            {/* Dashboard Row 1: Enrolment Chart & Today at a Glance */}
            <div className="dashboard-grid">
              <section className="panel">
                <div className="panel-title">
                  <div>
                    <h3>Enrolment Overview & Trend</h3>
                    <p>New student admissions across 12 months</p>
                  </div>
                  <select value={chartYear} onChange={e => setChartYear(e.target.value)}>
                    <option value="2025">Year 2025 (Current)</option>
                    <option value="2024">Year 2024 (Previous)</option>
                  </select>
                </div>

                <div className="bar-chart">
                  <div className="y-labels">
                    <span>120</span>
                    <span>90</span>
                    <span>60</span>
                    <span>30</span>
                    <span>0</span>
                  </div>
                  <div className="bars">
                    <div className="bar-guides"><i /><i /><i /><i /><i /></div>
                    {enrolmentData[chartYear].map(([m, v]) => (
                      <div key={m} className="bar-col" title={`${m}: ${v} students enrolled`}>
                        <div className="bar" style={{ height: (v / 120 * 100) + '%' }} />
                        <small>{m}</small>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section className="panel at-glance">
                <div className="panel-title">
                  <div>
                    <h3>Today at a Glance</h3>
                    <p>Live campus operations</p>
                  </div>
                  <span className="live-tag">LIVE NOW</span>
                </div>
                <div className="glance-row">
                  <span>Classes currently in session</span>
                  <b>3 batches</b>
                </div>
                <div className="glance-row">
                  <span>Overall attendance today</span>
                  <b>94.2%</b>
                </div>
                <div className="glance-row">
                  <span>Pending enquiries to call</span>
                  <b className="orange">{enquiries.filter(e => e.status === 'New').length}</b>
                </div>
                <div className="glance-row">
                  <span>Fee instalments due this week</span>
                  <b className="orange">23 students</b>
                </div>
                <div className="glance-row">
                  <span>Faculty on duty</span>
                  <b>5 / 5 mentors</b>
                </div>
                <button onClick={() => setTab('Enquiries')} className="text-action">
                  Open enquiry pipeline <ArrowRight size={13} />
                </button>
              </section>
            </div>

            {/* Dashboard Row 2: Live Class Schedule & Category Distribution */}
            <div className="dashboard-grid" style={{ gridTemplateColumns: '1.2fr 1fr' }}>
              <section className="panel">
                <div className="panel-title">
                  <div>
                    <h3>Today’s Academic Schedule</h3>
                    <p>Classroom & batch status</p>
                  </div>
                  <button className="text-action" onClick={() => setTab('Batches')}>View all batches <ArrowRight size={13} /></button>
                </div>
                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>BATCH</th>
                        <th>SUBJECT / FACULTY</th>
                        <th>TIMING</th>
                        <th>ROOM</th>
                        <th>STATUS</th>
                      </tr>
                    </thead>
                    <tbody>
                      {batchesList.slice(0, 4).map(b => (
                        <tr key={b.id}>
                          <td><b>{b.name}</b></td>
                          <td>{b.instructor}</td>
                          <td><Clock size={11} style={{ marginRight: 4 }} />{b.timing}</td>
                          <td>{b.room}</td>
                          <td><span className={'status ' + (b.status === 'Live Now' ? 'enrolled' : 'contacted')}>{b.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <section className="panel">
                <div className="panel-title">
                  <div>
                    <h3>Programs Distribution</h3>
                    <p>Enrolment breakdown by track</p>
                  </div>
                </div>
                <div className="distribution-list">
                  <div className="dist-item">
                    <div className="dist-head">
                      <span>Engineering (JEE / GUJCET)</span>
                      <b>580 students (45%)</b>
                    </div>
                    <div className="progress"><i style={{ width: '45%' }} /></div>
                  </div>
                  <div className="dist-item">
                    <div className="dist-head">
                      <span>Medical (NEET / Repeater)</span>
                      <b>460 students (36%)</b>
                    </div>
                    <div className="progress" style={{ background: '#eef5f0' }}><i style={{ width: '36%', background: '#4fa377' }} /></div>
                  </div>
                  <div className="dist-item">
                    <div className="dist-head">
                      <span>School & Foundation (8-12)</span>
                      <b>244 students (19%)</b>
                    </div>
                    <div className="progress" style={{ background: '#fdf3eb' }}><i style={{ width: '19%', background: '#e58b54' }} /></div>
                  </div>
                </div>
              </section>
            </div>

            {/* Dashboard Row 3: Latest Enquiries Preview */}
            <section className="panel recent-panel">
              <div className="panel-title">
                <div>
                  <h3>Recent Admission Inquiries</h3>
                  <p>Follow up with students and parents while interest is fresh</p>
                </div>
                <button className="text-action" onClick={() => setTab('Enquiries')}>View all enquiries ({enquiries.length}) <ArrowRight size={13} /></button>
              </div>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>STUDENT NAME</th>
                      <th>CONTACT</th>
                      <th>PROGRAM</th>
                      <th>SOURCE</th>
                      <th>STATUS</th>
                      <th>QUICK ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.slice(0, 5).map(e => (
                      <tr key={e.id}>
                        <td><b>{e.name}</b></td>
                        <td>{e.phone}</td>
                        <td>{e.course}</td>
                        <td>{e.source || 'Website'}</td>
                        <td>
                          <button
                            className={'status ' + String(e.status || 'New').toLowerCase()}
                            onClick={() => cycleEnquiryStatus(e.id)}
                            title="Click to change status"
                          >
                            {e.status || 'New'}
                          </button>
                        </td>
                        <td>
                          <button className="small-action-btn" onClick={() => { setSelectedItem(e); setActiveModal('view-enquiry'); }}>
                            <Eye size={12} /> View Details
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {/* ==============================================================
            TAB: ENQUIRIES MANAGEMENT
            ============================================================== */}
        {tab === 'Enquiries' && (
          <section className="panel full-panel">
            <div className="panel-title">
              <div>
                <h3>Admission Inquiries & Leads Pipeline</h3>
                <p>Manage and convert prospective student enquiries from website, walk-ins and phone calls.</p>
              </div>
              <div className="panel-controls">
                <button className="btn btn-orange" onClick={() => setActiveModal('add-enquiry')}>
                  <Plus size={14} /> New Enquiry
                </button>
              </div>
            </div>

            {/* Filters Bar */}
            <div className="filter-controls-row">
              <div className="filter-pill-group">
                {['All', 'New', 'Contacted', 'Enrolled'].map(f => (
                  <button
                    key={f}
                    className={enquiryFilter === f ? 'active' : ''}
                    onClick={() => setEnquiryFilter(f)}
                  >
                    {f} ({f === 'All' ? enquiries.length : enquiries.filter(e => e.status === f).length})
                  </button>
                ))}
              </div>

              <div className="filter-select-group">
                <select value={enquiryCourseFilter} onChange={e => setEnquiryCourseFilter(e.target.value)}>
                  <option value="All">All Programs</option>
                  {coursesList.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                </select>
              </div>
            </div>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>LEAD ID</th>
                    <th>STUDENT NAME</th>
                    <th>PHONE & EMAIL</th>
                    <th>INTERESTED PROGRAM</th>
                    <th>CATEGORY</th>
                    <th>SOURCE</th>
                    <th>STATUS</th>
                    <th>NOTES / MESSAGE</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEnquiries.map(e => (
                    <tr key={e.id}>
                      <td><small>{e.id}</small></td>
                      <td><b>{e.name}</b></td>
                      <td>
                        <div>{e.phone}</div>
                        <small style={{ color: '#8898a3' }}>{e.email || '—'}</small>
                      </td>
                      <td>{e.course}</td>
                      <td><span className="cat-pill">{e.category || 'General'}</span></td>
                      <td><small>{e.source || 'Website'}</small></td>
                      <td>
                        <button
                          className={'status ' + String(e.status || 'New').toLowerCase()}
                          onClick={() => cycleEnquiryStatus(e.id)}
                          title="Click to cycle status (New → Contacted → Enrolled)"
                        >
                          {e.status || 'New'}
                        </button>
                      </td>
                      <td style={{ maxWidth: 220, whiteSpace: 'normal' }}>
                        <small>{e.notes || 'No notes added yet.'}</small>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button className="icon-action-btn" title="View details" onClick={() => { setSelectedItem(e); setActiveModal('view-enquiry'); }}>
                            <Eye size={13} />
                          </button>
                          <button className="icon-action-btn text-danger" title="Delete" onClick={() => deleteEnquiry(e.id)}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredEnquiries.length === 0 && (
                    <tr>
                      <td colSpan="9" style={{ textAlign: 'center', padding: '40px 0', color: '#89959b' }}>
                        No enquiries match the selected filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ==============================================================
            TAB: STUDENTS DIRECTORY
            ============================================================== */}
        {tab === 'Students' && (
          <section className="panel full-panel">
            <div className="panel-title">
              <div>
                <h3>Student Directory & Academic Records</h3>
                <p>View student enrollment details, attendance consistency, exam performance and fee statuses.</p>
              </div>
              <div className="panel-controls">
                <button className="btn btn-outline" onClick={exportStudentsCSV}>
                  <Download size={14} /> Export CSV
                </button>
                <button className="btn btn-orange" onClick={() => setActiveModal('add-student')}>
                  <Plus size={14} /> Add Student
                </button>
              </div>
            </div>

            {/* Filter controls */}
            <div className="filter-controls-row">
              <div className="filter-pill-group">
                {['All', 'Engineering', 'Medical', 'School'].map(cat => (
                  <button
                    key={cat}
                    className={studentCategoryFilter === cat ? 'active' : ''}
                    onClick={() => setStudentCategoryFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="filter-select-group">
                <select value={studentFeeFilter} onChange={e => setStudentFeeFilter(e.target.value)}>
                  <option value="All">All Fee Statuses</option>
                  <option value="Active">Fees Paid in Full</option>
                  <option value="Fee due">Pending Instalment / Dues</option>
                </select>
              </div>
            </div>

            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>STUDENT ID</th>
                    <th>NAME & PARENT</th>
                    <th>PROGRAM & CLASS</th>
                    <th>ALLOCATED BATCH</th>
                    <th>ATTENDANCE</th>
                    <th>LATEST SCORE</th>
                    <th>FEE BALANCE</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStudents.map(s => (
                    <tr key={s.studentId}>
                      <td><b>{s.studentId}</b></td>
                      <td>
                        <div><b>{s.name}</b></div>
                        <small style={{ color: '#87959c' }}>Parent: {s.parentName}</small>
                      </td>
                      <td>
                        <div>{s.course}</div>
                        <small style={{ color: '#87959c' }}>{s.className}</small>
                      </td>
                      <td><small>{s.batch}</small></td>
                      <td>
                        <span className="attendance-pill" style={{ color: s.attendance >= 90 ? '#468b61' : '#c97945' }}>
                          <b>{s.attendance}%</b>
                        </span>
                      </td>
                      <td><b>{s.score}/100</b></td>
                      <td>
                        {s.feeDue > 0 ? (
                          <span style={{ color: '#d17f4e', fontWeight: 700 }}>Due: ₹{s.feeDue.toLocaleString('en-IN')}</span>
                        ) : (
                          <span style={{ color: '#528e64', fontWeight: 600 }}>Cleared</span>
                        )}
                      </td>
                      <td>
                        <span className={'status ' + (s.status === 'Active' ? 'enrolled' : 'new')}>
                          {s.status}
                        </span>
                      </td>
                      <td>
                        <div className="actions-cell">
                          <button className="icon-action-btn" title="View profile" onClick={() => { setSelectedItem(s); setActiveModal('view-student'); }}>
                            <Eye size={13} />
                          </button>
                          <button className="icon-action-btn text-danger" title="Delete record" onClick={() => deleteStudent(s.studentId)}>
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {filteredStudents.length === 0 && (
                    <tr>
                      <td colSpan="9" style={{ textAlign: 'center', padding: '40px 0', color: '#89959b' }}>
                        No student records match the search or filter query.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* ==============================================================
            TAB: COURSES & PROGRAMS MANAGEMENT
            ============================================================== */}
        {tab === 'Courses' && (
          <section className="panel full-panel">
            <div className="panel-title">
              <div>
                <h3>Programs & Academic Offerings</h3>
                <p>Manage curriculum, course pricing, syllabus scope and classroom capacities shown on website.</p>
              </div>
              <div className="panel-controls">
                <button className="btn btn-orange" onClick={() => setActiveModal('add-course')}>
                  <Plus size={14} /> Add New Course
                </button>
              </div>
            </div>

            <div className="filter-controls-row">
              <div className="filter-pill-group">
                {['All', 'Engineering', 'Medical', 'School'].map(cat => (
                  <button
                    key={cat}
                    className={courseCategoryFilter === cat ? 'active' : ''}
                    onClick={() => setCourseCategoryFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="admin-course-grid-rich">
              {filteredCourses.map(c => (
                <div key={c.id} className="admin-course-item">
                  <div className="course-item-img">
                    <img src={c.image} alt={c.title} />
                    <span className="course-item-tag">{c.tag}</span>
                  </div>
                  <div className="course-item-content">
                    <div className="course-item-header">
                      <span className="cat-pill">{c.category}</span>
                      <b>{money(c.price)}</b>
                    </div>
                    <h4>{c.title}</h4>
                    <p>{c.desc}</p>
                    <div className="course-item-meta">
                      <span><Clock size={12} /> {c.duration}</span>
                      <span><MapPin size={12} /> {c.mode}</span>
                    </div>
                    <div className="course-item-footer">
                      <span className="status enrolled">Live on Website</span>
                      <small>32 Enrolled</small>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ==============================================================
            TAB: BATCHES & TIMETABLE
            ============================================================== */}
        {tab === 'Batches' && (
          <section className="panel full-panel">
            <div className="panel-title">
              <div>
                <h3>Batches & Campus Timetable</h3>
                <p>Daily class schedules, lecture room occupancy and assigned faculty leads.</p>
              </div>
              <div className="panel-controls">
                <button className="btn btn-orange" onClick={() => setActiveModal('add-batch')}>
                  <Plus size={14} /> Create Batch
                </button>
              </div>
            </div>

            <div className="batches-grid">
              {batchesList.map(b => (
                <div key={b.id} className="batch-card">
                  <div className="batch-head">
                    <div>
                      <small>{b.id}</small>
                      <h4>{b.name}</h4>
                    </div>
                    <span className={'status ' + (b.status === 'Live Now' ? 'enrolled' : 'contacted')}>
                      {b.status}
                    </span>
                  </div>

                  <div className="batch-info-row">
                    <span>Program:</span>
                    <b>{b.course}</b>
                  </div>
                  <div className="batch-info-row">
                    <span>Instructor:</span>
                    <b>{b.instructor}</b>
                  </div>
                  <div className="batch-info-row">
                    <span>Timing:</span>
                    <span><Clock size={12} style={{ marginRight: 4 }} />{b.timing}</span>
                  </div>
                  <div className="batch-info-row">
                    <span>Days & Room:</span>
                    <span>{b.days} · <b>{b.room}</b></span>
                  </div>

                  <div className="batch-progress-section">
                    <div className="dist-head">
                      <span>Seat Capacity</span>
                      <b>{b.enrolled} / {b.capacity} Students</b>
                    </div>
                    <div className="progress">
                      <i style={{ width: `${(b.enrolled / b.capacity) * 100}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ==============================================================
            TAB: FACULTY MANAGEMENT
            ============================================================== */}
        {tab === 'Faculty' && (
          <section className="panel full-panel">
            <div className="panel-title">
              <div>
                <h3>Academic Faculty & Mentors</h3>
                <p>Distinguished educators, department heads and academic instructors.</p>
              </div>
            </div>

            <div className="faculty-admin-grid">
              {facultyList.map(f => (
                <div key={f.id} className="faculty-admin-card">
                  <div className="faculty-admin-photo">
                    <img src={f.image} alt={f.name} />
                    <span className="faculty-rating">★ {f.rating}</span>
                  </div>
                  <div className="faculty-admin-body">
                    <div className="faculty-status-pill">{f.status}</div>
                    <h4>{f.name}</h4>
                    <span className="faculty-subj">{f.subject}</span>
                    <small className="faculty-qual">{f.qualification}</small>
                    <div className="faculty-stats-row">
                      <div>
                        <b>{f.experience}</b>
                        <small>Experience</small>
                      </div>
                      <div>
                        <b>{f.batches} Batches</b>
                        <small>Allocated</small>
                      </div>
                      <div>
                        <b>{f.studentsCount}+</b>
                        <small>Mentored</small>
                      </div>
                    </div>
                    <div className="faculty-contact-row">
                      <span><Phone size={12} /> {f.phone}</span>
                      <span><Mail size={12} /> {f.email}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ==============================================================
            TAB: FEES & FINANCIALS
            ============================================================== */}
        {tab === 'Fees' && (
          <section className="fee-grid">
            <div className="panel fee-summary">
              <span>Total Fees Collected</span>
              <b>₹{(totalFeesCollected / 100000).toFixed(2)} Lakhs</b>
              <small>86% of current academic year revenue</small>
              <div className="progress"><i style={{ width: '86%' }} /></div>
              <p>Annual Target: <strong>₹65,00,000</strong></p>
            </div>

            <div className="panel fee-summary">
              <span>Outstanding Fee Balance</span>
              <b>₹{(totalFeesDue / 100000).toFixed(2)} Lakhs</b>
              <small className="orange">{students.filter(s => s.feeDue > 0).length} students with instalment due</small>
              <div className="progress red"><i style={{ width: '24%' }} /></div>
              <p>Average collection turnaround: <strong>4.2 days</strong></p>
            </div>

            <section className="panel fee-table">
              <div className="panel-title">
                <div>
                  <h3>Recent Fee Transactions & Receipts</h3>
                  <p>Real-time payment logs, online transfers and offline fee desk receipts</p>
                </div>
                <button className="btn btn-orange" onClick={() => setActiveModal('record-payment')}>
                  <Plus size={14} /> Record Fee Payment
                </button>
              </div>

              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>TXN ID</th>
                      <th>STUDENT NAME</th>
                      <th>STUDENT ID</th>
                      <th>PROGRAM</th>
                      <th>AMOUNT</th>
                      <th>PAYMENT METHOD</th>
                      <th>DATE</th>
                      <th>STATUS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map(t => (
                      <tr key={t.id}>
                        <td><small>{t.id}</small></td>
                        <td><b>{t.studentName}</b></td>
                        <td>{t.studentId}</td>
                        <td>{t.course}</td>
                        <td><b>₹{t.amount.toLocaleString('en-IN')}</b></td>
                        <td><small>{t.method}</small></td>
                        <td><small>{t.date}</small></td>
                        <td>
                          <span className={'status ' + (t.status === 'Paid' ? 'enrolled' : 'new')}>
                            {t.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </section>
        )}

        {/* Admin Footer */}
        <div className="admin-footer">
          BRIGHTPATH ACADEMY · ENTERPRISE MANAGEMENT CONSOLE
          <span>Institute ID: BP-AHM-01 · Session 2025–26</span>
        </div>
      </main>

      {/* ==============================================================
          MODALS & DIALOGS
          ============================================================== */}

      {/* Modal: Add Student */}
      {activeModal === 'add-student' && (
        <div className="admin-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Register New Student</h3>
              <button className="close-btn" onClick={() => setActiveModal(null)}><X size={16} /></button>
            </div>
            <form onSubmit={handleAddStudent} className="modal-form">
              <label>Full Name *
                <input required placeholder="Student's full name" value={newStudent.name} onChange={e => setNewStudent({ ...newStudent, name: e.target.value })} />
              </label>

              <div className="modal-form-row">
                <label>Phone Number *
                  <input required placeholder="+91 98765 00000" value={newStudent.phone} onChange={e => setNewStudent({ ...newStudent, phone: e.target.value })} />
                </label>
                <label>Parent / Guardian Name
                  <input placeholder="Father / Mother name" value={newStudent.parentName} onChange={e => setNewStudent({ ...newStudent, parentName: e.target.value })} />
                </label>
              </div>

              <div className="modal-form-row">
                <label>Enrolling Program
                  <select value={newStudent.course} onChange={e => setNewStudent({ ...newStudent, course: e.target.value })}>
                    {coursesList.map(c => <option key={c.id} value={c.title}>{c.title} ({money(c.price)})</option>)}
                  </select>
                </label>
                <label>Class Level
                  <select value={newStudent.className} onChange={e => setNewStudent({ ...newStudent, className: e.target.value })}>
                    <option>Class 8</option>
                    <option>Class 9</option>
                    <option>Class 10</option>
                    <option>Class 11</option>
                    <option>Class 12</option>
                    <option>Repeater</option>
                  </select>
                </label>
              </div>

              <div className="modal-form-row">
                <label>Batch Allocation
                  <select value={newStudent.batch} onChange={e => setNewStudent({ ...newStudent, batch: e.target.value })}>
                    {batchesList.map(b => <option key={b.id} value={`${b.name} (${b.room})`}>{b.name} ({b.room})</option>)}
                  </select>
                </label>
                <label>Initial Fee Paid (₹)
                  <input type="number" placeholder="20000" value={newStudent.feePaid} onChange={e => setNewStudent({ ...newStudent, feePaid: e.target.value })} />
                </label>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-orange">Confirm & Enrol Student</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Enquiry */}
      {activeModal === 'add-enquiry' && (
        <div className="admin-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Record Admission Enquiry</h3>
              <button className="close-btn" onClick={() => setActiveModal(null)}><X size={16} /></button>
            </div>
            <form onSubmit={handleAddEnquiry} className="modal-form">
              <label>Candidate Name *
                <input required placeholder="Student or Parent Name" value={newEnquiry.name} onChange={e => setNewEnquiry({ ...newEnquiry, name: e.target.value })} />
              </label>

              <div className="modal-form-row">
                <label>Contact Phone *
                  <input required placeholder="+91 98765 00000" value={newEnquiry.phone} onChange={e => setNewEnquiry({ ...newEnquiry, phone: e.target.value })} />
                </label>
                <label>Email Address
                  <input type="email" placeholder="email@example.com" value={newEnquiry.email} onChange={e => setNewEnquiry({ ...newEnquiry, email: e.target.value })} />
                </label>
              </div>

              <div className="modal-form-row">
                <label>Target Program
                  <select value={newEnquiry.course} onChange={e => setNewEnquiry({ ...newEnquiry, course: e.target.value })}>
                    {coursesList.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                  </select>
                </label>
                <label>Enquiry Source
                  <select value={newEnquiry.source} onChange={e => setNewEnquiry({ ...newEnquiry, source: e.target.value })}>
                    <option>Phone Call</option>
                    <option>Walk-in Desk</option>
                    <option>Website Form</option>
                    <option>Student Referral</option>
                  </select>
                </label>
              </div>

              <label>Counsellor Notes / Student Goals
                <textarea rows="3" placeholder="Enter notes from the counselling discussion..." value={newEnquiry.notes} onChange={e => setNewEnquiry({ ...newEnquiry, notes: e.target.value })} />
              </label>

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-orange">Save Enquiry</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Course */}
      {activeModal === 'add-course' && (
        <div className="admin-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Create New Course Offering</h3>
              <button className="close-btn" onClick={() => setActiveModal(null)}><X size={16} /></button>
            </div>
            <form onSubmit={handleAddCourse} className="modal-form">
              <label>Course Title *
                <input required placeholder="e.g. CBSE Class 10 Board Accelerator" value={newCourse.title} onChange={e => setNewCourse({ ...newCourse, title: e.target.value })} />
              </label>

              <div className="modal-form-row">
                <label>Category
                  <select value={newCourse.category} onChange={e => setNewCourse({ ...newCourse, category: e.target.value })}>
                    <option>Engineering</option>
                    <option>Medical</option>
                    <option>School</option>
                  </select>
                </label>
                <label>Program Fee (₹) *
                  <input required type="number" placeholder="35000" value={newCourse.price} onChange={e => setNewCourse({ ...newCourse, price: e.target.value })} />
                </label>
              </div>

              <div className="modal-form-row">
                <label>Duration
                  <input placeholder="e.g. 10 months" value={newCourse.duration} onChange={e => setNewCourse({ ...newCourse, duration: e.target.value })} />
                </label>
                <label>Mode
                  <select value={newCourse.mode} onChange={e => setNewCourse({ ...newCourse, mode: e.target.value })}>
                    <option>Classroom</option>
                    <option>Classroom + Online</option>
                    <option>Hybrid</option>
                    <option>Online Only</option>
                  </select>
                </label>
              </div>

              <label>Short Description
                <textarea rows="2" placeholder="Course overview shown on catalogue..." value={newCourse.desc} onChange={e => setNewCourse({ ...newCourse, desc: e.target.value })} />
              </label>

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-orange">Publish Program</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Add Batch */}
      {activeModal === 'add-batch' && (
        <div className="admin-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Create Academic Batch</h3>
              <button className="close-btn" onClick={() => setActiveModal(null)}><X size={16} /></button>
            </div>
            <form onSubmit={handleAddBatch} className="modal-form">
              <label>Batch Name *
                <input required placeholder="e.g. JEE Target Evening" value={newBatch.name} onChange={e => setNewBatch({ ...newBatch, name: e.target.value })} />
              </label>

              <div className="modal-form-row">
                <label>Course Track
                  <select value={newBatch.course} onChange={e => setNewBatch({ ...newBatch, course: e.target.value })}>
                    {coursesList.map(c => <option key={c.id} value={c.title}>{c.title}</option>)}
                  </select>
                </label>
                <label>Assigned Faculty Lead
                  <select value={newBatch.instructor} onChange={e => setNewBatch({ ...newBatch, instructor: e.target.value })}>
                    {facultyList.map(f => <option key={f.id} value={f.name}>{f.name} ({f.subject.split('·')[0]})</option>)}
                  </select>
                </label>
              </div>

              <div className="modal-form-row">
                <label>Schedule Timing
                  <input placeholder="e.g. 4:00 PM – 7:00 PM" value={newBatch.timing} onChange={e => setNewBatch({ ...newBatch, timing: e.target.value })} />
                </label>
                <label>Classroom / Lab
                  <input placeholder="e.g. Room 204" value={newBatch.room} onChange={e => setNewBatch({ ...newBatch, room: e.target.value })} />
                </label>
              </div>

              <div className="modal-form-row">
                <label>Schedule Days
                  <input placeholder="e.g. Mon, Wed, Fri" value={newBatch.days} onChange={e => setNewBatch({ ...newBatch, days: e.target.value })} />
                </label>
                <label>Max Capacity
                  <input type="number" placeholder="40" value={newBatch.capacity} onChange={e => setNewBatch({ ...newBatch, capacity: e.target.value })} />
                </label>
              </div>

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-orange">Create Batch</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Record Fee Payment */}
      {activeModal === 'record-payment' && (
        <div className="admin-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Record Fee Receipt</h3>
              <button className="close-btn" onClick={() => setActiveModal(null)}><X size={16} /></button>
            </div>
            <form onSubmit={handleRecordPayment} className="modal-form">
              <label>Select Student *
                <select value={newPayment.studentId} onChange={e => setNewPayment({ ...newPayment, studentId: e.target.value })}>
                  {students.map(s => (
                    <option key={s.studentId} value={s.studentId}>
                      {s.name} ({s.studentId}) — Due: ₹{s.feeDue.toLocaleString('en-IN')}
                    </option>
                  ))}
                </select>
              </label>

              <div className="modal-form-row">
                <label>Amount Received (₹) *
                  <input required type="number" placeholder="10000" value={newPayment.amount} onChange={e => setNewPayment({ ...newPayment, amount: e.target.value })} />
                </label>
                <label>Payment Method
                  <select value={newPayment.method} onChange={e => setNewPayment({ ...newPayment, method: e.target.value })}>
                    <option>UPI (Google Pay / PhonePe)</option>
                    <option>Net Banking / IMPS</option>
                    <option>Debit / Credit Card POS</option>
                    <option>Cash Deposit</option>
                    <option>Cheque Deposit</option>
                  </select>
                </label>
              </div>

              <label>Reference Note / Bank UTR
                <input placeholder="e.g. UPI Ref / UTR / Cheque number" value={newPayment.notes} onChange={e => setNewPayment({ ...newPayment, notes: e.target.value })} />
              </label>

              <div className="modal-actions">
                <button type="button" className="btn btn-outline" onClick={() => setActiveModal(null)}>Cancel</button>
                <button type="submit" className="btn btn-orange">Confirm & Issue Receipt</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: View Student Profile */}
      {activeModal === 'view-student' && selectedItem && (
        <div className="admin-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3>Student Profile: {selectedItem.name}</h3>
                <small>{selectedItem.studentId} · {selectedItem.className}</small>
              </div>
              <button className="close-btn" onClick={() => setActiveModal(null)}><X size={16} /></button>
            </div>
            <div className="profile-detail-card">
              <div className="detail-row"><span>Program:</span> <b>{selectedItem.course}</b></div>
              <div className="detail-row"><span>Allocated Batch:</span> <b>{selectedItem.batch}</b></div>
              <div className="detail-row"><span>Parent / Guardian:</span> <b>{selectedItem.parentName}</b></div>
              <div className="detail-row"><span>Contact Phone:</span> <b>{selectedItem.phone}</b></div>
              <div className="detail-row"><span>Email:</span> <b>{selectedItem.email}</b></div>
              <div className="detail-row"><span>Attendance:</span> <b style={{ color: '#45946b' }}>{selectedItem.attendance}% consistency</b></div>
              <div className="detail-row"><span>Latest Exam Score:</span> <b style={{ color: '#d17f4e' }}>{selectedItem.score} / 100</b></div>
              <div className="detail-row"><span>Total Program Fee:</span> <b>₹{selectedItem.feeTotal?.toLocaleString('en-IN')}</b></div>
              <div className="detail-row"><span>Fees Paid:</span> <b style={{ color: '#45946b' }}>₹{selectedItem.feePaid?.toLocaleString('en-IN')}</b></div>
              <div className="detail-row"><span>Outstanding Dues:</span> <b style={{ color: selectedItem.feeDue > 0 ? '#d17f4e' : '#45946b' }}>₹{selectedItem.feeDue?.toLocaleString('en-IN')}</b></div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-blue" onClick={() => { setActiveModal('record-payment'); setNewPayment({ ...newPayment, studentId: selectedItem.studentId }); }}>
                Record Fee Payment
              </button>
              <button className="btn btn-outline" onClick={() => setActiveModal(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: View Enquiry Details */}
      {activeModal === 'view-enquiry' && selectedItem && (
        <div className="admin-modal-backdrop" onClick={() => setActiveModal(null)}>
          <div className="admin-modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3>Enquiry Details: {selectedItem.name}</h3>
                <small>{selectedItem.id} · {selectedItem.source || 'Website'}</small>
              </div>
              <button className="close-btn" onClick={() => setActiveModal(null)}><X size={16} /></button>
            </div>
            <div className="profile-detail-card">
              <div className="detail-row"><span>Interested Program:</span> <b>{selectedItem.course}</b></div>
              <div className="detail-row"><span>Category:</span> <b>{selectedItem.category || 'General'}</b></div>
              <div className="detail-row"><span>Contact Phone:</span> <b>{selectedItem.phone}</b></div>
              <div className="detail-row"><span>Email Address:</span> <b>{selectedItem.email || '—'}</b></div>
              <div className="detail-row"><span>Current Status:</span> <b>{selectedItem.status}</b></div>
              <div className="detail-row"><span>Notes & Discussion:</span> <p style={{ margin: '6px 0 0', color: '#556673', fontStyle: 'italic' }}>"{selectedItem.notes || 'No notes added.'}"</p></div>
            </div>
            <div className="modal-actions">
              <button className="btn btn-orange" onClick={() => { cycleEnquiryStatus(selectedItem.id); setActiveModal(null); }}>
                Update Status ({selectedItem.status === 'New' ? 'Mark Contacted' : 'Mark Enrolled'})
              </button>
              <button className="btn btn-outline" onClick={() => setActiveModal(null)}>Close</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Feedback */}
      {toast && (
        <div className="toast">
          <CheckCircle2 size={16} />
          <span>{toast}</span>
          <button onClick={() => setToast('')}><X size={14} /></button>
        </div>
      )}
    </div>
  );
}
