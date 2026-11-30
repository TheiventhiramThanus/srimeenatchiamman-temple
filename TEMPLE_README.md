# Temple Website + Admin Dashboard

## Arulmigu Sri Meenatchi Amman Devasthanam - Chavakachcheri

A complete temple website with admin dashboard for managing all content dynamically.

## Features

### Frontend Website
- **Home Page** - Hero section with festival countdown, featured events
- **About Temple** - Temple history and information
- **Festivals Page** - Complete festival schedule with downloadable posters
- **Pooja Timings** - Daily worship schedules
- **Live Streaming** - YouTube and Facebook live integration
- **Gallery** - Image gallery with lightbox view
- **Announcements** - Important temple notices
- **Contact** - Contact form and location map

### Admin Dashboard
- **Dashboard Overview** - Statistics and quick actions
- **Poster Management** - Upload and manage festival posters
- **Event Management** - Add/edit/delete events
- **Live Streaming Control** - Manage YouTube and Facebook live links
- **Gallery Management** - Upload and organize images
- **Announcements** - Create and manage temple notices
- **Text Content Editor** - Edit all website text
- **Pooja Timings Editor** - Update worship schedules
- **User Management** - Manage admin users
- **Settings** - Website configuration
- **SEO Settings** - Meta tags and optimization

## Design Theme
- Primary Color: Deep Red (#8B0000)
- Secondary Color: Golden Yellow (#FFD700)
- Support Colors: Saffron (#FF9933), Cream (#FFF8DC)
- Traditional South Indian temple aesthetic
- Responsive design for all devices

## Admin Access
- URL: `/admin`
- Demo Mode: Enter any credentials to access dashboard

## Technology Stack
- React with TypeScript
- React Router for navigation
- Motion (Framer Motion) for animations
- Tailwind CSS for styling
- Lucide React for icons

## Pages Structure
```
/ - Home Page
/about - Temple Information
/festivals - Festival Calendar
/pooja-timings - Daily Pooja Schedule
/live-streaming - YouTube & Facebook Live
/gallery - Photo Gallery
/announcements - Temple Notices
/contact - Contact Information
/admin - Admin Login
/admin/dashboard - Admin Dashboard
```

## Firebase
The admin dashboard uses Firebase Authentication, Cloud Firestore, and Cloud
Storage. Copy `.env.example` to `.env`, add the web app configuration from the
Firebase Console, enable Email/Password authentication, and deploy
`firestore.rules` and `storage.rules` before using the admin dashboard.

## Tamil Language Support
The website includes full Tamil language support with Noto Sans Tamil font for authentic rendering of Tamil text.
