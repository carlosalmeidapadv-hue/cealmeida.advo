import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ChevronRight } from "lucide-react";
//#region src/components/site/PageHero.tsx
function PageHero({ title, eyebrow, crumbs }) {
	return /* @__PURE__ */ jsxs("section", {
		className: "relative pt-32 pb-16 md:pt-40 md:pb-20",
		style: {
			background: "linear-gradient(180deg, #0A0A0A 0%, #0F0F0F 60%, #0F0F0F 100%)",
			borderBottom: "1px solid var(--border-subtle)"
		},
		children: [/* @__PURE__ */ jsx("div", {
			"aria-hidden": true,
			className: "pointer-events-none absolute inset-0 opacity-[0.07]",
			style: { backgroundImage: "radial-gradient(circle at 20% 30%, var(--gold), transparent 50%), radial-gradient(circle at 80% 70%, var(--gold), transparent 45%)" }
		}), /* @__PURE__ */ jsxs("div", {
			className: "container-x relative",
			children: [
				/* @__PURE__ */ jsx("nav", {
					className: "flex items-center gap-1 text-xs",
					style: { color: "var(--text-secondary)" },
					children: crumbs.map((c, i) => /* @__PURE__ */ jsxs("span", {
						className: "flex items-center gap-1",
						children: [c.to ? /* @__PURE__ */ jsx(Link, {
							to: c.to,
							className: "hover:text-[var(--gold)]",
							children: c.label
						}) : /* @__PURE__ */ jsx("span", {
							style: { color: "var(--gold)" },
							children: c.label
						}), i < crumbs.length - 1 && /* @__PURE__ */ jsx(ChevronRight, { className: "h-3 w-3" })]
					}, i))
				}),
				eyebrow && /* @__PURE__ */ jsx("div", {
					className: "eyebrow mt-6",
					children: eyebrow
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "mt-3 max-w-3xl font-serif text-4xl md:text-5xl lg:text-6xl",
					children: title
				})
			]
		})]
	});
}
//#endregion
export { PageHero as t };
