// 获取元素
const profile = document.getElementById('profile');
const dropdownMenu = document.getElementById('dropdownMenu');
const username = document.getElementById('username');
const switchRoleButton = document.getElementById('switchRole');

// 左侧功能区
const commonFunctions = document.getElementById('common-functions');
const allFunctions = document.getElementById('all-functions');

// 当前身份（默认为管理员）
let currentRole = 'admin';
let menuTimeout;

// 显示身份切换菜单
profile.addEventListener('mouseover', () => {
  dropdownMenu.classList.add('show');
  clearTimeout(menuTimeout);
});

// 监听身份切换按钮点击事件
switchRoleButton.addEventListener('click', () => {
  currentRole = currentRole === 'admin' ? 'employee' : 'admin';
  username.textContent = currentRole === 'admin' ? '管理员' : '张三 (普通员工)';
  updateMenuOptions(currentRole);
  updateFunctionality(currentRole);  // 更新功能区
  dropdownMenu.classList.remove('show'); // 隐藏下拉菜单
});

// 更新身份切换菜单内容（仅显示与当前身份不同的身份）
function updateMenuOptions(role) {
  switchRoleButton.textContent = role === 'admin' ? '普通员工' : '管理员';
}

// 更新功能区内容
function updateFunctionality(role) {
  if (role === 'employee') {
    // 普通员工功能
    commonFunctions.style.display = 'block';  // 常用功能区
    allFunctions.style.display = 'block';     // 所有功能区
    document.getElementById("common-functions").innerHTML = `
      <h3>常用功能</h3>
      <p><button onclick="openFeature('repairProgress')">报修进度</button></p>
      <p><button onclick="openFeature('activityAnnouncement')">活动公告</button></p>
    `;
    document.getElementById("all-functions").innerHTML = `
      <h3>所有功能</h3>
      <p><button onclick="openFeature('itemRequest')">物品领用</button></p>
      <p><button onclick="openFeature('meetingRoomBooking')">会议室预约</button></p>
      <p><button onclick="openFeature('myApplications')">我申请的事项</button></p>
      <p><button onclick="openFeature('activityAnnouncement')">活动公告</button></p>
      <p><button onclick="openFeature('feedbackManagement')">评价管理</button></p>
    `;
  } else {
    // 管理员功能
    commonFunctions.style.display = 'block';  // 常用功能区
    allFunctions.style.display = 'block';     // 所有功能区
    document.getElementById("common-functions").innerHTML = `
      <h3>常用功能</h3>
      <p><button onclick="openFeature('repairProgress')">报修管理</button></p>
      <p><button onclick="openFeature('activityAnnouncement')">会议室管理</button></p>
    `;
    document.getElementById("all-functions").innerHTML = `
      <h3>所有功能</h3>
      <p><button onclick="openFeature('repairProgress')">报修管理</button></p>
      <p><button onclick="openFeature('activityAnnouncement')">固定资产管理</button></p>
      <p><button onclick="openFeature('itemRequest')">合同管理</button></p>
      <p><button onclick="openFeature('myApplications')">物料库存管理</button></p>
      <p><button onclick="openFeature('activityAnnouncement')">供应商管理</button></p>
      <p><button onclick="openFeature('feedbackManagement')">评价管理</button></p>
      <p><button onclick="openFeature('feedbackManagement')">活动管理</button></p>
      <p><button onclick="openFeature('feedbackManagement')">会议室管理</button></p>
    `;
  }
}

// 鼠标移开时，3秒后自动隐藏菜单
profile.addEventListener('mouseout', () => {
  menuTimeout = setTimeout(() => {
    dropdownMenu.classList.remove('show');
  }, 3000); // 3秒后菜单消失
});

// 动态显示右侧内容
const featureContentData = {
  repairProgress: `<h2>报修进度</h2><p>这里显示报修进度相关的内容...</p>`,
  activityAnnouncement: `<h2>活动公告</h2><p>这里显示活动公告相关的内容...</p>`,
  itemRequest: `<h2>物品领用</h2><p>这里显示物品领用相关的内容...</p>`,
  meetingRoomBooking: `<h2>会议室预约</h2><p>这里显示会议室预约相关的内容...</p>`,
  myApplications: `<h2>我申请的事项</h2><p>这里显示我申请的事项相关的内容...</p>`,
  feedbackManagement: `<h2>评价管理</h2><p>这里显示评价管理相关的内容...</p>`
};

// 点击功能按钮显示右侧内容
function openFeature(featureName) {
  const content = featureContentData[featureName] || "<p>此功能尚未开放。</p>";
  document.getElementById('feature-content').innerHTML = content;
}

// 初始化时设置默认身份为管理员
updateFunctionality(currentRole);
