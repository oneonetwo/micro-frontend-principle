const AppStatus = {

}

class LifecycleManager {

}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { LifecycleManager, AppStatus}
} else {
    window.LifecycleManager = LifecycleManager
    window.AppStatus = AppStatus
}