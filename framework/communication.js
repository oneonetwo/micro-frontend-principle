class GlobalState {

}


class EventBus {

}


class CommunicationManager {

}

// 导出
if(typeof module !== 'undefined' && module.exports) {
    module.exports = { GlobalState, EventBus, CommunicationManager }
} else {
    window.GlobalState = GlobalState
    window.EventBus = EventBus
    window.CommunicationManager = CommunicationManager
}
