# Modern Weather App

This project is a modern weather application that provides users with real-time weather information and forecasts. It consists of a frontend built with React and TypeScript, and a backend built with Node.js and Express.

## Project Structure

The project is organized into three main directories:

- **frontend**: Contains the React application.
- **backend**: Contains the Node.js backend server.
- **infra**: Contains Docker configuration files for containerization.
- **scripts**: Contains setup scripts for the project.

## Features

- Search for weather by location.
- View current weather conditions.
- Access detailed weather forecasts.
- Responsive design using Tailwind CSS.
- Caching of weather data using Redis.

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)
- Docker (for running the application in containers)

### Installation

1. Clone the repository:

   ```
   git clone <repository-url>
   cd modern-weather-app
   ```

2. Install dependencies for the frontend:

   ```
   cd frontend
   npm install
   ```

3. Install dependencies for the backend:

   ```
   cd ../backend
   npm install
   ```

### Running the Application

#### Frontend

1. Start the frontend development server:

   ```
   cd frontend
   npm start
   ```

   The frontend will be available at `http://localhost:3000`.

#### Backend

1. Start the backend server:

   ```
   cd backend
   npm run dev
   ```

   The backend will be available at `http://localhost:5000`.

### Docker

To run the application using Docker, navigate to the `infra` directory and use the following command:

```
docker-compose up
```

This will start both the frontend and backend services in containers.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.