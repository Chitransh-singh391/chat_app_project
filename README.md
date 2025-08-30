



## Technologies & Packages Used

-   **MongoDB**: store data in MongoDB Atlas cloud for flexible and scalable data storage.
-   **Express.js**: Web application framework for Node.js, providing robust features for web and mobile applications.
-   **Node.js**: JavaScript runtime for server-side development.

-   **Socket.IO**: Enables real-time, bidirectional and event-based communication.
-   **JWT (JSON Web Tokens)**: Securely transmits information between parties as a JSON object.

## Key Features

-   **User Authentication:** SignIn, SignUp,forgetpassword,resetpassword, and Logout functionality.
-   **Real-time Chat:** Users can send and receive messages in real-time.
-   **Group Chat:** Create and participate in group chats.



## How to Install

Follow these steps to set up and run the project locally:

1.  **Clone the Repository:jg**

    ```bash
    git clone https://github.com/Love-with-code/Chat_App_project.git
    cd Chat_App_project
    ```

2.  **Install Dependencies:**
    
    Backend Folder :

    ```bash
    cd backend
    npm install
    ```

3.  **Set Up Environment Variables:**

    Configure the following environment variables by creating a .env file in the root of Backend Folder:

 

    ```bash
    VITE_BACKEND_URL=http://localhost:9000
    ```

    Backend Folder :

    ```bash
    PORT=9000
    JWT_SECRET=secret-kvndkvdlkajkhkJkBiu6JJNjkbhkvnskcmhLJ5dKbkjsamnv
    ```


4.  **Run the Application:**

    Backend Folder :

    ```
    npm run dev
    ```

## Project Structure

    ├── backend
    │   ├── config
    │   ├── controllers
    │   ├── middlewares
    │   ├── models
    │   ├── routes
    │   ├── server.js
    │   ├── .env
    │   └── package.json
    └── README.md

