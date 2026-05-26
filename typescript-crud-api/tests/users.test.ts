// tests/users.test.ts
// Manual API test script — run with: npm test
// Make sure the server is running first: npm run start:dev

const BASE_URL = 'http://localhost:4000';

interface ApiResponse {
  status: number;
  body: unknown;
}

async function request(
  method: string,
  path: string,
  body?: object
): Promise<ApiResponse> {
  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  return { status: res.status, body: data };
}

function log(label: string, response: ApiResponse): void {
  const icon = response.status < 300 ? '✅' : '❌';
  console.log(`\n${icon} ${label}`);
  console.log(`   Status: ${response.status}`);
  console.log(`   Body:`, JSON.stringify(response.body, null, 2));
}

async function runTests(): Promise<void> {
  console.log('🧪 Running API Tests...\n');

  // Test 1: Create a user
  const created = await request('POST', '/users', {
    title: 'Mr',
    firstName: 'Jane',
    lastName: 'Smith',
    email: `jane.${Date.now()}@example.com`,
    password: 'secret123',
    confirmPassword: 'secret123',
    role: 'User',
  });
  log('POST /users — Create User', created);

  // Test 2: Get all users
  const all = await request('GET', '/users');
  log('GET /users — Get All Users', all);

  // Test 3: Get user by ID (use first user's id)
  const users = all.body as Array<{ id: number }>;
  if (users.length > 0) {
    const firstId = users[0].id;

    const single = await request('GET', `/users/${firstId}`);
    log(`GET /users/${firstId} — Get User By ID`, single);

    // Test 4: Update user
    const updated = await request('PUT', `/users/${firstId}`, {
      firstName: 'Janet',
    });
    log(`PUT /users/${firstId} — Update User`, updated);

    // Test 5: Delete user
    const deleted = await request('DELETE', `/users/${firstId}`);
    log(`DELETE /users/${firstId} — Delete User`, deleted);
  }

  // Test 6: Validation error (missing required fields)
  const invalid = await request('POST', '/users', {
    firstName: 'Bob',
    // missing email, password, etc.
  });
  log('POST /users — Validation Error (400 expected)', invalid);

  console.log('\n✅ All tests complete!');
}

runTests().catch(console.error);
