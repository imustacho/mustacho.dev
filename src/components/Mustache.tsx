"use client";

import { motion, useMotionValue, useTransform, animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

// v3 logo (2026-11-29): symmetric mustache, no tip dots.
// Original SVG coordinate space (before scale(0.1,-0.1) + translate)
// Points are in the 10x scaled system that gets rendered via transform
const POINTS = [
    { type: "M", x: 7695, y: 5725 },
    { type: "C", x1: 7695, y1: 5725, x2: 7576, y2: 5835, x: 7509, y: 5879 },
    { type: "C", x1: 7441, y1: 5923, x2: 7367, y2: 5959, x: 7292, y: 5987 },
    { type: "C", x1: 7217, y1: 6015, x2: 7137, y2: 6036, x: 7057, y: 6048 },
    { type: "C", x1: 6978, y1: 6060, x2: 6896, y2: 6065, x: 6816, y: 6060 },
    { type: "C", x1: 6735, y1: 6055, x2: 6654, y2: 6040, x: 6577, y: 6019 },
    { type: "C", x1: 6500, y1: 5999, x2: 6423, y2: 5969, x: 6349, y: 5937 },
    { type: "C", x1: 6275, y1: 5905, x2: 6204, y2: 5867, x: 6133, y: 5829 },
    { type: "C", x1: 6061, y1: 5791, x2: 5992, y2: 5749, x: 5922, y: 5709 },
    { type: "C", x1: 5852, y1: 5669, x2: 5783, y2: 5626, x: 5711, y: 5588 },
    { type: "C", x1: 5640, y1: 5550, x2: 5569, y2: 5511, x: 5495, y: 5479 },
    { type: "C", x1: 5421, y1: 5448, x2: 5344, y2: 5418, x: 5267, y: 5398 },
    { type: "C", x1: 5189, y1: 5379, x2: 5108, y2: 5367, x: 5027, y: 5363 },
    { type: "C", x1: 4947, y1: 5358, x2: 4866, y2: 5367, x: 4786, y: 5371 },
    { type: "C", x1: 4704, y1: 5375, x2: 4608, y2: 5409, x: 4544, y: 5386 },
    { type: "C", x1: 4480, y1: 5363, x2: 4408, y2: 5298, x: 4400, y: 5236 },
    { type: "C", x1: 4392, y1: 5172, x2: 4456, y2: 5079, x: 4495, y: 5008 },
    { type: "C", x1: 4534, y1: 4937, x2: 4581, y2: 4871, x: 4633, y: 4809 },
    { type: "C", x1: 4684, y1: 4747, x2: 4742, y2: 4689, x: 4803, y: 4637 },
    { type: "C", x1: 4863, y1: 4583, x2: 4929, y2: 4535, x: 4997, y: 4492 },
    { type: "C", x1: 5065, y1: 4448, x2: 5137, y2: 4409, x: 5209, y: 4375 },
    { type: "C", x1: 5282, y1: 4340, x2: 5358, y2: 4310, x: 5435, y: 4285 },
    { type: "C", x1: 5511, y1: 4260, x2: 5589, y2: 4239, x: 5668, y: 4221 },
    { type: "C", x1: 5747, y1: 4205, x2: 5827, y2: 4192, x: 5908, y: 4184 },
    { type: "C", x1: 5988, y1: 4176, x2: 6069, y2: 4172, x: 6150, y: 4172 },
    { type: "C", x1: 6230, y1: 4171, x2: 6311, y2: 4175, x: 6391, y: 4184 },
    { type: "C", x1: 6472, y1: 4192, x2: 6552, y2: 4204, x: 6631, y: 4220 },
    { type: "C", x1: 6710, y1: 4236, x2: 6789, y2: 4256, x: 6866, y: 4281 },
    { type: "C", x1: 6942, y1: 4305, x2: 7019, y2: 4333, x: 7093, y: 4366 },
    { type: "C", x1: 7166, y1: 4399, x2: 7239, y2: 4435, x: 7309, y: 4476 },
    { type: "C", x1: 7378, y1: 4516, x2: 7447, y2: 4561, x: 7510, y: 4610 },
    { type: "C", x1: 7575, y1: 4658, x2: 7695, y2: 4766, x: 7695, y: 4766 },
    { type: "C", x1: 7695, y1: 4766, x2: 7815, y2: 4658, x: 7880, y: 4610 },
    { type: "C", x1: 7943, y1: 4561, x2: 8012, y2: 4516, x: 8081, y: 4476 },
    { type: "C", x1: 8151, y1: 4435, x2: 8224, y2: 4399, x: 8297, y: 4366 },
    { type: "C", x1: 8371, y1: 4333, x2: 8448, y2: 4305, x: 8524, y: 4281 },
    { type: "C", x1: 8601, y1: 4256, x2: 8680, y2: 4236, x: 8759, y: 4220 },
    { type: "C", x1: 8838, y1: 4204, x2: 8918, y2: 4192, x: 8999, y: 4184 },
    { type: "C", x1: 9079, y1: 4175, x2: 9160, y2: 4171, x: 9240, y: 4172 },
    { type: "C", x1: 9321, y1: 4172, x2: 9402, y2: 4176, x: 9482, y: 4184 },
    { type: "C", x1: 9563, y1: 4192, x2: 9643, y2: 4205, x: 9722, y: 4221 },
    { type: "C", x1: 9801, y1: 4239, x2: 9879, y2: 4260, x: 9955, y: 4285 },
    { type: "C", x1: 10032, y1: 4310, x2: 10108, y2: 4340, x: 10181, y: 4375 },
    { type: "C", x1: 10253, y1: 4409, x2: 10325, y2: 4448, x: 10393, y: 4492 },
    { type: "C", x1: 10461, y1: 4535, x2: 10527, y2: 4583, x: 10587, y: 4637 },
    { type: "C", x1: 10648, y1: 4689, x2: 10706, y2: 4747, x: 10757, y: 4809 },
    { type: "C", x1: 10809, y1: 4871, x2: 10856, y2: 4937, x: 10895, y: 5008 },
    { type: "C", x1: 10934, y1: 5079, x2: 10998, y2: 5172, x: 10990, y: 5236 },
    { type: "C", x1: 10982, y1: 5298, x2: 10910, y2: 5363, x: 10846, y: 5386 },
    { type: "C", x1: 10782, y1: 5409, x2: 10686, y2: 5375, x: 10604, y: 5371 },
    { type: "C", x1: 10524, y1: 5367, x2: 10443, y2: 5358, x: 10363, y: 5363 },
    { type: "C", x1: 10282, y1: 5367, x2: 10201, y2: 5379, x: 10123, y: 5398 },
    { type: "C", x1: 10046, y1: 5418, x2: 9969, y2: 5448, x: 9895, y: 5479 },
    { type: "C", x1: 9821, y1: 5511, x2: 9750, y2: 5550, x: 9679, y: 5588 },
    { type: "C", x1: 9607, y1: 5626, x2: 9538, y2: 5669, x: 9468, y: 5709 },
    { type: "C", x1: 9398, y1: 5749, x2: 9329, y2: 5791, x: 9257, y: 5829 },
    { type: "C", x1: 9186, y1: 5867, x2: 9115, y2: 5905, x: 9041, y: 5937 },
    { type: "C", x1: 8967, y1: 5969, x2: 8890, y2: 5999, x: 8813, y: 6019 },
    { type: "C", x1: 8736, y1: 6040, x2: 8655, y2: 6055, x: 8574, y: 6060 },
    { type: "C", x1: 8494, y1: 6065, x2: 8412, y2: 6060, x: 8333, y: 6048 },
    { type: "C", x1: 8253, y1: 6036, x2: 8173, y2: 6015, x: 8098, y: 5987 },
    { type: "C", x1: 8023, y1: 5959, x2: 7949, y2: 5923, x: 7881, y: 5879 },
    { type: "C", x1: 7814, y1: 5835, x2: 7695, y2: 5725, x: 7695, y: 5725 }
] as const;

// ViewBox: "420 412 700 200"
// SVG display space (after scale 0.1,-0.1 + translate 0,1024):
//   x_display = raw_x * 0.1
//   y_display = 1024 - raw_y * 0.1
// Left tip:  x=440, y=500.4  (raw 4400, 5236)
// Right tip: x=1099, y=500.4 (raw 10990, 5236)
// Mid X in display space: ~770

const VIEWBOX_W = 700;
const SVG_LEFT_X = 440;   // left circle cx in SVG display units
const SVG_RIGHT_X = 1099; // right circle cx in SVG display units
const SVG_MID_X = (SVG_LEFT_X + SVG_RIGHT_X) / 2; // ~769.5

// Spring config for snap-back
const SPRING = { type: "spring" as const, stiffness: 420, damping: 18 };

export default function Mustache() {
    const reducedMotion = useReducedMotion();
    const svgRef = useRef<SVGSVGElement | null>(null);

    const leftX = useMotionValue(0);
    const leftY = useMotionValue(0);
    const rightX = useMotionValue(0);
    const rightY = useMotionValue(0);

    const dragInfo = useRef({
        isDragging: false,
        /** 0–1: how much the left side is influenced */
        wL: 0,
        /** 0–1: how much the right side is influenced */
        wR: 0,
        startClientX: 0,
        startClientY: 0,
        startLX: 0,
        startLY: 0,
        startRX: 0,
        startRY: 0,
    });

    const path = useTransform([leftX, leftY, rightX, rightY], (values) => {
        const [lxVal, lyVal, rxVal, ryVal] = values as number[];

        // Scale pixel offsets into the raw coordinate space (10× scale, Y flipped)
        const ldx = lxVal * 10;
        const ldy = -lyVal * 10;
        const rdx = rxVal * 10;
        const rdy = -ryVal * 10;

        const warpPoint = (x: number, y: number) => {
            const MID_X = 7695;
            const LEFT_EDGE = 4400;
            const RIGHT_EDGE = 10990;

            let wL = 0;
            if (x <= LEFT_EDGE) {
                wL = 1;
            } else if (x < MID_X) {
                const t = (MID_X - x) / (MID_X - LEFT_EDGE);
                wL = Math.pow(t, 1.5); // softer falloff
            }

            let wR = 0;
            if (x >= RIGHT_EDGE) {
                wR = 1;
            } else if (x > MID_X) {
                const t = (x - MID_X) / (RIGHT_EDGE - MID_X);
                wR = Math.pow(t, 1.5);
            }

            return {
                x: x + ldx * wL + rdx * wR,
                y: y + ldy * wL + rdy * wR,
            };
        };

        let pathString = "";

        for (const p of POINTS) {
            if (p.type === "M") {
                const pt = warpPoint(p.x, p.y);
                pathString += `M ${pt.x} ${pt.y} `;
            } else {
                const pt1 = warpPoint(p.x1, p.y1);
                const pt2 = warpPoint(p.x2, p.y2);
                const pt = warpPoint(p.x, p.y);
                pathString += `C ${pt1.x} ${pt1.y}, ${pt2.x} ${pt2.y}, ${pt.x} ${pt.y} `;
            }
        }

        pathString += "Z";
        return pathString;
    });

    const startDrag = (e: React.PointerEvent<SVGPathElement | SVGCircleElement>) => {
        const svgEl = svgRef.current;
        if (!svgEl) return;

        // Capture pointer so drag continues even if cursor leaves the element
        e.currentTarget.setPointerCapture(e.pointerId);

        // Convert client X to SVG display space using the rendered bounding rect
        const rect = svgEl.getBoundingClientRect();
        // ViewBox starts at x=420, width=700 → scale factor
        const svgScale = VIEWBOX_W / rect.width;
        const svgX = (e.clientX - rect.left) * svgScale + 420;

        // Smooth weight: distance from midpoint, clamped 0–1
        // Points closer to an end get higher weight for that side
        const rangeL = SVG_MID_X - SVG_LEFT_X;   // ~329.5
        const rangeR = SVG_RIGHT_X - SVG_MID_X;  // ~329.5

        let wL = 0;
        let wR = 0;

        if (svgX <= SVG_MID_X) {
            // Left half: left weight goes 0→1 as x approaches left tip
            wL = Math.min(1, (SVG_MID_X - svgX) / rangeL);
            wR = 0;
        } else {
            // Right half
            wR = Math.min(1, (svgX - SVG_MID_X) / rangeR);
            wL = 0;
        }

        dragInfo.current = {
            isDragging: true,
            wL,
            wR,
            startClientX: e.clientX,
            startClientY: e.clientY,
            startLX: leftX.get(),
            startLY: leftY.get(),
            startRX: rightX.get(),
            startRY: rightY.get(),
        };
    };

    useEffect(() => {
        const handleMove = (e: PointerEvent) => {
            const info = dragInfo.current;
            if (!info.isDragging) return;

            const svgEl = svgRef.current;
            if (!svgEl) return;

            const rect = svgEl.getBoundingClientRect();
            // Pixel offset mapped to SVG display units
            const scale = VIEWBOX_W / rect.width;

            const dx = (e.clientX - info.startClientX) * scale;
            const dy = (e.clientY - info.startClientY) * scale;

            leftX.set(info.startLX + dx * info.wL);
            leftY.set(info.startLY + dy * info.wL);
            rightX.set(info.startRX + dx * info.wR);
            rightY.set(info.startRY + dy * info.wR);
        };

        const handleUp = () => {
            if (!dragInfo.current.isDragging) return;
            dragInfo.current.isDragging = false;

            animate(leftX, 0, SPRING);
            animate(leftY, 0, SPRING);
            animate(rightX, 0, SPRING);
            animate(rightY, 0, SPRING);
        };

        window.addEventListener("pointermove", handleMove);
        window.addEventListener("pointerup", handleUp);
        window.addEventListener("pointercancel", handleUp);

        return () => {
            window.removeEventListener("pointermove", handleMove);
            window.removeEventListener("pointerup", handleUp);
            window.removeEventListener("pointercancel", handleUp);
        };
    }, [leftX, leftY, rightX, rightY]);

    return (
        <motion.svg
            ref={svgRef}
            viewBox="420 412 700 200"
            className="mt-8 w-72 overflow-visible select-none md:w-96"
            initial={{ filter: "drop-shadow(0px 6px 12px var(--shadow))" }}
            whileHover={{ filter: "drop-shadow(0px 14px 24px var(--shadow-strong))" }}
            transition={{ duration: 0.3 }}
        >
            <motion.g
                animate={{ y: reducedMotion ? 0 : [0, -6, 0] }}
                transition={{ duration: reducedMotion ? 0 : 4, repeat: reducedMotion ? 0 : Infinity, ease: "easeInOut" }}
            >
                <g transform="translate(0,1024) scale(0.1,-0.1)">
                    <motion.path
                        d={path}
                        fill="var(--accent)"
                        stroke="none"
                        className="cursor-grab touch-none active:cursor-grabbing"
                        onPointerDown={startDrag}
                    />
                </g>

                {/* Left tip drag target (invisible) */}
                <motion.circle
                    cx={SVG_LEFT_X}
                    cy={500.4}
                    r={18}
                    fill="transparent"
                    className="cursor-grab touch-none active:cursor-grabbing"
                    style={{ x: leftX, y: leftY }}
                    onPointerDown={startDrag}
                />

                {/* Right tip drag target (invisible) */}
                <motion.circle
                    cx={SVG_RIGHT_X}
                    cy={500.4}
                    r={18}
                    fill="transparent"
                    className="cursor-grab touch-none active:cursor-grabbing"
                    style={{ x: rightX, y: rightY }}
                    onPointerDown={startDrag}
                />
            </motion.g>
        </motion.svg>
    );
}
