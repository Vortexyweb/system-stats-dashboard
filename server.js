const express = require('express');
const http = require('http');
const WebSocket = require('ws');
const si = require('systeminformation');
const path = require('path');
const chalk = require('chalk');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

const PORT = process.env.PORT || 3001;

app.use(express.static(path.join(__dirname, 'public')));

async function getSystemStats() {
  try {
    const [cpu, mem, disk, os, networkInterfaces] = await Promise.all([
      si.currentLoad(),
      si.mem(),
      si.fsSize(),
      si.osInfo(),
      si.networkInterfaces(),
    ]);

    const cpuUsage = cpu.currentLoad;
    const cpuCores = cpu.cpus ? cpu.cpus.length : 0;
    const cpuModel = cpu.cpus && cpu.cpus.length > 0 ? cpu.cpus[0].model : 'Unknown';

    const totalMem = mem.total;
    const usedMem = mem.used;
    const freeMem = mem.free;
    const memUsage = (usedMem / totalMem) * 100;

    const primaryDisk = disk.length > 0 ? disk[0] : null;
    const diskUsage = primaryDisk ? (primaryDisk.used / primaryDisk.size) * 100 : 0;
    const diskTotal = primaryDisk ? primaryDisk.size : 0;
    const diskUsed = primaryDisk ? primaryDisk.used : 0;
    const diskFree = primaryDisk ? primaryDisk.available : 0;

    const uptime = os.uptime;
    const hostname = os.hostname;
    const platform = os.platform;
    const distro = os.distro;

    const network = networkInterfaces.filter(n => !n.internal);

    return {
      cpu: {
        usage: cpuUsage,
        cores: cpuCores,
        model: cpuModel,
      },
      memory: {
        total: totalMem,
        used: usedMem,
        free: freeMem,
        usage: memUsage,
      },
      disk: {
        total: diskTotal,
        used: diskUsed,
        free: diskFree,
        usage: diskUsage,
      },
      system: {
        hostname,
        platform,
        distro,
        uptime,
      },
      network: network.map(n => ({
        iface: n.iface,
        ip4: n.ip4,
        mac: n.mac,
      })),
      timestamp: Date.now(),
    };
  } catch (error) {
    console.error('Error getting system stats:', error);
    return null;
  }
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function formatUptime(seconds) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const mins = Math.floor((seconds % 3600) / 60);

  if (days > 0) return `${days}d ${hours}h ${mins}m`;
  if (hours > 0) return `${hours}h ${mins}m`;
  return `${mins}m`;
}

let statsHistory = [];
const MAX_HISTORY = 60;

wss.on('connection', (ws) => {
  console.log(chalk.green('✓ Client connected'));

  ws.send(JSON.stringify({ type: 'history', data: statsHistory }));

  ws.on('close', () => {
    console.log(chalk.yellow('✗ Client disconnected'));
  });
});

async function broadcastStats() {
  const stats = await getSystemStats();
  if (!stats) return;

  statsHistory.push(stats);
  if (statsHistory.length > MAX_HISTORY) {
    statsHistory.shift();
  }

  const message = JSON.stringify({ type: 'update', data: stats });

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

setInterval(broadcastStats, 2000);

app.get('/api/stats', async (req, res) => {
  const stats = await getSystemStats();
  if (stats) {
    res.json(stats);
  } else {
    res.status(500).json({ error: 'Failed to get system stats' });
  }
});

app.get('/api/history', (req, res) => {
  res.json(statsHistory);
});

server.listen(PORT, () => {
  console.log(chalk.bold.cyan(`\n📊 System Stats Dashboard running at http://localhost:${PORT}\n`));
  console.log(chalk.gray('  - Real-time CPU, RAM, and disk monitoring'));
  console.log(chalk.gray('  - WebSocket for live updates'));
  console.log(chalk.gray('  - System information display\n'));
});
