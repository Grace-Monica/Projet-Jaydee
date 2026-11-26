import { beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import { createApp } from '../src/app.js';
import { Column } from '../src/models/Column.js';
import { createTestUser, createTestColumn, getAuthToken } from './helpers.js';

const app = createApp();
let token: string;
beforeEach(async () => { token = getAuthToken(await createTestUser()); });

describe('Columns integration: real isolated MongoDB', () => {
  it('GET returns 401 without authentication', async () => {
    const res = await request(app).get('/api/columns').expect(401);
    expect(res.body).toHaveProperty('error');
  });
  it('POST returns 401 without inserting', async () => {
    await request(app).post('/api/columns').send({ name: 'Blocked' }).expect(401);
    expect(await Column.countDocuments()).toBe(0);
  });
  it('GET returns an empty JSON array', async () => {
    const res = await request(app).get('/api/columns').auth(token, { type: 'bearer' }).expect(200);
    expect(res.headers['content-type']).toMatch(/json/);
    expect(res.body).toEqual({ message: 'Columns retrieved successfully', data: [] });
  });
  it('GET returns columns sorted by position', async () => {
    await createTestColumn('Done', 2);
    await createTestColumn('Todo', 0);
    const res = await request(app).get('/api/columns').auth(token, { type: 'bearer' }).expect(200);
    expect(res.body.data.map((c: { name: string }) => c.name)).toEqual(['Todo', 'Done']);
    expect(res.body.data[0]).toMatchObject({ _id: expect.any(String), position: 0, createdAt: expect.any(String) });
  });
  it('POST returns 201 and persists a column', async () => {
    const res = await request(app).post('/api/columns').auth(token, { type: 'bearer' }).send({ name: 'In progress' }).expect(201);
    expect(res.body).toMatchObject({ message: 'Column created successfully', data: { _id: expect.any(String), name: 'In progress', position: 0 } });
    const stored = await Column.findById(res.body.data._id);
    expect(stored?.name).toBe('In progress');
    expect(await Column.countDocuments()).toBe(1);
  });
  it('POST appends after the maximum position', async () => {
    await createTestColumn('Todo', 4);
    const res = await request(app).post('/api/columns').auth(token, { type: 'bearer' }).send({ name: 'Done' }).expect(201);
    expect(res.body.data.position).toBe(5);
    expect(await Column.countDocuments()).toBe(2);
  });
  it('POST rejects invalid input without insertion', async () => {
    await request(app).post('/api/columns').auth(token, { type: 'bearer' }).send({ name: '   ' }).expect(400);
    expect(await Column.countDocuments()).toBe(0);
  });
  it('POST rejects duplicate names', async () => {
    await createTestColumn('Todo');
    await request(app).post('/api/columns').auth(token, { type: 'bearer' }).send({ name: 'Todo' }).expect(400);
    expect(await Column.countDocuments()).toBe(1);
  });
  it('Helmet adds protection headers', async () => {
    const res = await request(app).get('/health').expect(200);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-powered-by']).toBeUndefined();
  });
});
