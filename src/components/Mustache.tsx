"use client";

import { motion, useMotionValue, useTransform, animate, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { mustachePath } from "@/lib/mustache";

const VIEWBOX_W = 1057.3;
const SVG_LEFT_X = 0;
const SVG_RIGHT_X = VIEWBOX_W - SVG_LEFT_X;
const SVG_MID_X = VIEWBOX_W / 2;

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
        const [lx, ly, rx, ry] = values as number[];
        return mustachePath((x, y) => {
            const weight = Math.pow(Math.abs(x - SVG_MID_X) / (SVG_MID_X - SVG_LEFT_X), 1.5);
            const dx = x < SVG_MID_X ? lx : rx;
            const dy = x < SVG_MID_X ? ly : ry;
            return (x + dx * weight) + " " + (y + dy * weight);
        });
    });

    const startDrag = (e: React.PointerEvent<SVGPathElement | SVGCircleElement>) => {
        const svgEl = svgRef.current;
        if (!svgEl) return;

        // Capture pointer so drag continues even if cursor leaves the element
        e.currentTarget.setPointerCapture(e.pointerId);

        // Convert client X to SVG display space using the rendered bounding rect
        const rect = svgEl.getBoundingClientRect();
        const svgScale = VIEWBOX_W / rect.width;
        const svgX = (e.clientX - rect.left) * svgScale;

        // Smooth weight: distance from midpoint, clamped 0–1
        // Points closer to an end get higher weight for that side
        const rangeL = SVG_MID_X - SVG_LEFT_X;
        const rangeR = SVG_RIGHT_X - SVG_MID_X;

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
            viewBox="0 0 1057.3 303"
            className="mt-8 w-[19.0314rem] max-w-[96vw] overflow-visible select-none md:w-[25.3752rem]"
            initial={{ filter: "drop-shadow(0px 6px 12px var(--shadow))" }}
            whileHover={{ filter: "drop-shadow(0px 14px 24px var(--shadow-strong))" }}
            transition={{ duration: 0.3 }}
        >
            <motion.g
                animate={{ y: reducedMotion ? 0 : [0, -6, 0] }}
                transition={{ duration: reducedMotion ? 0 : 4, repeat: reducedMotion ? 0 : Infinity, ease: "easeInOut" }}
            >
                <motion.path
                    d={path}
                    fill="var(--accent)"
                    stroke="none"
                    className="cursor-grab touch-none active:cursor-grabbing"
                    onPointerDown={startDrag}
                />

                {/* Left tip drag target (invisible) */}
                <motion.circle
                    cx={SVG_LEFT_X}
                    cy={110}
                    r={26}
                    fill="transparent"
                    className="cursor-grab touch-none active:cursor-grabbing"
                    style={{ x: leftX, y: leftY }}
                    onPointerDown={startDrag}
                />

                {/* Right tip drag target (invisible) */}
                <motion.circle
                    cx={SVG_RIGHT_X}
                    cy={109}
                    r={26}
                    fill="transparent"
                    className="cursor-grab touch-none active:cursor-grabbing"
                    style={{ x: rightX, y: rightY }}
                    onPointerDown={startDrag}
                />
            </motion.g>
        </motion.svg>
    );
}
