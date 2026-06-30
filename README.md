#  Library Management System API

## About the Project

This is a simple Library Management System API. The project allows users to perform CRUD (Create, Read, Update, and Delete) operations on books stored in the database.

## Project Flow

The application starts from index.js, which is the main file of the project. It creates the Express server, connects to the MongoDB database, and listens for incoming requests.

When a user sends a request from Postman, the request first reaches index.js. Based on the requested URL, it forwards the request to the appropriate route.

The routes file checks which endpoint the user has requested, such as creating a book, viewing all books, updating a book, or deleting a book. After identifying the request, it calls the appropriate function from the controller.

The controller contains the main logic of the application. It receives the request from the route and decides what operation should be performed. Whether it is creating a new book, retrieving book details, updating information, or deleting a book, all the business logic is handled here.

The controller then communicates with the Book model. The model defines the structure of a book and interacts with the MongoDB database using Mongoose.

After MongoDB completes the requested operation, the result is returned to the controller. Finally, the controller sends a JSON response back to the user, indicating whether the operation was successful or not.

## CRUD Operations

Create: Add a new book to the library.
Read:View all books or retrieve a specific book by its ID.
Update:Modify the details of an existing book.
Delete: Remove a book from the database.

## Conclusion

This project demonstrates how a API works.It follows a clean structure by separating the server, routes, controllers, models, and database connection, making the code organized, reusable, and easy to maintain.