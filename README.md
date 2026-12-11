# Angular Workspace

## MiniProject Calculator

MiniProject is a full-stack calculator. The Angular frontend sends arithmetic
requests to the Spring Boot backend; the frontend dev server proxies `/api`
requests to `http://localhost:8080`.

The Java package is `com.example.miniproject`.

Start the backend from `backend/`:

The backend requires Java 25 (LTS) and Maven 3.9 or newer.

```bash
mvn spring-boot:run
```

In another terminal, start the Angular frontend from the workspace root:

```bash
npm run start:miniproject
```

Open `http://localhost:4200/` to use the calculator. It supports addition,
subtraction, multiplication, and division through the `/api/calculate` endpoint.
The keypad also supports keyboard input; press Enter to calculate and Escape to
clear.

Build the frontend with `npm run build:miniproject`.

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.3.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
