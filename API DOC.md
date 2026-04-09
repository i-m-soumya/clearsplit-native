# ClearSplit Backend - API Contract (v1.3)

**Base URL**: `http://localhost:5000/api`  
**API Specification**: RESTful / JSON  
**Authentication**: JWT Bearer Tokens

---

## 🚀 Features Overview

| Category | Feature | Endpoint | Description |
|----------|---------|----------|-------------|
| **Auth** | Registration | `POST /auth/register` | New account with email OTP verification. |
| **Auth** | Login | `POST /auth/login` | Email/Password authentication. |
| **Auth** | Google OAuth | `POST /auth/google` | OAuth2 authentication via Google. |
| **Auth** | Password Recovery| `POST /auth/forgot-password` | Token-based recovery flow. |
| **Groups** | Group Management | `POST /groups`, `GET /groups` | Create and list expense groups. |
| **Groups** | Settlement Logic | `GET /groups/:id/balances` | Debt simplification algorithm (minimizes transfers). |
| **Invites** | Invite Codes | `POST /groups/:id/invite-codes` | 30-day human-readable join codes. |
| **Expenses** | Split Expenses | `POST /expenses` | Add expenses with custom user splits. |
| **Payments** | Record Payment | `POST /payments` | Track settlements between group members. |
| **Activities** | Audit Log | `GET /activities/group/:id` | History of group changes (expenses, payments). |
| **Profile** | User Settings | `GET /user/profile` | Manage bio, avatar, and currency preferences. |
| **System** | Integrity | `GET /health` | Real-time API & Database health monitoring. |

---

## 🛡️ Rate Limiting & Security

To ensure API stability, a sliding window rate limiter is applied per IP address.

| Route Pattern | Limit | Window | Purpose |
|---------------|-------|--------|---------|
| `/api/auth/login` | 10 | 15 mins | Prevent brute-force |
| `/api/auth/register` | 5 | 1 hour | Prevent spam accounts |
| `/api/auth/forgot-password` | 3 | 1 hour | Prevent email spam |
| `/api/auth/resend-otp` | 3 | 1 hour | Prevent OTP spam |
| `/api/auth/verify-email` | 10 | 15 mins | Prevent OTP brute-force |
| `/api/auth/reset-password` | 5 | 1 hour | Prevent password spam |
| `/api/auth/google` | 10 | 15 mins | Prevent auth abuse |
| `/api/expenses` | 30 | 1 min | Prevent resource abuse |
| Default | 100 | 1 min | General protection |

### Headers
- `X-RateLimit-Limit`: Maximum requests allowed in the window.
- `X-RateLimit-Remaining`: Requests remaining for the current IP.
- `Retry-After`: Seconds to wait before next request (on 429).

---

## 🔐 Authentication & Security

### Authorization Header
All protected endpoints require a JWT token in the Authorization header:
`Authorization: Bearer <access_token>`

### Auth Levels
- **Public**: No token required (Login, Register, Health, Forgot/Reset Password).
- **Authenticated**: Valid JWT required.
- **Verified**: JWT + Email verification (via OTP) required for financial operations.

### Token Lifecycle
- **Access Token**: Valid for 7 days.
- **Refresh Token**: Valid for 30 days (supports rotation on use).
- **Refresh Flow**: `POST /auth/refresh` to obtain new tokens before expiry.

---

## 📡 API Specification

### 1. Authentication

#### Register
`POST /auth/register`
- **Body**: `{ email, password, full_name }`
- **Notes**: Password must be >= 6 chars. Sends verification OTP to email.

#### Verify Email
`POST /auth/verify-email`
- **Auth**: Required
- **Body**: `{ otp }` (4-digit code)

#### Google Login
`POST /auth/google`
- **Body**: `{ id_token }`
- **Notes**: Verifies token via Google API. Auto-creates account if it doesn't exist.

#### Forgot/Reset Password
- `POST /auth/forgot-password`: `{ email }` - Sends reset link. Limited to 3/hour.
- `POST /auth/reset-password`: `{ token, new_password }` - One-time use reset.

#### Resend OTP
- `POST /auth/resend-otp`
- **Auth**: Required
- **Notes**: Sends a new 4-digit verification code. Limited to 3/hour.

#### Logout
- `POST /auth/logout`
- **Auth**: Required
- **Notes**: Invalidates the current refresh token and logs the user out.

---

### 2. Group Management

#### Create Group
`POST /groups`
- **Body**: `{ name, description? }`
- **Returns**: The created group object with `id` and `creator_id`.

#### List Groups
`GET /groups`
- **Returns**: Array of groups the current user belongs to.

#### Balances & Settlement
`GET /groups/:groupId/balances`
- **Returns**: 
  - `balances`: Net amount for each member.
  - `transactions`: Optimized list of payments needed to settle all debts.

#### Group Admin
- `POST /groups/:groupId/leave`: Self-removal. Creators must transfer ownership or delete group if sole member.
- `DELETE /groups/:groupId/members/:memberId`: Admin only.
- `DELETE /groups/:groupId`: Admin only. Cascade deletes all expenses/payments.

---

### 3. Expenses

#### Add Expense
`POST /expenses`
- **Body**: 
  ```json
  {
    "group_id": "uuid",
    "description": "Lunch",
    "amount": 100,
    "paid_by": "user-uuid",
    "splits": [
       { "user_id": "uuid", "amount": 50 },
       { "user_id": "uuid", "amount": 50 }
    ]
  }
  ```
- **Idempotency**: Prevents duplicate entries if same details sent within 5 minutes.

#### Update/Delete Expense
- `PATCH /expenses/:id`: Allowed for the original payer.
- `DELETE /expenses/:id`: Allowed for the original payer.

---

### 4. Payments (Settlements)

#### Record Payment
`POST /payments`
- **Body**: `{ group_id, to_user_id, amount, currency?, description? }`
- **Effect**: Reduces the debt between from_user (caller) and to_user.

#### List Payments
- `GET /payments/group/:groupId`: History for a specific group.
- `GET /payments/user`: All payments involving the current user.

---

### 5. Invite System

#### Manage Codes
- `POST /groups/:groupId/invite-codes`: Returns `{ code: "TRIP-24-ABCD" }`.
- `GET /groups/:groupId/invite-codes`: List active codes for a group.

#### Join Group
`POST /groups/join-by-code`
- **Body**: `{ code }`
- **Returns**: `{ groupId }` on success.

---

### 6. User Profile & Account

#### Profile Management
- `GET /user/profile`: Returns `{ bio, avatar_url, phone_number, preferred_currency }`.
- `PATCH /user/profile`: Update specific fields.

#### Account Deletion
`DELETE /user/account`
- **Action**: Permanent deletion of all user data, expenses, and group memberships.

---

## 📦 Data Models (JSON)

### Standard Response Format
 ```json
 {
   "success": true,
@@ -165,6 +184,7 @@
 {
   "success": false,
   "status": 400,
+  "retry_after": 30, // Only for 429
   "message": "Validation failed",
   "error": { "details": ["Email is invalid"] }
 }
@@ -172,6 +192,20 @@
 ```
 
 ---
+
+## ⚠️ Common Errors & Solutions
+
+| Error | Code | Cause | Solution |
+|-------|------|-------|----------|
+| Unauthorized | 401 | Missing/Expired JWT | Call `/auth/refresh` or Login |
+| Forbidden | 403 | Permissions issue | Verify ownership or verified status |
+| Not Found | 404 | Resource missing | Check ID or URL |
+| Too Many Requests | 429 | Rate limit exceeded | Wait for `Retry-After` seconds |
+| Conflict | 409 | Duplicate entry | Check idempotency/existence |
+| Internal Server Error | 500 | System fail | Check error logs |
+
+---
+

## 🛠 System Operations

### Health Check
`GET /health`
- **Purpose**: Uptime and Database connectivity check.
- **Fail Check**: Returns `503 Service Unavailable` if the database is unreachable.

---

**Last Updated**: April 08, 2026 | **Version**: 1.3 | **Stability**: Production Ready
