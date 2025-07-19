# TuneFlow - Spotify-Inspired Music Player

A modern, full-stack music player application built with React frontend and Express backend, featuring user authentication and a beautiful dark theme UI.

## Features

- 🔐 **User Authentication** - Register and login with JWT tokens
- 🎵 **Music Library** - Browse and play sample songs
- 🎨 **Modern UI** - Dark theme with Spotify-inspired design
- 📱 **Responsive Design** - Works on desktop and mobile
- 🎛️ **Player Controls** - Play/pause, progress bar, volume control
- 🔍 **Search Ready** - UI prepared for search functionality

## Tech Stack

### Frontend
- React 19
- React Router DOM
- Axios for API calls
- Lucide React for icons
- CSS3 with modern styling

### Backend
- Node.js with Express
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS enabled

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

## Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### 2. Database Setup

Make sure MongoDB is running on your system. If you're using a local MongoDB instance, it should be running on `mongodb://localhost:27017`.

For cloud MongoDB (MongoDB Atlas), update the connection string in `server/index.js`.

### 3. Environment Variables

Create a `.env` file in the `server` directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tune-flow
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

### 4. Running the Application

#### Start the Backend Server
```bash
cd server
npm start
```

The server will run on `http://localhost:5000`

#### Start the Frontend Development Server
```bash
cd client
npm start
```

The React app will run on `http://localhost:3000`

## Usage

1. **Register/Login**: Create a new account or login with existing credentials
2. **Browse Music**: View the sample music library with album covers
3. **Play Music**: Click on any song to start playing
4. **Player Controls**: Use the bottom player bar for play/pause, progress, and volume
5. **Navigation**: Use the sidebar for different sections (Home, Search, Library)

## Project Structure

```
Tune-flow-Express/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── MusicPlayer.js
│   │   │   ├── Sidebar.js
│   │   │   ├── PlayerBar.js
│   │   │   └── *.css      # Component styles
│   │   ├── App.js         # Main app component
│   │   └── index.js       # Entry point
│   └── package.json
├── server/                 # Express backend
│   ├── index.js           # Main server file
│   ├── package.json
│   └── .env              # Environment variables
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/profile` - Get user profile (protected)

### Music
- `GET /api/songs` - Get all songs (protected)

## Sample Data

The application comes with 5 sample songs:
- Bohemian Rhapsody - Queen
- Hotel California - Eagles
- Imagine - John Lennon
- Stairway to Heaven - Led Zeppelin
- Like a Rolling Stone - Bob Dylan

## Customization

### Adding More Songs
Edit the `sampleSongs` array in `server/index.js` to add more songs.

### Styling
Modify the CSS files in `client/src/components/` to customize the appearance.

### Features
- Add search functionality
- Implement playlists
- Add user favorites
- Integrate with real music APIs

## Development

### Backend Development
```bash
cd server
npm run dev  # If nodemon is installed
```

### Frontend Development
```bash
cd client
npm start
```

## Production Build

### Frontend Build
```bash
cd client
npm run build
```

### Backend Production
```bash
cd server
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues or have questions, please open an issue in the repository. 