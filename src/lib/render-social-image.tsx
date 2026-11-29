import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SOCIAL_IMAGE_SIZE } from "@/lib/social-image";
import type { SocialCard } from "@/lib/social-cards";

const ink = "#955623";
const muted = "#7a451b";
const paper = "#f5efe6";

const mustachePath = "M7695 5725 C7695 5725 7576 5835 7509 5879 C7441 5923 7367 5959 7292 5987 C7217 6015 7137 6036 7057 6048 C6978 6060 6896 6065 6816 6060 C6735 6055 6654 6040 6577 6019 C6500 5999 6423 5969 6349 5937 C6275 5905 6204 5867 6133 5829 C6061 5791 5992 5749 5922 5709 C5852 5669 5783 5626 5711 5588 C5640 5550 5569 5511 5495 5479 C5421 5448 5344 5418 5267 5398 C5189 5379 5108 5367 5027 5363 C4947 5358 4866 5367 4786 5371 C4704 5375 4608 5409 4544 5386 C4480 5363 4408 5298 4400 5236 C4392 5172 4456 5079 4495 5008 C4534 4937 4581 4871 4633 4809 C4684 4747 4742 4689 4803 4637 C4863 4583 4929 4535 4997 4492 C5065 4448 5137 4409 5209 4375 C5282 4340 5358 4310 5435 4285 C5511 4260 5589 4239 5668 4221 C5747 4205 5827 4192 5908 4184 C5988 4176 6069 4172 6150 4172 C6230 4171 6311 4175 6391 4184 C6472 4192 6552 4204 6631 4220 C6710 4236 6789 4256 6866 4281 C6942 4305 7019 4333 7093 4366 C7166 4399 7239 4435 7309 4476 C7378 4516 7447 4561 7510 4610 C7575 4658 7695 4766 7695 4766 C7695 4766 7815 4658 7880 4610 C7943 4561 8012 4516 8081 4476 C8151 4435 8224 4399 8297 4366 C8371 4333 8448 4305 8524 4281 C8601 4256 8680 4236 8759 4220 C8838 4204 8918 4192 8999 4184 C9079 4175 9160 4171 9240 4172 C9321 4172 9402 4176 9482 4184 C9563 4192 9643 4205 9722 4221 C9801 4239 9879 4260 9955 4285 C10032 4310 10108 4340 10181 4375 C10253 4409 10325 4448 10393 4492 C10461 4535 10527 4583 10587 4637 C10648 4689 10706 4747 10757 4809 C10809 4871 10856 4937 10895 5008 C10934 5079 10998 5172 10990 5236 C10982 5298 10910 5363 10846 5386 C10782 5409 10686 5375 10604 5371 C10524 5367 10443 5358 10363 5363 C10282 5367 10201 5379 10123 5398 C10046 5418 9969 5448 9895 5479 C9821 5511 9750 5550 9679 5588 C9607 5626 9538 5669 9468 5709 C9398 5749 9329 5791 9257 5829 C9186 5867 9115 5905 9041 5937 C8967 5969 8890 5999 8813 6019 C8736 6040 8655 6055 8574 6060 C8494 6065 8412 6060 8333 6048 C8253 6036 8173 6015 8098 5987 C8023 5959 7949 5923 7881 5879 C7814 5835 7695 5725 7695 5725Z";

function Mustache({ width }: { width: number }) {
    return (
        // The original tight viewBox crops the lower curves; include padding on all sides.
        <svg width={width} height={width * 240 / 740} viewBox="400 390 740 240" fill={ink}>
            <g transform="translate(0,1024) scale(0.1,-0.1)">
                <path d={mustachePath} />
            </g>
        </svg>
    );
}

function shorten(text: string, max: number) {
    const normalized = text.replace(/\s+/g, " ").trim();
    if (normalized.length <= max) return normalized;
    const excerpt = normalized.slice(0, max - 1);
    const lastSpace = excerpt.lastIndexOf(" ");
    return `${excerpt.slice(0, lastSpace > max * 0.7 ? lastSpace : excerpt.length)}…`;
}

export async function renderSocialImage(card: SocialCard) {
    const [heading, body] = await Promise.all([
        readFile(join(process.cwd(), "src/assets/fonts/dynapuff-semibold.ttf")),
        readFile(join(process.cwd(), "src/assets/fonts/fredoka-regular.ttf")),
    ]);
    const title = shorten(card.title, 110);
    const titleSize = title.length > 70 ? 47 : title.length > 38 ? 57 : title.length > 22 ? 70 : 90;

    return new ImageResponse(
        (
            <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: paper, color: ink, fontFamily: "Fredoka", padding: "46px 64px", position: "relative", overflow: "hidden" }}>
                <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
                    <path d="M-110 310C55 280 120 150 23 120C-50 98-70 222 70 241C170 255 190 345 137 409" stroke={ink} strokeWidth="30" opacity="0.045" fill="none" />
                    <path d="M-110 310C55 280 120 150 23 120C-50 98-70 222 70 241C170 255 190 345 137 409" stroke={ink} strokeWidth="1.5" opacity="0.16" fill="none" />
                    <path d="M1110-80C950 62 1060 124 1175 97C1280 72 1320 200 1168 249" stroke={ink} strokeWidth="32" opacity="0.05" fill="none" />
                    <path d="M1110-80C950 62 1060 124 1175 97C1280 72 1320 200 1168 249" stroke={ink} strokeWidth="1.5" opacity="0.18" fill="none" />
                    <path d="M770 676C830 500 1100 650 1127 478" stroke={ink} strokeWidth="1.5" opacity="0.18" fill="none" />
                </svg>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                        <Mustache width={50} />
                        <span style={{ fontFamily: "DynaPuff", fontWeight: 600, fontSize: 26, letterSpacing: -1 }}>mustacho</span>
                    </div>
                    <span style={{ color: muted, fontSize: 22 }}>{shorten(card.path, 56)}</span>
                </div>

                <div style={{ display: "flex", flex: 1, alignItems: "center", position: "relative" }}>
                    <div style={{ display: "flex", flexDirection: "column", width: 770, paddingBottom: 8 }}>
                        <span style={{ fontSize: 17, letterSpacing: 3, color: muted, marginBottom: 22 }}>{shorten(card.label, 58)}</span>
                        <div style={{ display: "flex", fontFamily: "DynaPuff", fontSize: titleSize, fontWeight: 600, letterSpacing: -3, lineHeight: 1.12, maxWidth: 770, overflowWrap: "anywhere" }}>{title}</div>
                        <div style={{ display: "flex", fontSize: 27, lineHeight: 1.4, color: muted, marginTop: 24, maxWidth: 690, whiteSpace: "pre-wrap" }}>{shorten(card.description, title.length > 70 ? 130 : 175)}</div>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", position: "absolute", right: -12, top: 90, width: 270, height: 270, border: "1px solid #d7bfa8", borderRadius: "50%", background: "#ede4d8", transform: "rotate(-12deg)" }}>
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 240, height: 240, border: "1px dashed #c8a98d", borderRadius: "50%" }}>
                            <Mustache width={210} />
                        </div>
                        <div style={{ display: "flex", position: "absolute", bottom: 10, right: -4, alignItems: "center", justifyContent: "center", background: ink, color: paper, border: `6px solid ${paper}`, borderRadius: 24, width: 90, height: 80, fontSize: 34, fontFamily: "DynaPuff", fontWeight: 600, transform: "rotate(20deg)" }}>{card.symbol}</div>
                    </div>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #d7bfa8", paddingTop: 22, fontSize: 21 }}>
                    <span style={{ color: muted }}>{shorten(card.detail, 75)}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 23 }}>
                        <span>mustacho.dev</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke={ink} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 19L19 5M5 5H19V19" />
                        </svg>
                    </div>
                </div>
            </div>
        ),
        {
            ...SOCIAL_IMAGE_SIZE,
            fonts: [
                { name: "DynaPuff", data: heading, weight: 600, style: "normal" },
                { name: "Fredoka", data: body, weight: 400, style: "normal" },
            ],
        },
    );
}
