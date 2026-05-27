# Blogging Platform with Comments

A full-stack blogging application where users can register, create blog posts, and comment on posts.

## Features

- ✅ User registration and authentication (JWT)
- ✅ Create, edit, and delete blog posts
- ✅ Comment section with edit/delete functionality
- ✅ Secure authentication middleware
- ✅ RESTful API backend
- ✅ Responsive React frontend
- ✅ MongoDB database integration

## Project Structure

```
blogging-platform/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Post.js
│   │   └── Comment.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── posts.js
│   │   └── comments.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   ├── BlogList.js
    │   │   ├── CreatePost.js
    │   │   ├── PostDetail.js
    │   │   └── EditPost.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (Local or MongoDB Atlas)
- npm or yarn

## Setup Instructions

### Step 1: Install MongoDB

**Option A: Local MongoDB Installation**
- Download from https://www.mongodb.com/try/download/community
- Install and start MongoDB service

**Option B: MongoDB Atlas (Cloud)**
- Go to https://www.mongodb.com/cloud/atlas
- Create a free account
- Create a cluster and get your connection string

### Step 2: Backend Setup

1. Open terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create/Update `.env` file with your MongoDB URI:
   ```
   MONGODB_URI=mongodb://localhost:27017/blogging_platform
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   PORT=5000
   NODE_ENV=development
   ```

   **If using MongoDB Atlas, replace MONGODB_URI with:**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/blogging_platform
   ```

4. Start the backend server:
   ```bash
   npm start
   ```
   
   Or for development with auto-reload:
   ```bash
   npm run dev
   ```

   You should see: `Server running on port 5000` and `MongoDB connected`

### Step 3: Frontend Setup

1. Open a new terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

   The React app will automatically open in your browser at `http://localhost:3000`

## How to Use

### 1. Create Account
- Click "Register" button
- Fill in username, email, and password
- Click "Register"

### 2. Login
- Click "Login" button
- Enter email and password
- Click "Login"

### 3. Create a Blog Post
- After logging in, click "Create Post"
- Enter post title and content
- Click "Create Post"

### 4. View All Posts
- Click "Home" to see all blog posts
- Posts are displayed in cards with preview text

### 5. View Post Details
- Click on any post card to see full content
- View all comments on the post
- Add comments (when logged in)
- Edit or delete your own posts/comments

### 6. Comment on Posts
- On the post detail page, scroll to "Comments" section
- Enter your comment
- Click "Post Comment"

### 7. Edit/Delete Content
- Your own posts and comments have Edit and Delete buttons
- Click Edit to modify content
- Click Delete to remove content

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Posts
- `GET /api/posts` - Get all posts
- `GET /api/posts/:id` - Get single post
- `POST /api/posts` - Create post (authenticated)
- `PUT /api/posts/:id` - Update post (authenticated, author only)
- `DELETE /api/posts/:id` - Delete post (authenticated, author only)

### Comments
- `GET /api/comments/post/:postId` - Get comments for a post
- `POST /api/comments` - Create comment (authenticated)
- `PUT /api/comments/:id` - Update comment (authenticated, author only)
- `DELETE /api/comments/:id` - Delete comment (authenticated, author only)

## Example API Usage

### Register User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Post (with JWT token)
```bash
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "My First Post",
    "content": "This is my first blog post"
  }'
```

### Add Comment
```bash
curl -X POST http://localhost:5000/api/comments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "content": "Great post!",
    "postId": "POST_ID"
  }'
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or your Atlas connection string is correct
- Check the MONGODB_URI in .env file
- Verify network access if using MongoDB Atlas

### Port Already in Use
- Backend port 5000 in use: Change PORT in .env to another number
- Frontend port 3000 in use: Run `npm start -- --port 3001` in frontend folder

### CORS Errors
- Ensure backend is running on port 5000
- Check if frontend proxy is set to `http://localhost:5000` in package.json

### Node Modules Issues
- Delete `node_modules` folder and `package-lock.json`
- Run `npm install` again

## Environment Variables

### Backend (.env)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens (change in production)
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment mode (development/production)

## Technologies Used

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcryptjs (password hashing)

### Frontend
- React
- React Router
- Axios
- CSS3

## Security Notes

1. **Change JWT_SECRET** in production to a strong, random string
2. **Use HTTPS** in production
3. **Validate all inputs** on server side
4. **Store tokens securely** in localStorage (use httpOnly cookies for production)
5. **Add rate limiting** for API endpoints in production

## Future Enhancements

- [ ] User profile pages
- [ ] Post categories/tags
- [ ] Search functionality
- [ ] User follow system
- [ ] Pagination
- [ ] Post likes/ratings
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Comment nested replies
- [ ] Image upload for posts

## License

MIT

## Support

For issues or questions, please check the code comments or review the error messages in the browser console and terminal.
