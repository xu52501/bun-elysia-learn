/**
 * @author        lx <1154354121@qq.com>
 * @date          2026-04-09 14:43:43
 * Copyright © YourCompanyName All rights reserved
 */
const cluster = require('cluster');
const os = require('os');
const cpuCount = os.cpus().length;

if (cluster.isPrimary) {
  // cluster.setupPrimary({ exec: 'worker.js' }); // 指定子进程运行 worker.js
  console.log(`主进程 PID: ${process.pid}，CPU核心数: ${cpuCount}`);

  // 启动子进程
  for (let i = 0; i < cpuCount; i++) {
    createWorker();
  }

  // 子进程退出事件
  cluster.on('exit', (worker, code) => {
    console.log(`子进程 ${worker.process.pid} 退出，code: ${code}`);
    if (!worker.exitedAfterDisconnect) {
      console.log('异常退出，自动重启...');
      createWorker();
    }
  });

  function createWorker() {
    const worker = cluster.fork();
    worker.on('listening', () => {
      console.log(`子进程 ${worker.process.pid} 监听 3000 端口`);
    });
  }
}

// ==================== 子进程逻辑 ====================
if (cluster.isWorker) {
  const http = require('http');

  http
    .createServer((req, res) => {
      if (req.url === '/crash') {
        console.log(`子进程 ${process.pid} 崩溃`);
        process.exit(1);
      }
      res.end(`来自子进程 PID: ${process.pid}`);
    })
    .listen(3000);
}
