// Form 01-B, 100% width. Coordinates are in the shared 1000 × 303 viewBox.
const segments = [
    ["M", [0, 109.901]],
    ["C", [0, 99.01], [10, 100], [32, 100]],
    ["C", [200, 100], [218, 0.99], [360, 0.99]],
    ["C", [424, 0.99], [466, 36.634], [500, 79.208]],
    ["C", [536, 37.624], [578, 0], [641, 0]],
    ["C", [777, 0], [804, 99.01], [968, 99.01]],
    ["Q", [1000, 98.02], [1000, 108.911]],
    ["C", [976, 265.347], [698, 400], [500, 195.05]],
    ["C", [304, 398.02], [27, 272.277], [0, 109.901]],
] as const;

export function mustachePath(map: (x: number, y: number) => string = (x, y) => x + " " + y) {
    return segments.map(([command, ...points]) =>
        command + points.map(([x, y]) => map(x, y)).join(" ")
    ).join(" ") + "Z";
}
