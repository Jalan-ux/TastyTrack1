const request = require('supertest');
require('dotenv').config();
const path = require('path');

const BASE_URL = `http://localhost:${process.env.PORT || 3000}`;

describe('TastyTrack API Tests', () => {
  it('should create a new user (signup)', async () => {
    const uniqueUsername = `testuser_${Date.now()}`;
    const uniqueEmail = `test_${Date.now()}@example.com`;
    const uniquePhone = `98${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`;

    const res = await request(BASE_URL)
      .post('/auth/signup')
      .send({
        name: uniqueUsername,
        email: uniqueEmail,
        password: 'securepassword123',
        phone: uniquePhone
      });

    console.log('Signup response:', res.body);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Signup successful!');
    expect(res.body.user).toHaveProperty('id');
    expect(res.body.user.name).toEqual(uniqueUsername);
    expect(res.body.user.email).toEqual(uniqueEmail);
  });

  it('should return error for missing fields during signup', async () => {
    const res = await request(BASE_URL)
      .post('/auth/signup')
      .send({
        name: 'test_incomplete',
        email: 'incomplete@example.com'
        // missing password and phone
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('Name, email, phone, and password are required.');
  });

  it('should return error if user already exists', async () => {
    const existingEmail = `existing_${Date.now()}@example.com`;
    const existingPhone = `98${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`;

    // Create first user
    await request(BASE_URL)
      .post('/auth/signup')
      .send({
        name: 'Test User 1',
        email: existingEmail,
        password: 'password123',
        phone: existingPhone
      });

    // Try to create second user with same email
    const res = await request(BASE_URL)
      .post('/auth/signup')
      .send({
        name: 'Test User 2',
        email: existingEmail,
        password: 'newpassword',
        phone: `97${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('User already exists with this email or phone.');
  });

  it('should login a user successfully', async () => {
    // First create a user
    const uniqueEmail = `login_test_${Date.now()}@example.com`;
    const uniquePhone = `98${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`;
    
    await request(BASE_URL)
      .post('/auth/signup')
      .send({
        name: 'Login Test User',
        email: uniqueEmail,
        password: 'securepassword123',
        phone: uniquePhone
      });

    // Now try to login
    const userData = {
      identifier: uniqueEmail,
      password: 'securepassword123'
    };

    const res = await request(BASE_URL)
      .post('/auth/login')
      .send(userData);

    console.log('Login response:', res.body);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Login successful!');
    expect(res.body.user).toHaveProperty('id');
    expect(res.body.user).toHaveProperty('email');
  });

  it('should return error for invalid login credentials', async () => {
    const userData = {
      identifier: "nonexistent@example.com",
      password: 'wrongpassword'
    };

    const res = await request(BASE_URL)
      .post('/auth/login')
      .send(userData);

    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBe('User not found.');
  });
});

describe('Menu API Tests', () => {
  it('should get all menu items', async () => {
    const res = await request(BASE_URL)
      .get('/menu');

    console.log('Menu response:', res.body);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('mainCourses');
    expect(res.body).toHaveProperty('drinks');
    expect(res.body).toHaveProperty('snacks');
    expect(res.body).toHaveProperty('alcohol');
    expect(Array.isArray(res.body.mainCourses)).toBe(true);
  });

  it('should get a specific menu item by ID', async () => {
    const res = await request(BASE_URL)
      .get('/menu/1');

    console.log('Menu item response:', res.body);
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('id');
    expect(res.body).toHaveProperty('name');
  });
});

describe('Booking API Tests', () => {
  it('should get booking options', async () => {
    const res = await request(BASE_URL)
      .get('/booking/options');

    console.log('Booking options response:', res.body);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('should create a new booking', async () => {
    const uniqueDate = new Date();
    uniqueDate.setDate(uniqueDate.getDate() + 7); // Book for next week
    const formattedDate = uniqueDate.toISOString().split('T')[0];
    
    const bookingData = {
      name: `Test User ${Date.now()}`,
      email: `booking_${Date.now()}@example.com`,
      phone: `98${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`,
      type: 'Table',
      people: 4,
      booked_date: formattedDate,
      booked_time: '19:00'
    };

    const res = await request(BASE_URL)
      .post('/booking')
      .send(bookingData);

    console.log('Booking response:', res.body);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Booking successful!');
  });
});

describe('Order API Tests', () => {
  it('should place a new order', async () => {
    const orderData = {
      name: `Test User ${Date.now()}`,
      email: `order_${Date.now()}@example.com`,
      phone: `98${Math.floor(Math.random() * 10000000).toString().padStart(7, '0')}`,
      address: '123 Test Street',
      items: [
        {
          menuId: 1,
          qty: 2,
          price: 15.99
        }
      ],
      paymentMethod: 'card'
    };

    const res = await request(BASE_URL)
      .post('/order')
      .send(orderData);

    console.log('Order response:', res.body);
    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Order placed successfully!');
  });

  it('should get order history', async () => {
    const res = await request(BASE_URL)
      .get('/order/history')
      .query({
        email: 'test@example.com'
      });

    console.log('Order history response:', res.body);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });
});
