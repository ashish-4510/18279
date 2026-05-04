const request = require('supertest');
const app = require('./app');

describe('GET /evaluation-service/depots', () => {
  const token = process.env.API_TOKEN || 'testtoken';

  it('returns 200 and depot data when authorized', async () => {
    const res = await request(app)
      .get('/evaluation-service/depots')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({
      depots: [
        { ID: 1, MechanicHours: 60 },
        { ID: 2, MechanicHours: 135 },
        { ID: 3, MechanicHours: 188 },
        { ID: 4, MechanicHours: 97 },
        { ID: 5, MechanicHours: 164 }
      ]
    });
  });

  it('returns 401 without Authorization header', async () => {
    const res = await request(app).get('/evaluation-service/depots');

    expect(res.statusCode).toBe(401);
    expect(res.body).toEqual({ error: 'Unauthorized' });
  });

  it('returns 401 with invalid token', async () => {
    const res = await request(app)
      .get('/evaluation-service/depots')
      .set('Authorization', 'Bearer wrongtoken');

    expect(res.statusCode).toBe(401);
    expect(res.body).toEqual({ error: 'Unauthorized' });
  });
});

describe('GET /evaluation-service/vehicles', () => {
  const token = process.env.API_TOKEN || 'testtoken';

  it('returns 200 and vehicles data when authorized', async () => {
    const res = await request(app)
      .get('/evaluation-service/vehicles')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('vehicles');
    expect(Array.isArray(res.body.vehicles)).toBe(true);
    expect(res.body.vehicles.length).toBeGreaterThan(0);
    expect(res.body.vehicles[0]).toEqual({
      TaskID: '264e638f-1c7a-4d67-9f9c-53f3d1766d37',
      Duration: 1,
      Impact: 5
    });
  });

  it('returns 401 without Authorization header', async () => {
    const res = await request(app).get('/evaluation-service/vehicles');

    expect(res.statusCode).toBe(401);
    expect(res.body).toEqual({ error: 'Unauthorized' });
  });
});

describe('GET /evaluation-service/notifications', () => {
  const token = process.env.API_TOKEN || 'testtoken';

  it('returns 200 and notifications data when authorized', async () => {
    const res = await request(app)
      .get('/evaluation-service/notifications')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({
      notifications: [
        {
          ID: 'd146095a-0d86-4a34-9e69-3900a14576bc',
          Type: 'Result',
          Message: 'mid-sem',
          Timestamp: '2026-04-22 17:51:30'
        },
        {
          ID: 'b283218f-ea5a-4b7c-93a9-1f2f240d64be',
          Type: 'Placement',
          Message: 'CSX corporation hiring',
          Timestamp: '2026-04-22 17:51:18'
        },
        {
          ID: '81589ada-0ad3-4f77-9554-f52fb558e09d',
          Type: 'Event',
          Message: 'farewell',
          Timestamp: '2026-04-22 17:51:06'
        }
      ]
    });
  });

  it('returns 401 without Authorization header', async () => {
    const res = await request(app).get('/evaluation-service/notifications');

    expect(res.statusCode).toBe(401);
    expect(res.body).toEqual({ error: 'Unauthorized' });
  });
});

