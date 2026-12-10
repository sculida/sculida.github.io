function updateUTCTime() {
  const now = new Date();
  
  // 截取 ISO 字符串前 19 位 (YYYY-MM-DDTHH:mm:ss) 并将 T 替换为空格
  const utcString = now.toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
  
  document.getElementById('utc-clock').textContent = utcString;
}

// 页面打开时立即执行一次，避免首秒空白
updateUTCTime();

// 每 1000 毫秒（1 秒）更新一次
setInterval(updateUTCTime, 1000);
