# Asma ul Husna API - Postman Collection

This folder contains the Postman collection and local
environment for testing the Asma ul Husna REST API.

## Files

- Asma-ul-Husna-API.postman_collection.json
- Asma-ul-Husna-Local.postman_environment.json

## Import Instructions

1. Open Postman.
2. Click Import.
3. Import the collection JSON file.
4. Import the environment JSON file.
5. Select Asma ul Husna - Local.

## Environment

Base URL:

http://localhost:5000

## API Endpoints

GET /api/v1/health

GET /api/v1/names

GET /api/v1/names/:id

GET /api/v1/names/search?q=rahman

GET /api/v1/names/:id/related

## Testing

The collection includes automated
Post-response tests for API validation.
