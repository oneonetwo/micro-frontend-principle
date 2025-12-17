/**
 * 微前端沙箱实现
 * 使用proxy 实现JS隔离
 * 目的: 隔离外部执行的代码对宿主环境window的影响
 * 
 */

class ProxySandbox {
  constructor(name) {
  }

  // 创建代理沙箱
  _createProxy(){
  }

  _emitChange(){

  }
  // 激活沙箱
  active() {

  }
  // 失活沙箱
  inactive() {

  }

  // 在沙箱中执行代码
  execScript(scripts) {

  }
  // 获取沙箱中的全局变量
  getGlobal(){

  }
 // 设置沙箱中的全局变量
  setGlobal(globalState) {

  }

  //清理沙箱
  destroy() {

  }
}

// 导出
if (typeof module !== "undefined" && module.exports) {
	module.exports = { ProxySandbox };
} else {
	window.ProxySandbox = ProxySandbox;
}
