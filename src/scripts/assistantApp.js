// 資訊助手：依照使用者點選的按鈕切換排除步驟

var bigTitleText = document.getElementsByClassName('big-title')[0];
var qustionText = document.getElementsByClassName('qustion')[0];
var memoText = document.getElementsByClassName('memo')[0];

function getNote() {
  return document.getElementById('note');
}

function onClick(id, handler) {
  var el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('click', function (event) {
    event.preventDefault();
    handler();
  });
}

function chooseButton(id, icon, label) {
  return `<button class="choose" id="${id}" type="button"><i class="bx ${icon}" aria-hidden="true"></i><span class="btn-label">${label}</span></button>`;
}

// 開始資訊助手
function launchAssistantApp() {
  memoText.innerHTML = '<p class="note"><span id="note"></span><span id="emoji"></span></p>';
  getNote().innerHTML = `若您已了解步驟可更快速除錯 <a href="./index.html">官方技術支援網站</a>`;

  onClick('checkPowerStatusBtn', checkPowerStatus);
  onClick('handleSoftwareLoginFailureBtn', handleSoftwareLoginFailure);
}

// 處理電力問題
function checkPowerStatus() {
  bigTitleText.innerHTML = `<i class='bx bxs-traffic-barrier'></i>
    <h2 class="title-text">您當前的電力狀態</h2>`;
  qustionText.innerHTML = `
    ${chooseButton('disableDockerBtn', 'bx-shield-quarter', '將要停電')}
    ${chooseButton('fixLoginErrorOnAllComputersBtn', 'bx-reset', '供電正常')}
    `;
  memoText.innerHTML = '<p class="note"><span id="note"></span></p>';
  getNote().innerHTML = `您當前的電力狀態 <a href="https://nds.taipower.com.tw/ndsWeb/ndft112.aspx">台電停電查詢系統</a>`;
  onClick('fixLoginErrorOnAllComputersBtn', fixLoginErrorOnAllComputers);
  onClick('disableDockerBtn', disableDocker);
}

// 開啟 NAS 主機的 Docker 容器
function enableNasDocker() {
  bigTitleText.innerHTML = `<i class='bx bxl-docker'></i>
    <h2 class="title-text">請開啟容器</h2>`;
  qustionText.innerHTML = `
    ${chooseButton('solvedProblemBtn', 'bx-like', '已可登入')}
    ${chooseButton('unsolvedProblemBtn', 'bx-toggle-left', '無法開啟')}
    ${chooseButton('fixLoginErrorOnSingleComputerBtn', 'bx-error', '開啟了<br>仍無法登入')}
    `;
  getNote().innerHTML = `技術支援網站指引 <a href="./category_Study123.html#step3">怎麼開啟容器</a>`;
  onClick('solvedProblemBtn', solvedProblem);
  onClick('fixLoginErrorOnSingleComputerBtn', fixLoginErrorOnSingleComputer);
  onClick('unsolvedProblemBtn', unsolvedProblem);
}

// 關閉 NAS 主機的 Docker 容器
function disableDocker() {
  bigTitleText.innerHTML = `<i class='bx bxl-docker' ></i>
    <h2 class="title-text">請將容器關閉</h2>`;
  qustionText.innerHTML = `
    ${chooseButton('unsolvedProblemBtn', 'bx-toggle-right', '無法關閉')}
    ${chooseButton('powerOffNASBtn', 'bx-check', '已關閉')}
    `;
  getNote().innerHTML = `技術支援網站指引 <a href="./category_Study123.html#overlist01">NAS容器如何關閉</a>`;
  onClick('powerOffNASBtn', powerOffNAS);
  onClick('unsolvedProblemBtn', unsolvedProblem);
}

// 修復 NAS 主機開機錯誤
function fixNasBootError() {
  bigTitleText.innerHTML = `<i class='bx bxs-plug'></i>
    <h2 class="title-text">確認NAS電源已插妥及地區供電</h2>`;
  qustionText.innerHTML = `
    ${chooseButton('solvedProblemBtn', 'bx-like', '已正常開機')}
    ${chooseButton('unsolvedProblemBtn', 'bx-error', '供電正常<br>無法開機')}
    `;
  getNote().innerHTML = `技術支援網站指引 <a href="./category_Study123.html#step1">NAS主機怎麼開機</a><a href="https://nds.taipower.com.tw/ndsWeb/ndft112.aspx">台電停電查詢系統</a>`;
  onClick('solvedProblemBtn', enableNasDocker);
  onClick('unsolvedProblemBtn', unsolvedProblem);
}

// 將NAS關機
function powerOffNAS() {
  bigTitleText.innerHTML = `<i class='bx bx-power-off'></i>
    <h2 class="title-text">請長按NAS主機電源鍵進行關機</h2>`;
  qustionText.innerHTML = `
    ${chooseButton('unsolvedProblemBtn', 'bxs-error-circle', '無法關機')}
    ${chooseButton('solvedProblemBtn', 'bx-check', '已關機')}
    `;
  getNote().innerHTML = `技術支援網站指引 <a href="./category_Study123.html#overlist01">如何關機</a>`;
  onClick('unsolvedProblemBtn', unsolvedProblem);
  onClick('solvedProblemBtn', solvedProblem);
}

// 處理軟體登入失敗
function handleSoftwareLoginFailure() {
  bigTitleText.innerHTML = `<i class='bx bx-log-in'></i>
    <h2 class="title-text">無法登入萬試通</h2>`;
  qustionText.innerHTML = `
    ${chooseButton('fixLoginErrorOnAllComputersBtn', 'bx-group', '全館電腦')}
    ${chooseButton('fixLoginErrorOnSingleComputerBtn', 'bx-user', '少數幾台電腦')}
    `;
  memoText.innerHTML = '<p class="note"><span id="note"></span></p>';
  getNote().innerHTML = `請告訴我您無法登入的程度`;
  onClick('fixLoginErrorOnAllComputersBtn', fixLoginErrorOnAllComputers);
  onClick('fixLoginErrorOnSingleComputerBtn', fixLoginErrorOnSingleComputer);
}

// 修復單台電腦登入錯誤
function fixLoginErrorOnSingleComputer() {
  bigTitleText.innerHTML = `<i class='bx bx-user-circle' ></i>
    <h2 class="title-text">萬試通登入帳密是否輸入正確</h2>`;
  qustionText.innerHTML = `
    ${chooseButton('solvedProblemBtn', 'bx-like', '已正常登入')}
    ${chooseButton('replaceStudy123SoftwareBtn', 'bx-error', '正確<br>仍無法登入')}
    `;
  getNote().innerHTML = `技術支援網站指引 <a href="./category_Study123.html#step5">如何確認學生的帳號密碼?</a>`;
  onClick('solvedProblemBtn', solvedProblem);
  onClick('replaceStudy123SoftwareBtn', replaceStudy123Software);
}

// 修復全館電腦登入錯誤
function fixLoginErrorOnAllComputers() {
  bigTitleText.innerHTML = `<i class='bx bx-hdd'></i>
    <h2 class="title-text">NAS主機是否已開機</h2>`;
  qustionText.innerHTML = `
    ${chooseButton('solvedProblemBtn', 'bx-like', '已可登入')}
    ${chooseButton('fixNasBootErrorBtn', 'bx-power-off', '無法開機')}
    ${chooseButton('enableNasDockerBtn', 'bx-error', '已開機<br>仍無法登入')}
    `;
  getNote().innerHTML = `技術支援網站指引 <a href="./category_Study123.html#step2">NAS主機怎麼開機</a>`;
  onClick('solvedProblemBtn', solvedProblem);
  onClick('enableNasDockerBtn', enableNasDocker);
  onClick('fixNasBootErrorBtn', fixNasBootError);
}

// 替換萬試通軟體
function replaceStudy123Software() {
  bigTitleText.innerHTML = `<i class='bx bx-download'></i>
    <h2 class="title-text">重新安裝Study123檔案</h2>`;
  qustionText.innerHTML = `
    ${chooseButton('solvedProblemBtn', 'bx-like', '已正常登入')}
    ${chooseButton('editConfigIPBtn', 'bx-error', '重裝過<br>仍無法登入')}
    `;
  getNote().innerHTML = `技術支援網站指引 <a href="./category_Study123.html#step4">如何重新安裝Study123</a>`;
  onClick('solvedProblemBtn', solvedProblem);
  onClick('editConfigIPBtn', editConfigIP);
}

// 修改config.txt的IP
function editConfigIP() {
  bigTitleText.innerHTML = `<i class='bx bx-planet' ></i>
    <h2 class="title-text">修改config.txt為館內IP</h2>`;
  qustionText.innerHTML = `
    ${chooseButton('solvedProblemBtn', 'bx-like', '已正常登入')}
    ${chooseButton('unsolvedProblemBtn', 'bx-error', '修改過<br>仍無法登入')}
    `;
  getNote().innerHTML = `技術支援網站指引 <a href="./category_Study123.html#step4">如何修改config.txt IP</a>`;
  onClick('solvedProblemBtn', solvedProblem);
  onClick('unsolvedProblemBtn', unsolvedProblem);
}

// 未解決問題
function unsolvedProblem() {
  bigTitleText.innerHTML = `<i class='bx bxs-no-entry'></i>
    <h2 class="title-text">非常抱歉</h2>`;
  qustionText.innerHTML = `
  <p class="prompt-message">問題已涉及專業領域須由工程師處理<br>
  <span style="border-bottom:2px solid #0f4c81;">請務必於LINE@再次告知我們您無法解決<br>並靜待資訊部回覆</span>
  </p>`;
  getNote().textContent = `於工作日9:30至21:00間回覆您`;
}

// 問題已解決
function solvedProblem() {
  bigTitleText.innerHTML = `<i class='bx bx-like'></i>
    <h2 class="title-text">您已完成基本操作</h2>`;
  qustionText.innerHTML = `<p class="prompt-message">恭喜您</p>`;
  getNote().innerHTML = `如有其他疑問請點選 <a href="./assistant.html">返回助手</a>`;
}

launchAssistantApp();

// -------- MENU --------
onClick('go-home', function () {
  location.reload();
});
