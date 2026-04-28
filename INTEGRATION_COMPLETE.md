# Backend-Frontend Integration Complete

## Summary of Changes

### Backend Changes

#### New Entities Created:
1. **Request.java** - For recipient requests with fields:
   - recipientName, familySize, itemNeeded, category, quantity, urgency, location, feedback, status, date

2. **LogisticsTask.java** - For logistics coordination with fields:
   - taskType, relatedType, relatedId, vehicleNumber, coordinatorName, eta, status, date

#### Updated Entities:
1. **Donation.java** - Updated to match frontend expectations:
   - Changed from (driveName, item, donorEmail) to (donorName, itemName, category, quantity, condition, driveId, notes, status, date)

2. **Drive.java** - Updated field names to match frontend:
   - Changed from (driveName, driveType, itemsNeeded) to (name, type, urgency, startDate)

#### New Controllers & Repositories:
1. **RequestController** - Endpoints:
   - POST /api/requests - Create new request
   - GET /api/requests - Get all requests
   - PUT /api/requests/{id} - Update request
   - DELETE /api/requests/{id} - Delete request

2. **LogisticsTaskController** - Endpoints:
   - POST /api/logistics - Create new logistics task
   - GET /api/logistics - Get all logistics tasks
   - PUT /api/logistics/{id} - Update task status
   - DELETE /api/logistics/{id} - Delete task

#### Updated Controllers:
1. **AuthController**:
   - Added role field handling with defaults
   - Added GET /api/auth/{id} endpoint to retrieve user

2. **DonationController**:
   - Updated endpoints to handle full donation object
   - Changed default status to "Pending pickup"
   - Added PUT endpoint for full donation updates

3. **DriveController**:
   - Updated to return all drives (not just active)
   - Changed default status to "Open"
   - Added PUT endpoint for drive updates

### Frontend Changes

#### Updated App.jsx:
1. **API Integration**:
   - Added API_BASE_URL constant (http://localhost:8080/api)
   - Added useEffect hook to load data on authentication
   - Implemented load functions for drives, donations, requests, logistics tasks

2. **AuthView Component**:
   - Integrated with backend /auth/login and /auth/register endpoints
   - Passes user ID and role from backend response

3. **AdminView Component**:
   - Integrated with POST /api/drives endpoint
   - Form data matches backend expectations

4. **DonorView Component**:
   - Integrated with POST /api/donations endpoint
   - Passes driveId as integer when attaching to drives

5. **RecipientView Component**:
   - Integrated with POST /api/requests endpoint
   - Submits all form fields to backend

6. **LogisticsView Component**:
   - Integrated with POST /api/logistics endpoint
   - Integrated with PUT /api/logistics/{id} for status updates
   - Passes relatedId as integer

### Database Configuration
- Uses MySQL database at localhost:3306/reliefconnect
- Credentials: username=root, password=root
- JPA DDL auto is set to 'update'

## How to Run

### Backend:
1. Ensure MySQL is running with database 'reliefconnect' created
2. Navigate to backend/reliefconnect-backend directory
3. Run: `mvn clean install`
4. Run: `mvn spring-boot:run` (or run the JAR)
5. Backend will start at http://localhost:8080

### Frontend:
1. Navigate to frontend directory
2. Run: `npm install` (if not done)
3. Run: `npm run dev`
4. Frontend will typically start at http://localhost:5173

## API Endpoints Summary

### Authentication
- POST /api/auth/register - Register new user
- POST /api/auth/login - Login user
- GET /api/auth/{id} - Get user details

### Drives
- GET /api/drives - Get all drives
- POST /api/drives - Create new drive
- PUT /api/drives/{id} - Update drive
- DELETE /api/drives/{id} - Delete drive

### Donations
- GET /api/donations - Get all donations
- POST /api/donations - Create new donation
- PUT /api/donations/{id} - Update donation
- DELETE /api/donations/{id} - Delete donation

### Requests
- GET /api/requests - Get all requests
- POST /api/requests - Create new request
- PUT /api/requests/{id} - Update request
- DELETE /api/requests/{id} - Delete request

### Logistics
- GET /api/logistics - Get all logistics tasks
- POST /api/logistics - Create new task
- PUT /api/logistics/{id} - Update task
- DELETE /api/logistics/{id} - Delete task

## Frontend Features Enabled
- ✅ Authentication (Login/Register with role selection)
- ✅ Admin Dashboard (Create drives, view stats)
- ✅ Donor Portal (Submit donations, track status)
- ✅ Recipient Portal (Request items, track status)
- ✅ Logistics Coordination (Schedule transport, update status)
- ✅ Role-based tab navigation
- ✅ Real-time data sync with backend
