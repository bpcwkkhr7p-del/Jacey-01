// 获取元素
const profile = document.getElementById('profile');
const dropdownMenu = document.getElementById('dropdownMenu');
const dropdownBtn = document.getElementById('dropdownBtn');
const loginBtn = document.getElementById('loginBtn');
const roleSelect = document.getElementById('roleSelect');
const username = document.getElementById('username');
const sidebarContent = document.getElementById('sidebarContent');
const roleContent = document.getElementById('roleContent');

// 点击头像显示下拉菜单
profile.addEventListener('click', () => {
  dropdownMenu.classList.toggle('show');  // 使用 classList.toggle 控制显示和隐藏
});

// 点击登录按钮
loginBtn.addEventListener('click', () => {
  // 这里可以跳转到登录页面，或者显示登录框
  alert("进入账号密码登录页面");
});

// 监听身份选择变化
roleSelect.addEventListener('change', (event) => {
  const selectedRole = event.target.value;

  // 更新用户身份名称
  if (selectedRole === "employee") {
    username.textContent = "张三";
    roleContent.textContent = "普通员工功能";
    sidebarContent.innerHTML = `
      <h3>常用功能区</h3>
      <p>快捷功能 / 申请进度 / 报修进度</p>
    `;
  } else if (selectedRole === "admin") {
    username.textContent = "管理员";
    roleContent.textContent = "管理员功能";
    sidebarContent.innerHTML = `
      <h3>管理员功能区</h3>
      <p>报修管理 / 固定资产管理 / 数据分析</p>
    `;
  }

  // 隐藏下拉菜单
  dropdownMenu.classList.remove('show');
});

// 点击页面其他部分隐藏下拉菜单
window.addEventListener('click', (event) => {
  if (!profile.contains(event.target) && !dropdownMenu.contains(event.target)) {
    dropdownMenu.classList.remove('show');  // 点击页面其他地方时隐藏菜单
  }
});