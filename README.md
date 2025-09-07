# Learnoverse Assignment - Client (React Native)

This is a React Native mobile application built with Expo. It fetches a list of 10 videos from a custom back-end server and allows users to tap on a video to watch it within the app.

## Prerequisites

* Node.js installed
* Expo Go app installed on your iOS or Android device

## [cite_start]Setup Steps [cite: 31]

1.  **Clone the repository:**
    ```bash
    git clone <your-client-repo-url>
    ```

2.  **Navigate to the project directory:**
    ```bash
    cd learnoverse-assignment-client
    ```

3.  **Install dependencies:**
    ```bash
    npm install
    ```

4.  **Configure the Server URL:**
    * Open the `ListScreen.js` file.
    * Find the `SERVER_URL` constant.
    * **IMPORTANT:** Replace the placeholder IP address with the local IP address of the computer running your server. Your phone and computer must be on the same Wi-Fi network.
        ```javascript
        const SERVER_URL = 'http://YOUR_COMPUTER_IP_ADDRESS:5000/videos';
        ```

## [cite_start]Running the App [cite: 31]

1.  **Start the Server**: Make sure your **server** project is running in a separate terminal.

2.  **Start the Client**: In a new terminal, from the `client` project directory, run:
    ```bash
    npm start
    ```

3.  **Open on Your Phone**: Your terminal will display a QR code. Open the Expo Go app on your phone and scan the QR code to launch the application.
