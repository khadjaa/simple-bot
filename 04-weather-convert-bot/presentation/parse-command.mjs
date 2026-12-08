// "/weather@my_bot Минск" -> {command: "/weather", args: "Минск"}
export function parseCommand(text) {
    const [head, ...rest] = text.trim().split(/\s+/);
    return {command: head.split("@")[0].toLowerCase(), args: rest.join(" ")};
}
