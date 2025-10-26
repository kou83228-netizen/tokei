<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>時計サイト（修正版）</title>
<style>
  body {
    text-align: center;
    background: #111;
    color: #fff;
    font-family: Arial, sans-serif;
    padding-top: 40px;
  }
  #time, #time2, #time3 {
    font-size: 1.8rem;
    margin: 6px 0;
  }
  .font1 { font-family: 'Courier New', monospace; }
  .font2 { font-family: 'Georgia', serif; }
  .font3 { font-family: 'Tahoma', sans-serif; }

  .clock {
    width: 220px;
    height: 220px;
    border: 5px solid #fff;
    border-radius: 50%;
    margin: 28px auto;
    position: relative;
    box-sizing: border-box;
    background: radial-gradient(circle at 50% 40%, rgba(255,255,255,0.02), transparent 40%);
  }
  .hand {
    position: absolute;
    left: 50%;
    top: 50%;
    transform-origin: 0% 50%;
    background: #fff;
  }
  /* hour, minute, second 個別 */
  #hour { width: 40%; height: 4px; margin-left: 0; }
  #minute { width: 55%; height: 3px; margin-left: 0; }
  #second { width: 60%; height: 2px; margin-left: 0; background: crimson; }
  /* 中心ピン */
  .center-dot {
    width: 10px; height: 10px; background: #fff;
    position: absolute; left: 50%; top: 50%;
    transform: translate(-50%,-50%); border-radius: 50%;
  }
</style>
</head>
<body>

  <h1>🕒 My Clock</h1>

  <div id="time" class="font1"></div>
  <div id="time2" class="font2"></div>
  <div id="time3" class="font3"></div>

  <div class="clock" aria-hidden="true">
    <div class="hand" id="hour"></div>
    <div class="hand" id="minute"></div>
    <div class="hand" id="second"></div>
    <div class="center-dot"></div>
  </div>

<script>
(function(){
  // 要素の取得（存在確認してから使う）
  const elTime = document.getElementById('time');
  const elTime2 = document.getElementById('time2');
  const elTime3 = document.getElementById('time3');
  const elHour = document.getElementById('hour');
  const elMinute = document.getElementById('minute');
  const elSecond = document.getElementById('second');

  if (!elTime || !elHour || !elMinute || !elSecond) {
    console.error('必要な要素が見つかりません。HTML内の id を確認して下さい。');
    return;
  }

  function pad(n){ return String(n).padStart(2,'0'); }

  function updateClock(){
    const now = new Date();
    const h = now.getHours();    // 数値
    const m = now.getMinutes();  // 数値
    const s = now.getSeconds();  // 数値

    const display = `${pad(h)}:${pad(m)}:${pad(s)}`;
    elTime.textContent = display;
    elTime2.textContent = display;
    elTime3.textContent = display;

    // アナログ角度（数値で計算）
    const hourDeg = (h % 12) * 30 + (m / 60) * 30; // 時針は分で補正
    const minDeg  = m * 6 + (s / 60) * 6;
    const secDeg  = s * 6;

    // transform を文字列で正しく与える
    elHour.style.transform = `translateX(-100%) rotate(${hourDeg}deg)`;
    elMinute.style.transform = `translateX(-100%) rotate(${minDeg}deg)`;
    elSecond.style.transform = `translateX(-100%) rotate(${secDeg}deg)`;
  }

  // 最初に一回実行してから1秒ごと（setIntervalはOK）
  updateClock();
  setInterval(updateClock, 1000);
})();
</script>

</body>
</html>