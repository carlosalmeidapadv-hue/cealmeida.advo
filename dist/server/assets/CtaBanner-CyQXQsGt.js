import { Link } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
//#region src/components/site/CtaBanner.tsx
function CtaBanner({ title = "Está enfrentando um problema jurídico?", text = "Entre em contato agora e descubra como posso ajudar. A primeira conversa é sem compromisso.", whatsappUrl }) {
	return /* @__PURE__ */ jsx("section", {
		className: "section-pad",
		style: {
			background: "var(--gold)",
			color: "#0F0F0F"
		},
		children: /* @__PURE__ */ jsxs("div", {
			className: "container-x flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "max-w-2xl",
				children: [/* @__PURE__ */ jsx("h2", {
					className: "font-serif text-3xl md:text-4xl",
					children: title
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-3 text-base md:text-lg",
					children: text
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap gap-3",
				children: [/* @__PURE__ */ jsx(Link, {
					to: "/contato",
					className: "btn-dark",
					children: "Agendar Consulta"
				}), /* @__PURE__ */ jsx("a", {
					href: whatsappUrl || "https://wa.me/5543996085456?text=Ol%C3%A1+Dr.+Carlos%2C+gostaria+de+agendar+uma+consulta",
					target: "_top",
					rel: "noopener noreferrer",
					className: "btn-outline-dark",
					children: "Falar pelo WhatsApp"
				})]
			})]
		})
	});
}
//#endregion
export { CtaBanner as t };
