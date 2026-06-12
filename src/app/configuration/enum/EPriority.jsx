const EPriorityGetName = (id) => {
    switch (id) {
        case 1: { return "HighPriority" }
        case 0: { return "LowPriority" }
    }
}

const EPriorityGetAll = [
    { id: 1, name: "HighPriority" },
    { id: 0, name: "LowPriority" },
]

const EPriorityBg = (id) => {
    switch (id) {
        case 0: return "bg-red-100"
        case 1: return "bg-green-100"
    }
}
const EPriorityText = (id) => {
    switch (id) {
        case 0: return "text-red-400"
        case 1: return "text-green-400"
    }
}
export { EPriorityGetName, EPriorityGetAll, EPriorityBg, EPriorityText }
