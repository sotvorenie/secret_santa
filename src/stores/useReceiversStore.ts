import {defineStore} from "pinia";
import {ref} from "vue";

const useReceiversStore = defineStore('receiversStore', () => {
    const isSaveReceivers = ref<boolean>(false)

    return {
        isSaveReceivers,
    }
})

export default useReceiversStore;