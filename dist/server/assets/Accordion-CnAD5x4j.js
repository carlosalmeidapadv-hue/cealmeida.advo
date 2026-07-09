import { useState } from "react";
import { jsx, jsxs } from "react/jsx-runtime";
import { Minus, Plus } from "lucide-react";
//#region src/components/site/Accordion.tsx
function Accordion({ items }) {
	const [open, setOpen] = useState(0);
	return /* @__PURE__ */ jsx("div", {
		className: "divide-y",
		style: { borderColor: "var(--border-subtle)" },
		children: items.map((it, i) => {
			const isOpen = open === i;
			return /* @__PURE__ */ jsxs("div", {
				style: { borderColor: "var(--border-subtle)" },
				className: "border-b",
				children: [/* @__PURE__ */ jsxs("button", {
					onClick: () => setOpen(isOpen ? null : i),
					className: "flex w-full items-center justify-between gap-4 py-5 text-left",
					children: [/* @__PURE__ */ jsx("span", {
						className: "font-serif text-lg md:text-xl",
						style: { color: "var(--text-primary)" },
						children: it.q
					}), /* @__PURE__ */ jsx("span", {
						className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border",
						style: {
							borderColor: "var(--gold)",
							color: "var(--gold)"
						},
						children: isOpen ? /* @__PURE__ */ jsx(Minus, { className: "h-4 w-4" }) : /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" })
					})]
				}), isOpen && /* @__PURE__ */ jsx("div", {
					className: "pb-6 pr-12 text-[15px]",
					style: { color: "var(--text-secondary)" },
					children: it.a
				})]
			}, i);
		})
	});
}
//#endregion
export { Accordion as t };
