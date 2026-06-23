# Merchant Management REST API

A backend REST API built using Node.js, Express.js, MongoDB, and JWT Authentication for managing merchants.

## Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

## Features

* Admin Login
* Create Merchant
* Get All Merchants
* Get Merchant By ID
* Update Merchant
* Delete Merchant
* Protected Routes using JWT

## Project Structure

```
Merchant-Management/
│
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── utils/
│
├── .env.example
├── .gitignore
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/rinucharu/Merchant_Management.git
```

Navigate to the project:

```bash
cd Merchant-Management
```

Install dependencies:

```bash
npm install
```

## Environment Variables

Create a `.env` file in the root directory and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Running the Application

Development Mode:

```bash
npm run dev
```

Production Mode:

```bash
npm start
```

## API Endpoints

### Authentication

#### Admin Login

```http
POST /api/auth/login
```

Sample Request Body:

```json
{
  "email": "admin123@gmail.com",
  "password": "admin12345"
}
```

### Merchant APIs

#### Create Merchant

```http
POST /api/merchants
```

Headers:

```text
Authorization: Bearer <token>
Content-Type: application/json
```

Sample Request Body:

```json
{
  "shopName": "ABC Store",
  "phoneNumber": "9876543210",
  "ownerName": "John Doe",
  "category": "Grocery"
}
```

#### Get All Merchants

```http
GET /api/merchants
```

#### Get Merchant By ID

```http
GET /api/merchants/:id
```

#### Update Merchant

```http
PATCH /api/merchants/edit/:id
```

Sample Request Body:

```json
{
  "shopName": "Updated Store"
}
```

#### Delete Merchant

```http
DELETE /api/merchants/:id
```

## Postman Collection

Import the provided Postman Collection:

```
Merchant_Management_API.postman_collection.json
```

The collection contains all API endpoints with sample request bodies and headers.

## Author

CHARU S
