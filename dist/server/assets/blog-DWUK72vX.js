import { t as PageHero } from "./PageHero-fsEOhxmR.js";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, Clock } from "lucide-react";
//#region src/routes/blog.tsx?tsr-split=component
function BlogPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageHero, {
		title: "Blog Jurídico",
		eyebrow: "CONTEÚDO",
		crumbs: [{
			label: "Home",
			to: "/"
		}, { label: "Blog" }]
	}), /* @__PURE__ */ jsx("section", {
		className: "section-pad",
		children: /* @__PURE__ */ jsxs("div", {
			className: "container-x grid gap-10 lg:grid-cols-4",
			children: [/* @__PURE__ */ jsx("div", {
				className: "lg:col-span-3",
				children: /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col items-center rounded-sm border py-20 text-center",
					style: {
						borderColor: "var(--border-subtle)",
						background: "#1A1A1A"
					},
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "flex h-16 w-16 items-center justify-center rounded-full",
							style: {
								background: "rgba(201,168,76,0.12)",
								color: "var(--gold)"
							},
							children: /* @__PURE__ */ jsx(Clock, { className: "h-7 w-7" })
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "mt-6 font-serif text-3xl",
							children: "Em breve novos artigos"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3 max-w-md text-sm",
							style: { color: "var(--text-secondary)" },
							children: "Estamos preparando conteúdos jurídicos para você. Volte em breve!"
						}),
						/* @__PURE__ */ jsxs(Link, {
							to: "/contato",
							className: "btn-outline-gold mt-6",
							children: ["Falar com o Dr. Carlos ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
						})
					]
				})
			}), /* @__PURE__ */ jsxs("aside", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "rounded-sm border p-6",
						style: {
							borderColor: "var(--border-subtle)",
							background: "#1A1A1A"
						},
						children: [/* @__PURE__ */ jsx("div", {
							className: "eyebrow",
							children: "Categorias"
						}), /* @__PURE__ */ jsxs("ul", {
							className: "mt-4 space-y-2 text-sm",
							style: { color: "var(--text-secondary)" },
							children: [
								/* @__PURE__ */ jsx("li", { children: "Direito Civil" }),
								/* @__PURE__ */ jsx("li", { children: "Direito Trabalhista" }),
								/* @__PURE__ */ jsx("li", { children: "Agronegócio" }),
								/* @__PURE__ */ jsx("li", { children: "Consultoria Empresarial" }),
								/* @__PURE__ */ jsx("li", { children: "Mediação e Arbitragem" })
							]
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "rounded-sm border p-6",
						style: {
							borderColor: "var(--border-subtle)",
							background: "#1A1A1A"
						},
						children: [/* @__PURE__ */ jsx("div", {
							className: "eyebrow",
							children: "Artigos recentes"
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-3 text-sm",
							style: { color: "var(--text-secondary)" },
							children: "Nenhum artigo publicado ainda."
						})]
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "rounded-sm border p-6",
						style: {
							borderColor: "var(--gold)",
							background: "#0F0F0F"
						},
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "eyebrow",
								children: "Precisa de ajuda?"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-3 text-sm",
								style: { color: "var(--text-secondary)" },
								children: "Agende uma conversa com o Dr. Carlos e receba orientação sobre seu caso."
							}),
							/* @__PURE__ */ jsx(Link, {
								to: "/contato",
								className: "btn-gold mt-4 w-full text-sm",
								children: "Entrar em contato"
							})
						]
					})
				]
			})]
		})
	})] });
}
//#endregion
export { BlogPage as component };
