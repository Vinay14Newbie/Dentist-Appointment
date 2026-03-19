# Dentist Appointment Booking Platform

A full-stack MERN application for managing dentist appointments with separate user and admin interfaces. Users can browse dentists and book appointments, while admins can manage appointments and add new dentists.

---

## Features

### **User Features**

- User registration and login with JWT authentication
- Browse list of available dentists with detailed information
- View dentist qualifications, experience, and clinic details
- Book appointments with validation
- Real-time form validation with error messages
- Toast notifications for user feedback
- Responsive design for mobile and desktop

### **Admin Features**

- View all booked appointments in table format
- Add new dentists with comprehensive details
- Admin-only access with role-based authentication
- Form validation for dentist information
- Tab-based dashboard interface

### **Security**

- JWT authentication with 7-day token expiry
- Password hashing with bcryptjs
- Protected routes with role-based access control
- Input validation on both frontend and backend
- Bearer token authentication for API endpoints

---

## Tech Stack

### **Frontend**

- React.js 18+ (Functional components with Hooks)
- React Router DOM v7+ (Client-side routing)
- Axios (HTTP client)
- Tailwind CSS (Styling)
- Vite (Build tool)

### **Backend**

- Node.js (JavaScript runtime)
- Express.js 5+ (Web framework)
- MongoDB (NoSQL database)
- Mongoose (ODM)
- JWT (JSON Web Tokens)
- Bcryptjs (Password hashing)

---

## Project Structure

```
Dentist-Appointment/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB connection
│   │   ├── controllers/
│   │   │   ├── userController.js     # Auth logic
│   │   │   ├── dentistController.js  # Dentist management
│   │   │   └── appointmentController.js # Appointment logic
│   │   ├── middlewares/
│   │   │   └── authMiddleware.js     # JWT & role validation
│   │   ├── routes/
│   │   │   ├── userRoutes.js         # Auth endpoints
│   │   │   ├── dentistRoutes.js      # Dentist endpoints
│   │   │   └── appointmentRoutes.js  # Appointment endpoints
│   │   ├── schema/
│   │   │   ├── User.js               # User model
│   │   │   ├── Dentist.js            # Dentist model
│   │   │   └── Appointment.js        # Appointment model
│   │   ├── services/
│   │   │   ├── dentistService.js
│   │   │   └── appointmentService.js
│   │   └── index.js                  # Server entry point
│   ├── .env                          # Environment variables
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js              # API configuration
│   │   ├── components/
│   │   │   ├── Toast.jsx             # Notification component
│   │   │   ├── Navbar.jsx            # Navigation bar
│   │   │   ├── DentistCard.jsx       # Dentist card display
│   │   │   ├── Modal.jsx             # Modal wrapper
│   │   │   ├── Loader.jsx            # Loading spinner
│   │   │   └── ProtectedRoute.jsx    # Route protection
│   │   ├── context/
│   │   │   └── AuthContext.jsx       # Auth state management
│   │   ├── pages/
│   │   │   ├── auth/
│   │   │   │   ├── Login.jsx
│   │   │   │   └── Register.jsx
│   │   │   ├── user/
│   │   │   │   ├── Home.jsx          # Dentist listing
│   │   │   │   └── BookAppointment.jsx
│   │   │   └── admin/
│   │   │       ├── Dashboard.jsx     # Admin dashboard
│   │   │       └── AddDentist.jsx    # Add dentist form
│   │   ├── App.jsx                   # Main app component
│   │   ├── main.jsx                  # React entry point
│   │   └── index.css                 # Global styles
│   ├── public/
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md                         # This file
```

---

## Getting Started

### **Prerequisites**

- Node.js v16+ and npm
- MongoDB account (local or MongoDB Atlas)
- Git

### **Backend Setup**

1. **Navigate to the backend directory:**

   ```bash
   cd backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Create a `.env` file with:**

   ```env
   DB_URL=mongodb+srv://username:password@cluster.mongodb.net/dentist-db
   PORT=5000
   JWT_SECRET=your_jwt_secret_key_here
   ```

4. **Start the server:**
   ```bash
   npm start
   ```
   Server will run on `http://localhost:5000`

### **Frontend Setup**

1. **Navigate to the frontend directory:**

   ```bash
   cd frontend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   App will run on `http://localhost:5173`

---

## 🔌 API Endpoints

### **Authentication Routes** (`/api/auth`)

| Method | Endpoint    | Description       | Auth |
| ------ | ----------- | ----------------- | ---- |
| POST   | `/register` | Register new user | No   |
| POST   | `/login`    | Login user        | No   |

**Register Request:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Login Request:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

### **Dentist Routes** (`/api/dentists`)

| Method | Endpoint | Description      | Auth | Role  |
| ------ | -------- | ---------------- | ---- | ----- |
| GET    | `/`      | Get all dentists | No   | -     |
| POST   | `/`      | Add new dentist  | Yes  | Admin |

**Add Dentist Request:**

```json
{
  "name": "Dr. Smith",
  "photo": "https://example.com/photo.jpg",
  "qualification": "BDS, MDS",
  "experience": 8,
  "clinicName": "Smile Dental",
  "address": "123 Main St, Suite 100",
  "location": "New York, NY"
}
```

### **Appointment Routes** (`/api/appointments`)

| Method | Endpoint | Description          | Auth | Role  |
| ------ | -------- | -------------------- | ---- | ----- |
| POST   | `/`      | Create appointment   | Yes  | User  |
| GET    | `/`      | Get all appointments | Yes  | Admin |

**Create Appointment Request:**

```json
{
  "patientName": "Jane Doe",
  "age": 28,
  "gender": "Female",
  "appointmentDate": "2025-03-25T10:00:00Z",
  "dentist": "dentist_id"
}
```

---

## Authentication Flow

1. **Register**: User creates account → Password hashed → User stored in DB
2. **Login**: User provides credentials → Verified against DB → JWT token generated
3. **Protected Routes**: Token sent in Authorization header → Verified by middleware → Access granted/denied
4. **Role-Based Access**: Admin routes check user.role === 'admin'

**Token Format:**

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Validation Rules

### **User Registration**

- Name: Minimum 3 characters
- Email: Valid email format
- Password: Minimum 6 characters, must be confirmed

### **User Login**

- Email: Required and valid format
- Password: Required

### **Book Appointment**

- Patient Name: Minimum 3 characters
- Age: Between 1 and 120
- Gender: Select from Male, Female, Other
- Appointment Date: Cannot be in the past

### **Add Dentist (Admin)**

- Name: Minimum 3 characters
- Qualification: Minimum 3 characters
- Experience: Non-negative number
- Clinic Name: Minimum 3 characters
- Address: Minimum 5 characters
- Location: Minimum 2 characters
- Photo: Valid image URL (jpg, png, gif, webp)

---

## UI Features

### **Components**

- **Toast Notifications**: Success, error, warning messages with auto-dismiss
- **Loading Spinner**: Shows during data fetching
- **Modal**: For appointment booking
- **Protected Routes**: Redirects unauthenticated users to login
- **Responsive Design**: Mobile-first Tailwind CSS styling

### **User Interface Flow**

1. Unauthenticated → Login/Register pages
2. After Login → Home page with dentist list
3. Click "Book Appointment" → Modal form opens
4. Submit appointment → Success toast → Modal closes
5. Admin Login → Dashboard with tabs for appointments and adding dentists

---

## Testing the Application

### **Test User Account**

```
Email: user@example.com
Password: password123
```

### **Test Admin Account**

```
Email: admin@example.com
Password: password123
Role: admin
```

### **Test Flow**

1. Register a new account
2. Login with credentials
3. View available dentists on home page
4. Click "Book Appointment" on any dentist
5. Fill appointment form and submit
6. Login with admin account
7. Go to Dashboard → "View Appointments" to see bookings
8. Go to "Add New Dentist" to add a new dentist

---

## Responsive Design

The application is fully responsive and works on:

- Mobile devices (320px+)
- Tablets (768px+)
- Desktop (1024px+)

Built with Tailwind CSS responsive utilities:

```
- md: screen (768px and up)
- grid, flex for responsive layouts
- Responsive typography
```

---

## Error Handling

### **Frontend**

- Form validation with inline error messages
- Toast notifications for API errors
- Error boundaries for React errors
- Fallback UI for failed data fetches

### **Backend**

- Try-catch blocks for error handling
- Proper HTTP status codes (400, 401, 403, 500)
- Detailed error messages
- Console logging for debugging

---

## Security Best Practices

1. **Passwords**: Hashed with bcryptjs before storage
2. **JWT Tokens**: 7-day expiry, secure signature
3. **Protected Routes**: Frontend route guards + backend middleware
4. **Input Validation**: Both client-side and server-side
5. **CORS**: Enabled for frontend communication
6. **Authorization**: Role-based access control

---

## Environment Variables

### **Backend `.env`**

```
DB_URL=mongodb+srv://user:password@cluster.mongodb.net/database
PORT=5000
JWT_SECRET=your_secret_key_minimum_32_characters_recommended
```

### **Frontend** (configured in `vite.config.js`)

```
API_BASE_URL=http://localhost:5000/api
```

---

## Performance & Best Practices

- Lazy loading with Vite
- Reusable React components
- Context API for state management
- Error handling and logging
- Optimized API calls
- Proper separation of concerns
- DRY principles

---

## API Response Format

### **Success Response**

```json
{
  "status": 200,
  "data": {}
}
```

### **Error Response**

```json
{
  "message": "Error description here"
}
```

---

## 🚧 Future Enhancements

- [ ] Appointment cancellation and rescheduling
- [ ] Appointment edit functionality
- [ ] Search and filter appointments
- [ ] Pagination for data lists
- [ ] Email notifications on booking
- [ ] Dentist ratings and reviews
- [ ] Appointment reminders (SMS/Email)
- [ ] Export appointments to CSV/PDF
- [ ] Multi-language support
- [ ] Dark mode theme

---

## Troubleshooting

### **"undefined is not valid JSON" Error**

- Clear browser cache and local storage
- Restart both frontend and backend servers

### **MongoDB Connection Error**

- Verify DB_URL in `.env` file
- Check MongoDB Atlas credentials
- Ensure IP address is whitelisted in MongoDB Atlas

### **CORS Error**

- Ensure backend is running on port 5000
- Check that frontend is making requests to correct API URL

### **Login/Register Not Working**

- Verify JWT_SECRET in `.env`
- Check backend console for validation errors
- Ensure MongoDB is connected
