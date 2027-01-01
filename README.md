# 🏡 Wanderlust — Airbnb-Inspired Stay Listing Platform

**Wanderlust** is a full-stack web application inspired by Airbnb that allows users to discover accommodation listings, create and manage their own properties, and share their experiences through reviews and ratings.

The application focuses on the core functionality of an accommodation listing platform, combining user authentication, listing management, image uploads, database relationships, and server-side validation.

<p align="center">
  <a href="https://wanderlust-2u1e.onrender.com">
    <img src="https://img.shields.io/badge/🚀_Live_Demo-Visit_Wanderlust-2ea44f?style=for-the-badge" alt="Live Demo">
  </a>
</p>

---

## ✨ Features

### 🏠 Explore Listings
- Browse available property listings.
- View individual listings with detailed information.
- See property images, descriptions, prices, locations, and countries.
- Explore reviews and ratings shared by other users.

### 📝 Listing Management
- Create new property listings.
- Edit existing listings.
- Delete listings.
- Upload property images directly through Cloudinary.
- Restrict listing management to the respective listing owners.

### 🔐 Authentication & Authorization
- User registration and login.
- Logout functionality.
- Authentication using Passport.js and Passport Local Strategy.
- Session-based user authentication.
- Protected routes for authenticated users.
- Ownership-based authorization for listing operations.

### ⭐ Reviews & Ratings
- Add reviews to property listings.
- Provide ratings from 1 to 5 stars.
- View reviews and ratings submitted by other users.
- Delete your own reviews.
- Associate reviews with their respective users and listings.

### ⚙️ Backend Functionality
- Server-side input validation using Joi.
- Custom middleware for authentication, authorization, and validation.
- Centralized error handling.
- Asynchronous error handling using a reusable wrapper.
- Flash messages for success and error notifications.
- MongoDB relationships between users, listings, and reviews.

---

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript |
| CSS Framework | Bootstrap 5 |
| Templating Engine | EJS, EJS-Mate |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | Passport.js, Passport Local, Passport-Local-Mongoose |
| Image Storage | Cloudinary |
| File Uploads | Multer, Multer Storage Cloudinary |
| Validation | Joi |
| Session Management | Express Session |
| Other Dependencies | Method Override, Connect Flash, dotenv |
| Deployment | Render |
| Version Control | Git, GitHub |

---

## 🏗️ Application Architecture

Wanderlust follows an MVC-inspired structure that separates application routes, business logic, database models, and user interface templates.

```mermaid
flowchart TD
    A["User / Browser"] --> B["Express Application"]
    B --> C["Routes"]
    C --> D["Middleware"]
    D --> E["Controllers"]
    E --> F["Mongoose Models"]
    F --> G[("MongoDB")]
    E --> H["EJS Views"]
    H --> A
    C --> I["Multer"]
    I --> J["Cloudinary"]
    J --> E
```

### Database Models

The application uses three primary Mongoose models:

| Model | Responsibility |
|---|---|
| User | Stores user account information and authentication data. |
| Listing | Stores property details, images, owner references, and reviews. |
| Review | Stores review comments, ratings, and author references. |

Relationships between these models allow listings to reference their owners and associated reviews, while reviews reference their respective authors.

---

## 📁 Project Structure

```text
MajorProjectAirbnb/
│
├── controllers/
│   ├── listings.js
│   ├── reviews.js
│   └── users.js
│
├── models/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── routes/
│   ├── listing.js
│   ├── review.js
│   └── user.js
│
├── views/
│   ├── includes/
│   ├── layouts/
│   ├── listings/
│   ├── users/
│   └── error.ejs
│
├── public/
│   ├── css/
│   └── js/
│
├── utils/
│   ├── ExpressError.js
│   └── wrapAsync.js
│
├── init/
│   └── data.js
│
├── app.js
├── cloudConfig.js
├── middleware.js
├── schema.js
├── package.json
└── .gitignore
```

---

## 🔍 Key Technical Implementations

Some important backend concepts implemented in this project:

**1. Authentication vs Authorization**

Passport.js handles user authentication, while custom middleware checks whether a user is allowed to perform particular actions.

**2. Ownership-Based Access Control**

Only the owner of a listing can edit or delete it. Similarly, only the author of a review can delete that review.

**3. Server-Side Validation**

Joi schemas validate listing and review data before it is processed by the application.

**4. Image Upload Integration**

Multer handles incoming image uploads, while Cloudinary provides cloud-based image storage.

**5. Database Relationships**

Mongoose references connect users, listings, and reviews. Population is used to retrieve associated information when displaying listing details.

**6. Error Handling**

Custom error classes, asynchronous error wrappers, and centralized Express error-handling middleware help manage application errors.

---

## 📚 What I Learned

Building Wanderlust helped me gain practical experience with:

- Developing a full-stack application using Node.js and Express.js.
- Designing MongoDB schemas and managing relationships using Mongoose.
- Implementing authentication and authorization.
- Understanding RESTful routing and middleware.
- Working with server-side rendering using EJS.
- Validating user input and handling application errors.
- Integrating third-party services such as Cloudinary.
- Deploying a full-stack application using Render.
- Organizing backend code using an MVC-inspired architecture.

---

## 🚀 Live Deployment

The application is deployed on Render and can be accessed here:

**[https://wanderlust-2u1e.onrender.com](https://wanderlust-2u1e.onrender.com)**

---

## 👨‍💻 Author

**Swanand Patil**

GitHub: [@swanandpatil9195](https://github.com/swanandpatil9195)

---

*Wanderlust is an independent full-stack development project inspired by Airbnb. It is intended for learning and portfolio purposes and is not affiliated with Airbnb.*
