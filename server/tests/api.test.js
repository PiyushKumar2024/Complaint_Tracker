const { describe, it, before, after } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

dotenv.config({ path: path.join(__dirname, '../.env') });
process.env.NODE_ENV = 'test';

const app = require('../app');
const User = require('../models/User');
const Complaint = require('../models/Complaint');

describe('Complaint Tracker API', () => {
  let server;
  let baseUrl;
  let deptId;
  let adminToken;
  let staffToken;
  let staffId;
  let citizenToken;
  let testStudentToken;
  let testStudentEmail;
  let createdComplaintId;

  const request = async (endpoint, options = {}) => {
    const res = await fetch(`${baseUrl}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {})
      }
    });
    const data = await res.json();
    return { status: res.status, data };
  };

  before(async () => {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/complaint_tracker';
    await mongoose.connect(mongoUri);
    server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}/api`;
    testStudentEmail = `test.user.${Date.now()}@tracker.com`;
  });

  after(async () => {
    if (createdComplaintId) await Complaint.findByIdAndDelete(createdComplaintId);
    if (testStudentEmail) await User.deleteOne({ email: testStudentEmail });
    if (server) await new Promise((resolve) => server.close(resolve));
    await mongoose.disconnect();
  });

  it('returns healthy status from /api/health', async () => {
    const { status, data } = await request('/health');
    assert.equal(status, 200);
    assert.equal(data.status, 'ok');
  });

  it('rejects invalid registration input', async () => {
    const { status } = await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name: 'A', email: 'not-an-email', password: '123' })
    });
    assert.equal(status, 400);
  });

  it('registers a new student and ignores forged role', async () => {
    const { status, data } = await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Test Student',
        email: testStudentEmail,
        password: 'password123',
        role: 'admin'
      })
    });
    assert.equal(status, 201);
    assert.equal(data.user.role, 'student');
    assert.ok(data.token);
    testStudentToken = data.token;
  });

  it('rejects duplicate email registration with 409', async () => {
    const { status } = await request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({
        name: 'Duplicate Student',
        email: testStudentEmail,
        password: 'password123'
      })
    });
    assert.equal(status, 409);
  });

  it('rejects wrong password and NoSQL operator payloads on login', async () => {
    const badPass = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'admin@tracker.com', password: 'wrong' })
    });
    assert.equal(badPass.status, 401);

    const nosql = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: { $ne: '' }, password: 'password123' })
    });
    assert.equal(nosql.status, 400);
  });

  it('logs in seeded admin, staff, and citizen accounts', async () => {
    const admin = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'admin@tracker.com', password: 'admin123' })
    });
    assert.equal(admin.status, 200);
    adminToken = admin.data.token;

    const staff = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'pwd.staff@tracker.com', password: 'staff123' })
    });
    assert.equal(staff.status, 200);
    staffToken = staff.data.token;
    staffId = staff.data.user.id;

    const citizen = await request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email: 'citizen@tracker.com', password: 'user123' })
    });
    assert.equal(citizen.status, 200);
    citizenToken = citizen.data.token;
  });

  it('protects /auth/me without token and returns user when authenticated', async () => {
    const unauth = await request('/auth/me');
    assert.equal(unauth.status, 401);

    const auth = await request('/auth/me', {
      headers: { Authorization: `Bearer ${testStudentToken}` }
    });
    assert.equal(auth.status, 200);
    assert.equal(auth.data.user.email, testStudentEmail);
  });

  it('lists seeded departments', async () => {
    const { status, data } = await request('/departments');
    assert.equal(status, 200);
    assert.ok(Array.isArray(data.data) && data.data.length >= 6);
    deptId = data.data[0]._id;
  });

  it('validates complaint description length and pincode', async () => {
    const shortDesc = await request('/complaints', {
      method: 'POST',
      headers: { Authorization: `Bearer ${testStudentToken}` },
      body: JSON.stringify({
        title: 'Short test title',
        description: 'Too short',
        category: 'Roads',
        department: deptId
      })
    });
    assert.equal(shortDesc.status, 400);

    const badPin = await request('/complaints', {
      method: 'POST',
      headers: { Authorization: `Bearer ${testStudentToken}` },
      body: JSON.stringify({
        title: 'Valid complaint title',
        description: 'This description is definitely longer than twenty characters.',
        category: 'Roads',
        department: deptId,
        location: JSON.stringify({ address: '12 Main St', city: 'Delhi', pincode: '123' })
      })
    });
    assert.equal(badPin.status, 400);
  });

  it('creates a complaint and enforces student ownership isolation', async () => {
    const created = await request('/complaints', {
      method: 'POST',
      headers: { Authorization: `Bearer ${testStudentToken}` },
      body: JSON.stringify({
        title: 'Broken street drain cover',
        description: 'The metal drain cover near gate 2 is cracked and hazardous for pedestrians.',
        category: 'Roads',
        department: deptId,
        priority: 'High',
        location: JSON.stringify({ address: 'Gate 2', city: 'New Delhi', pincode: '110001' })
      })
    });
    assert.equal(created.status, 201);
    createdComplaintId = created.data.data._id;
    assert.equal(created.data.data.status, 'Open');

    const badId = await request('/complaints/not-a-valid-id', {
      headers: { Authorization: `Bearer ${testStudentToken}` }
    });
    assert.equal(badId.status, 400);

    const otherUser = await request(`/complaints/${createdComplaintId}`, {
      headers: { Authorization: `Bearer ${citizenToken}` }
    });
    assert.equal(otherUser.status, 403);
  });

  it('enforces RBAC on staff assignment and assigns complaint as admin', async () => {
    const forbidden = await request(`/complaints/${createdComplaintId}/assign`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${testStudentToken}` },
      body: JSON.stringify({ assignedTo: staffId })
    });
    assert.equal(forbidden.status, 403);

    const assigned = await request(`/complaints/${createdComplaintId}/assign`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ assignedTo: staffId })
    });
    assert.equal(assigned.status, 200);
    assert.equal(assigned.data.data.assignedTo._id, staffId);
  });

  it('rejects invalid status jump and allows valid transition by assigned staff', async () => {
    const invalidJump = await request(`/complaints/${createdComplaintId}/status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${staffToken}` },
      body: JSON.stringify({ status: 'Resolved' })
    });
    assert.equal(invalidJump.status, 400);

    const updated = await request(`/complaints/${createdComplaintId}/status`, {
      method: 'PATCH',
      headers: { Authorization: `Bearer ${staffToken}` },
      body: JSON.stringify({ status: 'In Progress', comment: 'Inspection started.' })
    });
    assert.equal(updated.status, 200);
    assert.equal(updated.data.data.status, 'In Progress');
  });

  it('adds an official response without changing complaint status', async () => {
    const res = await request(`/complaints/${createdComplaintId}/response`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${staffToken}` },
      body: JSON.stringify({ comment: 'Replacement grate ordered from warehouse.' })
    });
    assert.equal(res.status, 201);
    assert.equal(res.data.data.status, 'In Progress');
    const lastEntry = res.data.data.timeline[res.data.data.timeline.length - 1];
    assert.equal(lastEntry.comment, 'Replacement grate ordered from warehouse.');
  });

  it('supports paginated admin complaint listing and overview stats', async () => {
    const page1 = await request('/admin/complaints?page=1&limit=2', {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    assert.equal(page1.status, 200);
    assert.equal(page1.data.data.length, 2);
    assert.equal(page1.data.page, 1);
    assert.ok(page1.data.total >= 2);
    assert.ok(page1.data.pages >= 1);

    const stats = await request('/admin/stats', {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    assert.equal(stats.status, 200);
    assert.ok(stats.data.data.overview.totalComplaints >= 1);
  });

  it('allows only admin to delete a complaint', async () => {
    const forbidden = await request(`/complaints/${createdComplaintId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${testStudentToken}` }
    });
    assert.equal(forbidden.status, 403);

    const deleted = await request(`/complaints/${createdComplaintId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    assert.equal(deleted.status, 200);
    createdComplaintId = null;
  });
});
