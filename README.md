# full-stack-development-I
A portfolio of projects completed and progress made throughout CS465 at SNHU

**Compare and contrast the types of frontend development you used in your full stack project, including Express HTML, JavaScript, and the single-page application (SPA).**

In this project, I worked with Express HTML and JavaScript to create the customer-facing side of the application, where pages are rendered by the server and presented to the user. I also worked with Angular to create the SPA for the administrator side, which allowed me to create reusable components and update information without needing to reload the entire page.

**Why did the backend use a NoSQL MongoDB database?**

The backend used MongoDB because it works well with JavaScript and allowed the application to store the travel information in a flexible document-based format. Using Mongoose also made it easier to create models and schemas for the trip and user data while connecting the database to the Express and Node.js backend.

**How is JSON different from JavaScript and how does JSON tie together the frontend and backend development pieces?**

JSON is a data format used to organize and transfer information, while JavaScript is a programming language used to create the logic and functionality of the application. In my full stack project, JSON was important because the backend could send data through the API and the Angular frontend could receive that data and display it to the user.

**Provide instances in the full stack process when you refactored code to improve functionality and efficiencies, and name the benefits that come from reusable user interface (UI) components.**

Throughout the project, I refactored code when connecting the Angular SPA to the API, including updating the trip service to use authorization headers and modifying routes to protect administrative actions. Reusable UI components make an application easier to maintain because the same component and logic can be used in multiple areas instead of creating the same code repeatedly, which can also make future updates more efficient.

**Methods for request and retrieval necessitate various types of API testing of endpoints, in addition to the difficulties of testing with added layers of security. Explain your understanding of methods, endpoints, and security in a full stack application.**

During this project, I used methods such as GET, POST, PUT, and DELETE to test how the frontend communicated with the backend and database through specific API endpoints. Adding security made testing more involved because administrative POST, PUT, and DELETE requests required a valid JWT token, so I had to test both unauthorized requests and authenticated requests to make sure the endpoints were properly protected.

**How has this course helped you in reaching your professional goals? What skills have you learned, developed, or mastered in this course to help you become a more marketable candidate in your career field?**

This course helped me develop a much better understanding of how the different parts of a full stack application work together, including front-end development, back-end development, APIs, databases, Angular, and security. I still definitely enjoy the back-end side of programming the most, but after working on this full stack project, I also enjoy seeing the visual progress when a website finally works after putting in the time and effort to make the functionality work correctly.
