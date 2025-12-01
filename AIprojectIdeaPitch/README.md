# AI Project Idea Pitch

A full-stack web application for sharing and voting on AI project ideas, built with Angular frontend, .NET 8 Web API backend, and SQLite database.

## Features

- ? View all project ideas
- ? Create new project ideas
- ? Edit existing ideas
- ? Delete ideas
- ? Vote for ideas
- ? Categorize ideas
- ? Search and filter functionality
- ? Responsive design with Bootstrap

## Technology Stack

### Backend
- .NET 8 Web API
- Entity Framework Core
- SQLite Database
- Swagger/OpenAPI documentation

### Frontend
- Angular 17+
- Bootstrap 5
- TypeScript
- RxJS

## Getting Started

### Prerequisites
- .NET 8 SDK
- Node.js (v18 or later)
- Angular CLI (`npm install -g @angular/cli`)

### Backend Setup

1. Navigate to the project root:
   ```bash
   cd AIprojectIdeaPitch
   ```

2. Restore NuGet packages:
   ```bash
   dotnet restore
   ```

3. Run the backend API:
   ```bash
   dotnet run
   ```

   The API will be available at `https://localhost:7146` (or check the console output for the exact port).

4. Access Swagger documentation at `https://localhost:7146/swagger`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd AIprojectIdeaPitch/frontend
   ```

2. Install npm packages:
   ```bash
   npm install
   ```

3. Update the API URL in `src/app/services/idea.service.ts` if needed (check your backend port).

4. Start the Angular development server:
   ```bash
   ng serve
   ```

   The frontend will be available at `http://localhost:4200`.

## API Endpoints

- `GET /api/ideas` - Get all ideas
- `GET /api/ideas/{id}` - Get idea by ID
- `POST /api/ideas` - Create new idea
- `PUT /api/ideas/{id}` - Update idea
- `DELETE /api/ideas/{id}` - Delete idea
- `POST /api/ideas/{id}/vote` - Vote for idea

## Database

The application uses SQLite with Entity Framework Core. The database file (`ideas.db`) will be automatically created in the project root when you first run the backend.

## Project Structure

```
AIprojectIdeaPitch/
??? Controllers/           # Web API controllers
??? Data/                 # Entity Framework DbContext
??? Models/               # Data models and DTOs
??? Program.cs            # Application entry point
??? appsettings.json      # Configuration
??? frontend/             # Angular frontend application
?   ??? src/
?   ?   ??? app/
?   ?   ?   ??? components/  # Angular components
?   ?   ?   ??? models/      # TypeScript interfaces
?   ?   ?   ??? services/    # HTTP services
?   ?   ?   ??? ...
?   ?   ??? ...
?   ??? ...
??? README.md
```

## Usage

1. Start both the backend API and frontend application
2. Open your browser to `http://localhost:4200`
3. Create new project ideas using the "Add New Idea" button
4. Browse existing ideas on the main page
5. Click on ideas to view details, edit, or delete them
6. Vote for your favorite ideas using the vote button

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).