const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Department = require('../models/Department');
const User = require('../models/User');
const Complaint = require('../models/Complaint');

dotenv.config({ path: path.join(__dirname, '../.env') });

const departments = [
  {
    name: 'Public Works',
    code: 'PWD',
    categories: ['Roads', 'Bridges', 'Buildings', 'Potholes', 'Footpaths'],
    contactEmail: 'pwd@city.gov'
  },
  {
    name: 'Water Supply & Sewage',
    code: 'WS',
    categories: ['Water Leakage', 'No Water Supply', 'Contaminated Water', 'Drainage Overflow', 'Sewage Blockage'],
    contactEmail: 'water@city.gov'
  },
  {
    name: 'Electricity Board',
    code: 'EB',
    categories: ['Power Outage', 'Street Lights', 'Fallen Wire', 'Faulty Meter', 'Voltage Fluctuation'],
    contactEmail: 'electricity@city.gov'
  },
  {
    name: 'Health & Sanitation',
    code: 'HD',
    categories: ['Garbage Accumulation', 'Dead Animals', 'Mosquito Breeding', 'Public Toilet Hygiene', 'Hospital Complaints'],
    contactEmail: 'health@city.gov'
  },
  {
    name: 'Transport & Traffic',
    code: 'TR',
    categories: ['Broken Traffic Signal', 'Public Bus Delay', 'Illegal Parking', 'Auto/Taxi Overcharging'],
    contactEmail: 'transport@city.gov'
  },
  {
    name: 'Municipal Corporation',
    code: 'MC',
    categories: ['Encroachment', 'Illegal Construction', 'Park Maintenance', 'Stray Cattle/Dogs'],
    contactEmail: 'municipal@city.gov'
  }
];

const defaultUsers = [
  { name: 'System Administrator', email: 'admin@tracker.com', password: 'admin123', role: 'admin', department: 'Administration' },
  { name: 'PWD Field Officer', email: 'pwd.staff@tracker.com', password: 'staff123', role: 'staff', department: 'Public Works' },
  { name: 'EB Field Officer', email: 'eb.staff@tracker.com', password: 'staff123', role: 'staff', department: 'Electricity Board' },
  { name: 'Rahul Sharma', email: 'citizen@tracker.com', password: 'user123', role: 'student', department: 'General' },
  { name: 'Dr. Anita Verma', email: 'faculty@tracker.com', password: 'user123', role: 'faculty', department: 'Engineering' }
];

const buildSampleComplaints = (deptByCode, usersByEmail) => {
  const admin = usersByEmail['admin@tracker.com'];
  const pwdStaff = usersByEmail['pwd.staff@tracker.com'];
  const ebStaff = usersByEmail['eb.staff@tracker.com'];
  const citizen = usersByEmail['citizen@tracker.com'];
  const faculty = usersByEmail['faculty@tracker.com'];

  return [
    {
      title: 'Deep pothole near main gate crossing',
      description: 'Large pothole near the main campus entrance is causing two-wheeler skids and heavy traffic slowdown during peak hours.',
      category: 'Potholes',
      department: deptByCode.PWD,
      status: 'In Progress',
      priority: 'High',
      location: { address: 'Main Gate Road, Sector 4', city: 'New Delhi', pincode: '110001' },
      filedBy: citizen,
      assignedTo: pwdStaff,
      timeline: [
        { status: 'Open', comment: 'Complaint registered', updatedBy: citizen },
        { status: 'Open', comment: 'Assigned to PWD Field Officer', updatedBy: admin },
        { status: 'In Progress', comment: 'Site inspected; asphalt patching scheduled.', updatedBy: pwdStaff }
      ]
    },
    {
      title: 'Street lights non-functional on Hostel Lane',
      description: 'Six consecutive LED street lights along Hostel Lane have been dark for four nights, creating safety concerns for pedestrians.',
      category: 'Street Lights',
      department: deptByCode.EB,
      status: 'Open',
      priority: 'Urgent',
      location: { address: 'Hostel Lane, Block B', city: 'New Delhi', pincode: '110002' },
      filedBy: citizen,
      assignedTo: ebStaff,
      timeline: [
        { status: 'Open', comment: 'Complaint registered', updatedBy: citizen },
        { status: 'Open', comment: 'Assigned to EB Field Officer', updatedBy: admin }
      ]
    },
    {
      title: 'Contaminated tap water in Block C',
      description: 'Water coming from Block C overhead tanks has been muddy with an odor since yesterday morning and needs urgent testing.',
      category: 'Contaminated Water',
      department: deptByCode.WS,
      status: 'Open',
      priority: 'Urgent',
      location: { address: 'Block C Residential Quarters', city: 'New Delhi', pincode: '110003' },
      filedBy: faculty,
      timeline: [{ status: 'Open', comment: 'Complaint registered', updatedBy: faculty }]
    },
    {
      title: 'Garbage pileup behind market complex',
      description: 'Municipal waste bins behind the central market have overflowed for three days without collection, attracting stray animals.',
      category: 'Garbage Accumulation',
      department: deptByCode.HD,
      status: 'Resolved',
      priority: 'Medium',
      location: { address: 'Central Market Back Alley', city: 'New Delhi', pincode: '110004' },
      filedBy: citizen,
      assignedTo: pwdStaff,
      timeline: [
        { status: 'Open', comment: 'Complaint registered', updatedBy: citizen },
        { status: 'In Progress', comment: 'Sanitation truck dispatched to clear area.', updatedBy: admin },
        { status: 'Resolved', comment: 'Area cleared and extra bin placed.', updatedBy: admin }
      ]
    },
    {
      title: 'Malfunctioning traffic signal at Ring Junction',
      description: 'The red and green lights flash simultaneously at Ring Junction during morning rush hour, causing frequent bottlenecks.',
      category: 'Broken Traffic Signal',
      department: deptByCode.TR,
      status: 'In Progress',
      priority: 'High',
      location: { address: 'Ring Junction Chowk', city: 'New Delhi', pincode: '110005' },
      filedBy: faculty,
      assignedTo: ebStaff,
      timeline: [
        { status: 'Open', comment: 'Complaint registered', updatedBy: faculty },
        { status: 'Open', comment: 'Assigned to EB Field Officer', updatedBy: admin },
        { status: 'In Progress', comment: 'Controller board replacement underway.', updatedBy: ebStaff }
      ]
    },
    {
      title: 'Broken park benches in Community Park',
      description: 'Several wooden benches and one swing near the children play zone in Community Park have rusted bolts and broken planks.',
      category: 'Park Maintenance',
      department: deptByCode.MC,
      status: 'Closed',
      priority: 'Low',
      location: { address: 'Sector 7 Community Park', city: 'New Delhi', pincode: '110006' },
      filedBy: citizen,
      assignedTo: pwdStaff,
      timeline: [
        { status: 'Open', comment: 'Complaint registered', updatedBy: citizen },
        { status: 'In Progress', comment: 'Maintenance crew assigned.', updatedBy: pwdStaff },
        { status: 'Resolved', comment: 'All benches and swing repaired.', updatedBy: pwdStaff },
        { status: 'Closed', comment: 'Verified by supervisor and closed.', updatedBy: admin }
      ]
    },
    {
      title: 'Frequent voltage fluctuation in Science Wing',
      description: 'Repeated voltage drops in the Science Wing lab block are tripping sensitive equipment and air-conditioning units.',
      category: 'Voltage Fluctuation',
      department: deptByCode.EB,
      status: 'Resolved',
      priority: 'High',
      location: { address: 'Science Wing, Floor 2', city: 'New Delhi', pincode: '110007' },
      filedBy: faculty,
      assignedTo: ebStaff,
      timeline: [
        { status: 'Open', comment: 'Complaint registered', updatedBy: faculty },
        { status: 'In Progress', comment: 'Transformer tap settings inspected.', updatedBy: ebStaff },
        { status: 'Resolved', comment: 'Stabilizer unit replaced and load balanced.', updatedBy: ebStaff }
      ]
    },
    {
      title: 'Damaged footpath tiles near library plaza',
      description: 'Uneven and cracked concrete tiles along the library walkway collect rainwater and pose a tripping hazard.',
      category: 'Footpaths',
      department: deptByCode.PWD,
      status: 'Open',
      priority: 'Medium',
      location: { address: 'Library Plaza Walkway', city: 'New Delhi', pincode: '110008' },
      filedBy: faculty,
      timeline: [{ status: 'Open', comment: 'Complaint registered', updatedBy: faculty }]
    }
  ];
};

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/complaint_tracker';
    await mongoose.connect(mongoUri);

    await Department.bulkWrite(departments.map((department) => ({
      updateOne: {
        filter: { code: department.code },
        update: { $setOnInsert: department },
        upsert: true
      }
    })));

    const usersByEmail = {};
    for (const userData of defaultUsers) {
      let user = await User.findOne({ email: userData.email });
      if (!user) {
        user = await User.create(userData);
      }
      usersByEmail[user.email] = user._id;
    }

    const deptDocs = await Department.find();
    const deptByCode = Object.fromEntries(deptDocs.map((d) => [d.code, d._id]));

    const sampleComplaints = buildSampleComplaints(deptByCode, usersByEmail);
    for (const sample of sampleComplaints) {
      const exists = await Complaint.findOne({ title: sample.title });
      if (!exists) {
        await Complaint.create(sample);
      }
    }

    console.log('Database seeded successfully.');
    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedDatabase();
