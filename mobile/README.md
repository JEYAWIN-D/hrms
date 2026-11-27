# DASA TECH HRMS - Mobile Application Architecture

## Mobile Readiness Strategy

The DASA TECH Universal HRMS backend is engineered to be 100% mobile-ready for future **React Native + Expo** deployment.

### Key Mobile Architectural Foundations:
1. **Shared API Contracts:** The mobile application consumes the exact same RESTful `/api/v1` endpoints as the web SPA.
2. **No Browser-Specific Business Logic:** All payroll computations, attendance validation, and workflow state transitions reside entirely on the backend.
3. **Shared Validation Schemas:** Zod validation schemas in `@hrms/validation` are directly importable into React Native applications.
4. **Mobile Token & Session Management:**
   - Secure device registration endpoint for APNs (Apple) and FCM (Firebase) push notifications.
   - Refresh token rotation compatible with React Native SecureStore / Keychain.
5. **GPS Attendance Verification:**
   - Mobile punch endpoints accept `latitude`, `longitude`, and device telemetry.
   - Backend compares coordinates against branch `geofenceRadius` (in meters) to prevent mock-location fraud.

### Target Mobile Feature Scope:
- Employee Mobile Dashboard
- GPS Geofenced Check-In / Check-Out
- Quick Leave Applications & Status Tracking
- Manager Approval Inbox with push notifications
- Digital Payslip Viewer & PDF Download
- Company Announcements & Urgent Circulars
