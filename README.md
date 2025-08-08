# ESP32 LED Control Dashboard

![ESP32 LED Control](./docs/images/Dashboard.png)

A real-time web-based dashboard for controlling LEDs using an ESP32. The ESP32 runs an API server using **ESPAsyncWebServer**, enabling seamless communication between the web app and the ESP32 over Wi-Fi.

## 🚀 Features
- 📡 **Wi-Fi Connectivity** – Control LEDs wirelessly from any device
- 🔄 **Real-time Updates** – Uses WebSockets for instant LED status updates
- 🌐 **Responsive Web Dashboard** – Built with React for a modern UI
- 📝 **RESTful API Support** – Handles GET, POST, and PUT requests for control
- 🔌 **EEPROM Persistence** – Saves LED states to survive power resets
- 📊 **Multi-Device Support** – Control LEDs from multiple clients simultaneously

## 🖥️ Web App Preview
![Dashboard Preview](./docs/images/Dashboard.png)

## 📁 Project Structure
```
ESP32-Led-Control/
├── firmware/        # ESP32 firmware (C++/Arduino)
├── web-dashboard/   # React web app
├── docs/            # Documentation & images
├── config/          # Configuration files
└── README.md        # Project Overview
```

## 📜 API Endpoints
| Method | Endpoint         | Description               |
|--------|-----------------|---------------------------|
| `GET`  | `/status`       | Get current LED status   |
| `POST` | `/toggle`       | Toggle LED state         |
| `PUT`  | `/set?state=1`  | Set LED ON (`1`) or OFF (`0`) |

## 🛠️ Setup & Installation
### 🔧 ESP32 Firmware
1. Install **Arduino IDE** and add ESP32 board support.
2. Install required libraries:
   ```sh
   pip install esptool
   ```
3. Upload the `firmware/` code to ESP32 using Arduino IDE or PlatformIO.
4. Ensure Wi-Fi credentials are correctly set in the firmware.

### 🌍 Web App
1. Install dependencies:
   ```sh
   cd web-dashboard
   npm install
   ```
2. Run the development server:
   ```sh
   npm start
   ```
3. Open `http://localhost:3000` in your browser.

### 🔗 Deploy Web App
To deploy the web app, use:
```sh
npm run build
```
Then, host it using **Vercel, Netlify, or any static server**.

## 📸 Screenshots
| Dashboard View | Mobile View |
|---------------|------------|
| ![Desktop](./docs/images/Dashboard.png) | ![Mobile](./docs/images/Mobile_01.png) |

## 🏆 Contributions
Contributions are welcome! Feel free to **fork** the repository, open issues, or submit pull requests.

## 📜 License
This project is licensed under the **MIT License**. See the `LICENSE` file for details.

## 📧 Contact
For any questions or suggestions, reach out via [email@example.com](mailto:email@example.com) or open an issue on GitHub.

