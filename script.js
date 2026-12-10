const canvas = document.getElementById('scene');
const ctx = canvas.getContext('2d');

let angle = 0;       // 车轮与脚踏板的旋转角度
let bgOffset = 0;    // 背景滚动偏移量

// 绘制流动的云朵
function drawCloud(x, y, scale) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.beginPath();
  ctx.arc(0, 0, 25, 0, Math.PI * 2);
  ctx.arc(25, -10, 30, 0, Math.PI * 2);
  ctx.arc(55, 0, 25, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

// 绘制车轮
function drawWheel(x, y, radius, rotation) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);

  // 轮胎外圈
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.lineWidth = 6;
  ctx.strokeStyle = '#222';
  ctx.stroke();

  // 金属轮辋
  ctx.beginPath();
  ctx.arc(0, 0, radius - 4, 0, Math.PI * 2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#ccc';
  ctx.stroke();

  // 辐条
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = '#eee';
  for (let i = 0; i < 8; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    const a = (i * Math.PI) / 4;
    ctx.lineTo(Math.cos(a) * (radius - 4), Math.sin(a) * (radius - 4));
    ctx.stroke();
  }
  ctx.restore();
}

function drawScene() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // 1. 绘制天空与流动的云
  drawCloud((bgOffset * 0.3) % 950 - 100, 80, 1);
  drawCloud(((bgOffset * 0.3) + 450) % 950 - 100, 120, 0.8);

  // 2. 绘制草地与公路
  const groundY = 360;
  ctx.fillStyle = '#4CAF50';
  ctx.fillRect(0, groundY, canvas.width, canvas.height - groundY);

  ctx.fillStyle = '#555';
  ctx.fillRect(0, groundY, canvas.width, 45);

  // 公路虚线（制造前进速度感）
  ctx.fillStyle = '#FFF';
  for (let i = -100; i < canvas.width + 100; i += 80) {
    const lineX = i + (bgOffset % 80);
    ctx.fillRect(lineX, groundY + 20, 40, 5);
  }

  // 自行车核心坐标锚点
  const rearWheel = { x: 310, y: 315 };
  const frontWheel = { x: 490, y: 315 };
  const bottomBracket = { x: 390, y: 315 }; // 中轴（脚蹬中心）
  const seatPost = { x: 355, y: 245 };      // 车座位置
  const headTube = { x: 460, y: 235 };      // 车把立管顶部

  // 3. 绘制后轮与前轮
  drawWheel(rearWheel.x, rearWheel.y, 45, angle);
  drawWheel(frontWheel.x, frontWheel.y, 45, angle);

  // 4. 绘制自行车车架
  ctx.strokeStyle = '#E53935'; // 亮红色车架
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  // 后三角与主三角
  ctx.moveTo(rearWheel.x, rearWheel.y);
  ctx.lineTo(bottomBracket.x, bottomBracket.y);
  ctx.lineTo(seatPost.x, seatPost.y);
  ctx.closePath();
  ctx.moveTo(bottomBracket.x, bottomBracket.y);
  ctx.lineTo(headTube.x, headTube.y);
  ctx.lineTo(seatPost.x, seatPost.y);
  // 前叉
  ctx.moveTo(headTube.x, headTube.y);
  ctx.lineTo(frontWheel.x, frontWheel.y);
  ctx.stroke();

  // 车座与车把
  ctx.fillStyle = '#222';
  ctx.fillRect(seatPost.x - 16, seatPost.y - 6, 32, 8); // 车座
  ctx.beginPath();
  ctx.moveTo(headTube.x, headTube.y);
  ctx.lineTo(headTube.x - 10, headTube.y - 18); // 车把
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 4;
  ctx.stroke();

  // 5. 计算脚踏板位置（随轮子同步旋转）
  const pedalRadius = 18;
  const pedalX = bottomBracket.x + Math.cos(angle) * pedalRadius;
  const pedalY = bottomBracket.y + Math.sin(angle) * pedalRadius;

  // 鹈鹕身体随踩踏轻微上下颠簸
  const bob = Math.sin(angle * 2) * 3;
  const hip = { x: seatPost.x, y: seatPost.y - 8 + bob };

  // 6. 绘制鹈鹕的腿（逆向运动学折线模拟膝盖弯曲）
  const kneeX = (hip.x + pedalX) / 2 + 18;
  const kneeY = (hip.y + pedalY) / 2 - 10;
  ctx.strokeStyle = '#FF9800';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(hip.x, hip.y);
  ctx.lineTo(kneeX, kneeY);
  ctx.lineTo(pedalX, pedalY);
  ctx.stroke();

  // 曲柄与脚踏板
  ctx.strokeStyle = '#333';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(bottomBracket.x, bottomBracket.y);
  ctx.lineTo(pedalX, pedalY);
  ctx.stroke();
  ctx.fillStyle = '#111';
  ctx.fillRect(pedalX - 8, pedalY - 3, 16, 6);

  // 7. 绘制鹈鹕身体、翅膀、长脖子和标志性大嘴
  ctx.save();
  ctx.translate(0, bob);

  // 身体（白色羽毛）
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.ellipse(365, 210, 42, 26, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#DDD';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 脖子与头部
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(395, 195);
  ctx.quadraticCurveTo(415, 160, 405, 130);
  ctx.stroke();

  // 头部轮廓
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(408, 128, 14, 0, Math.PI * 2);
  ctx.fill();

  // 鹈鹕标志性长喙与喉囊
  // 上喙
  ctx.fillStyle = '#FFB300';
  ctx.beginPath();
  ctx.moveTo(418, 122);
  ctx.lineTo(495, 132);
  ctx.lineTo(418, 132);
  ctx.closePath();
  ctx.fill();

  // 下方大喉囊
  ctx.fillStyle = '#FF8F00';
  ctx.beginPath();
  ctx.moveTo(418, 132);
  ctx.lineTo(492, 132);
  ctx.quadraticCurveTo(465, 168, 415, 140);
  ctx.closePath();
  ctx.fill();

  // 眼睛
  ctx.fillStyle = '#111';
  ctx.beginPath();
  ctx.arc(412, 124, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // 翅膀（伸向前方扶住车把）
  ctx.strokeStyle = '#E0E0E0';
  ctx.fillStyle = '#F5F5F5';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(375, 200);
  ctx.quadraticCurveTo(420, 195, headTube.x - 10, headTube.y - 18 - bob);
  ctx.quadraticCurveTo(415, 225, 365, 218);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.restore();

  // 更新动画帧参数
  angle += 0.08;
  bgOffset -= 3.5;
  requestAnimationFrame(drawScene);
}

// 启动动画循环
drawScene();
