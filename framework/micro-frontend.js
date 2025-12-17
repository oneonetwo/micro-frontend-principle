/**
 * 微前端框架入口
 * 整个所有模块，提供统一的API
 *  
 */

class MicroFrontend {
  constructor() {
    this.htmlLoader = new HTMLLoader()
    this.lifecycleManager = new LifecycleManager()
    this.router = new MicroRouter()
    this.communication = new CommunicationManager()

    this._apps = []
    this._started = false
  }

  // 注册微应用
  registerMicroApps(apps) {

  }

  // 注册单个应用
  _registerSingleApp(config) {

  }

  // 启动微前端
  async start(options = {}) {

  }

  //预加载所有应用
  async _prefetchApps() {

  }

  // 加载应用
  async _loadApp(name) {

  }

  // 激活应用
  async _activateApp(name) {

  }

  // 失活应用
  async _deactivateApp(name) {

  }

  // 手动加载应用
  async loadMicroApp(name) {

  }

  // 手动挂载应用
  async mountMicroApp(name) {

  }

  // 手动卸载应用
  async unmountMicroApp(name) {

  }

  // 获取全局状态
  getGlobalState() {

  }

  // 设置全局状态
  setGlobalState(state) {

  }

  // 订阅全局状态变化
  onGlobalStateChange(callback) {

  }

  // 获取事件总线
  getEventBus() {

  }

  // 导航到指定路径
  navigateTo(path) {

  }

  // 获取当前路径
  getCurrentPath() {

  }

  // 获取当前激活的应用
  getCurrentApp() {

  }

  // 销毁微前端
  destroy() {

  }
}

// 创建全局实例
const microFrontend = new MicroFrontend();

// 导出
if (typeof module !== "undefined" && module.exports) {
	module.exports = { MicroFrontend, microFrontend };
} else {
	window.MicroFrontend = MicroFrontend;
	window.microFrontend = microFrontend;
}
