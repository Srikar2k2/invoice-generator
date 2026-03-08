# invoice-generator
Full Stack Invoice Generator — React + Spring Boot + MySQL

## Tech Stack

**Frontend**
- React.js + Redux Toolkit
- Material UI (MUI)
- Axios / Fetch API

**Backend**
- Spring Boot 3.x
- Spring Data JPA
- MySQL Database
- RESTful API

## Features

- Create professional invoices with sender & client details
- Add multiple line items with auto-calculated totals
- Apply tax rate and discount
- Save invoices to MySQL database
- Export / Print invoice as PDF
- Responsive UI

## Getting Started

### Backend
```bash
cd app
mvn clean install
mvn spring-boot:run
```

### Frontend
```bash
cd frontend
npm install
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/invoices | Get all invoices |
| GET | /api/invoices/{id} | Get invoice by ID |
| POST | /api/invoices | Create invoice |
| PUT | /api/invoices/{id} | Update invoice |
| DELETE | /api/invoices/{id} | Delete invoice |
