# ClearSplit Backend

A robust Node.js/TypeScript REST API for managing shared expenses, group settlement logic, and activity tracking.

## 🚀 Quick Start

1.  **Clone & Install**
    ```bash
    git clone <your-repo-url>.git
    cd clearsplit-backend
    npm install
    ```

2.  **Environment Setup**
    ```bash
    cp sample.env .env
    ```
    Populate `.env` with your database credentials, JWT secret, and SMTP configuration.

3.  **Database Setup**
    ```bash
    npm run build
    npm run seed    # Warning: Destructive - resets all tables
    ```

4.  **Run Server**
    ```bash
    npm run dev     # Development (ts-node + nodemon)
    npm start       # Production (runs dist/index.js)
    ```

---

## 🏗️ Architecture

The backend follows a **Controller-Service-Model** pattern to ensure separation of concerns and transactional integrity.

- **Controllers**: Handle HTTP input and response formatting.
- **Services**: Contain core business logic and manage database transactions.
- **Models**: Responsible for raw SQL queries and data mapping.

---

## 📡 API Contract (v1.3)

All financial operations require the user to be **Authenticated** (valid JWT) and **Verified** (Email OTP completed).

### Standard Response Format

All API responses follow this consistent structure:

**Success (2xx):**
```json
{
  "success": true,
  "status": 200,
  "message": "Operation successful",
  "data": { ... }
}
```

**Error (4xx/5xx):**
```json
{
  "success": false,
  "status": 400,
  "message": "Error description",
  "error": { "details": ["Specific validation error"] }
}
```

---

### 1. Authentication Endpoints

#### Register
- **Endpoint**: `POST /api/auth/register`
- **Auth**: Public
- **Request Body**:
  ```json
  {
    "email": "user@example.com",
    "password": "strongpassword123",
    "full_name": "John Doe"
  }
  ```
- **Success (201)**:
  ```json
  {
    "success": true,
    "data": {
      "access_token": "JWT_TOKEN",
      "refresh_token": "REFRESH_TOKEN",
      "user": { "id": "uuid", "email": "...", "full_name": "...", "is_verified": false }
    }
  }
  ```

#### Login
- **Endpoint**: `POST /api/auth/login`
- **Auth**: Public
- **Request Body**: `{ "email": "...", "password": "..." }`
- **Success (200)**: Similar to Register (is_verified depends on user status).

#### Google Auth
- **Endpoint**: `POST /api/auth/google`
- **Auth**: Public
- **Request Body**: `{ "id_token": "google_id_token" }`
- **Notes**: Auto-creates account if not found. Returns tokens same as Login.

#### Verify Email
- **Endpoint**: `POST /api/auth/verify-email`
- **Auth**: Bearer Token required
- **Request Body**: `{ "otp": "1234" }`
- **Success (200)**: `{ "message": "Email verified successfully" }`

#### Resend OTP
- **Endpoint**: `POST /api/auth/resend-otp`
- **Auth**: Bearer Token required
- **Success (200)**: `{ "message": "OTP resent successfully" }`

#### Refresh Token
- **Endpoint**: `POST /api/auth/refresh`
- **Auth**: Public
- **Request Body**: `{ "refresh_token": "..." }`
- **Success (200)**: 
  ```json
  {
    "success": true,
    "data": {
      "access_token": "new_access_token",
      "refresh_token": "new_refresh_token",
      "expires_in": 604800
    }
  }
  ```

#### Forgot Password
- **Endpoint**: `POST /api/auth/forgot-password`
- **Auth**: Public
- **Request Body**: `{ "email": "..." }`
- **Success (200)**: `{ "message": "If an account exists, a reset link has been sent." }`

#### Reset Password
- **Endpoint**: `POST /api/auth/reset-password`
- **Auth**: Public
- **Request Body**: `{ "token": "reset_token", "new_password": "..." }`
- **Success (200)**: `{ "message": "Password reset successfully" }`

#### Logout
- **Endpoint**: `POST /api/auth/logout`
- **Auth**: Bearer Token required
- **Success (200)**: `{ "message": "Logged out successfully" }`

---

### 2. Group Management

#### Create Group
- **Endpoint**: `POST /api/groups`
- **Auth**: Verified User
- **Request Body**: `{ "name": "Trip name", "description": "Optional" }`
- **Success (201)**: `{ "data": { "id": "uuid", "name": "...", "description": "..." } }`

#### List My Groups
- **Endpoint**: `GET /api/groups`
- **Auth**: Verified User
- **Success (200)**: `{ "data": [ { "id": "...", "name": "...", "role": "admin/member" } ] }`

#### Group Details
- **Endpoint**: `GET /api/groups/:groupId`
- **Auth**: Verified User
- **Success (200)**: Includes group details + members list.

#### Debt Simplification (Balances)
- **Endpoint**: `GET /api/groups/:groupId/balances`
- **Auth**: Verified User
- **Success (200)**:
  ```json
  {
    "data": {
      "balances": [ { "userId": "...", "fullName": "...", "balance": 50.0 } ],
      "transactions": [ { "from": "u1", "to": "u2", "amount": 50.0 } ]
    }
  }
  ```

#### Leave Group
- **Endpoint**: `POST /api/groups/:groupId/leave`
- **Auth**: Verified User
- **Success (200)**: `{ "message": "Left group successfully" }`

#### Invite Code Generation
- **Endpoint**: `POST /api/groups/:groupId/invite-codes`
- **Auth**: Verified Member
- **Success (201)**: `{ "data": { "code": "ABC-123" } }`

#### Join Group by Code
- **Endpoint**: `POST /api/groups/join-by-code`
- **Auth**: Verified User
- **Request Body**: `{ "code": "ABC-123" }`
- **Success (200)**: `{ "data": { "groupId": "..." } }`

---

### 3. Expenses

#### Add Expense
- **Endpoint**: `POST /api/expenses`
- **Auth**: Verified User
- **Request Body**:
  ```json
  {
    "group_id": "uuid",
    "description": "Sushi",
    "amount": 100.0,
    "paid_by": "user-uuid",
    "splits": [
      { "user_id": "u1", "amount": 50.0 },
      { "user_id": "u2", "amount": 50.0 }
    ]
  }
  ```
- **Success (201)**: `{ "data": { "id": "uuid" } }`

#### List Group Expenses
- **Endpoint**: `GET /api/expenses/group/:groupId?limit=20&offset=0`
- **Auth**: Verified User
- **Success (200)**: List of expenses with split details.

#### Update Expense
- **Endpoint**: `PATCH /api/expenses/:expenseId`
- **Auth**: Original Payer
- **Request Body**: Same as Add Expense (all fields optional).

#### Delete Expense
- **Endpoint**: `DELETE /api/expenses/:expenseId`
- **Auth**: Original Payer

---

### 4. Payments (Settlements)

#### Record Payment
- **Endpoint**: `POST /api/payments`
- **Auth**: Verified User
- **Request Body**:
  ```json
  {
    "group_id": "uuid",
    "to_user_id": "uuid",
    "amount": 50.0,
    "currency": "USD",
    "description": "Optional"
  }
  ```
- **Success (201)**: `{ "data": { "id": "uuid", "amount": 50.0, "currency": "USD" } }`

#### List User Payments
- **Endpoint**: `GET /api/payments/user`
- **Auth**: Verified User
- **Success (200)**: All payments sent or received by the user.

---

### 5. Activity Feed

#### Group Activity
- **Endpoint**: `GET /api/activities/group/:groupId`
- **Auth**: Verified User
- **Success (200)**: Chronological list of group actions (expense added, payment recorded, members joined/left).

---

### 6. User Profile & Account

#### Get Profile
- **Endpoint**: `GET /api/user/profile`
- **Auth**: Verified User
- **Success (200)**: `{ "data": { "profile": { "bio": "...", "avatar_url": "...", "phone_number": "...", "preferred_currency": "..." } } }`

#### Update Profile
- **Endpoint**: `PATCH /api/user/profile`
- **Auth**: Verified User
- **Request Body**: `{ "bio": "...", "avatar_url": "...", "phone_number": "...", "preferred_currency": "..." }`

#### Delete Account (GDPR)
- **Endpoint**: `DELETE /api/user/account`
- **Auth**: Verified User
- **Effect**: Irreversibly deletes all user data, messages, and group memberships.

---

## 🛡️ Security & Rate Limiting

The API implements a sliding window rate limiter per IP address to protect against abuse.

| Endpoint Pattern | Limit | Window |
|------------------|-------|--------|
| `/api/auth/login` | 10 requests | 15 mins |
| `/api/auth/register` | 5 requests | 1 hour |
| `/api/auth/forgot-password` | 3 requests | 1 hour |
| `/api/expenses` | 30 requests | 1 min |
| **Default (Global)** | 100 requests | 1 min |

---

## 🚢 Deployment

The API is ready for deployment on **Railway.app** using the provided `Dockerfile`.

**Note for Railway Free Tier**: Railway blocks outbound SMTP on ports 25, 465, and 587. For production usage, we recommend using an HTTP-based email service (like Resend) or upgrading to a Pro plan for SMTP support.

---

> Built with ❤️ for ClearSplit.
