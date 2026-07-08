# 📊 System Stats Dashboard

[![Node.js](https://img.shields.io/badge/Node.js-v18+-green?logo=node.js)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-v4.18+-00b0ff?logo=express)](https://expressjs.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> 📈 Real-time system monitoring dashboard with CPU, RAM, and disk stats via WebSocket.

## 📋 Description

A beautiful, real-time system monitoring dashboard that displays CPU usage, memory consumption, disk space, and network information. Updates live every 2 seconds using WebSocket connections for instant feedback.

## ✨ Features

- 🖥️ **CPU Monitoring** - Real-time CPU usage with history chart
- 🧠 **Memory Stats** - RAM usage with total/used/free breakdown
- 💾 **Disk Usage** - Primary disk space monitoring
- 🌐 **Network Info** - Display network interfaces and IPs
- 📈 **Live Charts** - 60-second CPU history visualization
- ⚡ **WebSocket** - Instant updates without page refresh
- 🎨 **Beautiful UI** - Modern gradient design with glassmorphism

## 🛠️ Technologies

- Node.js
- [Express](https://expressjs.com/) - Web framework
- [WebSocket](https://github.com/websockets/ws) - Real-time communication
- [System Information](https://github.com/sebhildebrandt/systeminformation) - System metrics

## 📥 Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/system-stats-dashboard.git

# Navigate to the project
cd system-stats-dashboard

# Install dependencies
npm install

# Start the server
npm start
```

## 🚀 Usage

1. Run `npm start` to start the server
2. Open your browser and navigate to `http://localhost:3001`
3. Watch real-time system stats update every 2 seconds

## 📁 Project Structure

```
system-stats-dashboard/
├── server.js           # Express server with WebSocket
├── public/
│   └── index.html      # Dashboard UI
├── package.json        # Dependencies
├── LICENSE             # MIT License
└── README.md           # This file
```

## 📊 API Endpoints

- `GET /api/stats` - Get current system statistics
- `GET /api/history` - Get stats history (last 60 readings)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request.

---

Made with ❤️ by [Nyox](https://github.com/yourusername)
