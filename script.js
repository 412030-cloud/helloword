document.addEventListener('DOMContentLoaded', () => {
    // --- 設定與資料 ---
    const translations = {
        en: "HELLO WORLD",
        zh: "你好，世界",
        jp: "ハロー・ワールド",
        ru: "ПРИВЕТ МИР"
    };

    // --- DOM 元素獲取 ---
    const gameWorld = document.getElementById('game-world');
    const crosshair = document.getElementById('crosshair');
    const helloText = document.getElementById('hello-text');
    const bulletContainer = document.getElementById('bullet-holes-container');
    const muzzleFlash = document.getElementById('muzzle-flash');
    const langButtons = document.querySelectorAll('.tactical-btn');
    
    // 音效元素
    const shotSound = document.getElementById('sfx-shot');
    const reloadSound = document.getElementById('sfx-reload');

    // 音量設定 (避免太大聲)
    shotSound.volume = 0.4;
    reloadSound.volume = 0.5;

    // --- 強大功能 1: 自訂準心跟隨滑鼠 ---
    gameWorld.addEventListener('mousemove', (e) => {
        crosshair.style.left = `${e.clientX}px`;
        crosshair.style.top = `${e.clientY}px`;
    });

    // --- 強大功能 2: 射擊互動機制 ---
    gameWorld.addEventListener('mousedown', (e) => {
        // 1. 播放音效 (每次點擊都重置播放進度，實現快速連發)
        shotSound.currentTime = 0;
        shotSound.play();

        // 2. 產生彈孔
        createBulletHole(e.clientX, e.clientY);

        // 3. 觸發螢幕震動
        gameWorld.classList.add('shake');
        // 震動結束後移除 class，以便下次觸發
        setTimeout(() => gameWorld.classList.remove('shake'), 200);

        // 4. 觸發槍口閃光
        muzzleFlash.classList.add('flash-active');
        setTimeout(() => muzzleFlash.classList.remove('flash-active'), 100);
    });

    // 輔助函式：建立彈孔 DOM
    function createBulletHole(x, y) {
        const hole = document.createElement('div');
        hole.classList.add('bullet-hole');
        hole.style.left = `${x}px`;
        hole.style.top = `${y}px`;
        
        // 加入一點隨機旋轉，讓彈孔看起來不那麼整齊
        const randomRotation = Math.random() * 360;
        hole.style.transform = `translate(-50%, -50%) rotate(${randomRotation}deg)`;

        bulletContainer.appendChild(hole);

        // 效能考量：限制畫面上的彈孔數量，超過 20 個就移除最早的
        if (bulletContainer.children.length > 20) {
            bulletContainer.removeChild(bulletContainer.firstChild);
        }
    }

    // --- 多國語言切換 (模擬戰術換彈) ---
    langButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // 阻止事件冒泡，避免點擊按鈕時觸發射擊
            e.stopPropagation(); 

            // 更新按鈕狀態
            langButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // 播放換彈音效
            reloadSound.currentTime = 0;
            reloadSound.play();

            // 更新文字內容
            const lang = btn.getAttribute('data-lang');
            const newText = translations[lang];
            
            // 為了讓故障效果同步更新，需要同時設定 textContent 和 data-glitch
            helloText.textContent = newText;
            helloText.setAttribute('data-glitch', newText);

            // 清除場景上的彈孔 (模擬重置戰場)
            bulletContainer.innerHTML = '';
        });
    });
});