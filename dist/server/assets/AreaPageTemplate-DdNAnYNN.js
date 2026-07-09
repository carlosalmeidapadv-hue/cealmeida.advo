import { t as PageHero } from "./PageHero-fsEOhxmR.js";
import { t as CtaBanner } from "./CtaBanner-CyQXQsGt.js";
import { t as Accordion } from "./Accordion-CnAD5x4j.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Check } from "lucide-react";
//#region src/components/site/AreaPageTemplate.tsx
var DEFAULT_STEPS = [
	{
		title: "Consulta",
		text: "Ouvimos sua situação com atenção e mapeamos o problema com clareza."
	},
	{
		title: "Estratégia",
		text: "Definimos o caminho jurídico mais adequado, com riscos e prazos realistas."
	},
	{
		title: "Execução",
		text: "Atuamos com técnica e comunicação transparente até a resolução do caso."
	}
];
function AreaPageTemplate(props) {
	const steps = props.steps ?? DEFAULT_STEPS;
	const waUrl = `https://wa.me/5543996085456?text=${encodeURIComponent(props.waMessage)}`;
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			title: props.title,
			eyebrow: "ÁREA DE ATUAÇÃO",
			crumbs: [
				{
					label: "Home",
					to: "/"
				},
				{ label: "Áreas de Atuação" },
				{ label: props.areaLabel }
			]
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section-pad",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x grid gap-10 lg:grid-cols-3",
				children: [/* @__PURE__ */ jsx("div", {
					className: "lg:col-span-2",
					children: /* @__PURE__ */ jsx("p", {
						className: "text-lg leading-relaxed",
						style: { color: "var(--text-secondary)" },
						children: props.intro
					})
				}), /* @__PURE__ */ jsxs("aside", {
					className: "rounded-sm border p-6",
					style: {
						borderColor: "var(--border-subtle)",
						background: "#1A1A1A"
					},
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "eyebrow",
							children: "Atendimento"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-3 text-sm",
							style: { color: "var(--text-secondary)" },
							children: "Jandaia do Sul/PR e Vale do Ivaí. Atendimento presencial e online."
						}),
						/* @__PURE__ */ jsx("a", {
							href: waUrl,
							target: "_top",
							rel: "noopener noreferrer",
							className: "btn-gold mt-5 w-full text-sm",
							children: "Falar com o Dr. Carlos"
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section-pad",
			style: { background: "#1A1A1A" },
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "Quando você pode precisar"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-2 max-w-3xl font-serif text-3xl md:text-4xl",
						children: "Situações em que este atendimento pode ajudar"
					}),
					/* @__PURE__ */ jsx("ul", {
						className: "mt-8 grid gap-4 md:grid-cols-2",
						children: props.situations.map((s, i) => /* @__PURE__ */ jsxs("li", {
							className: "flex items-start gap-3 rounded-sm border p-4",
							style: {
								borderColor: "var(--border-subtle)",
								background: "#0F0F0F"
							},
							children: [/* @__PURE__ */ jsx("span", {
								className: "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full",
								style: {
									background: "var(--gold)",
									color: "#0F0F0F"
								},
								children: /* @__PURE__ */ jsx(Check, { className: "h-3.5 w-3.5" })
							}), /* @__PURE__ */ jsx("span", {
								className: "text-[15px]",
								style: { color: "var(--text-primary)" },
								children: s
							})]
						}, i))
					})
				]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section-pad",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "Como trabalhamos"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-2 font-serif text-3xl md:text-4xl",
						children: "Método em três etapas"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-10 grid gap-6 md:grid-cols-3",
						children: steps.map((s, i) => /* @__PURE__ */ jsxs("div", {
							className: "rounded-sm border p-6",
							style: {
								borderColor: "var(--border-subtle)",
								background: "#1A1A1A"
							},
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "flex h-10 w-10 items-center justify-center rounded-full font-serif text-lg",
									style: {
										background: "var(--gold)",
										color: "#0F0F0F"
									},
									children: i + 1
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "mt-4 font-serif text-xl",
									children: s.title
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 text-sm",
									style: { color: "var(--text-secondary)" },
									children: s.text
								})
							]
						}, i))
					})
				]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section-pad",
			style: { background: "#1A1A1A" },
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x max-w-3xl",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "Dúvidas frequentes"
					}),
					/* @__PURE__ */ jsxs("h2", {
						className: "mt-2 font-serif text-3xl md:text-4xl",
						children: ["Perguntas sobre ", props.areaLabel]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-8",
						children: /* @__PURE__ */ jsx(Accordion, { items: props.faq })
					})
				]
			})
		}),
		/* @__PURE__ */ jsx(CtaBanner, {
			title: `Precisa de orientação em ${props.areaLabel}?`,
			text: "Converse com o Dr. Carlos e entenda como avançar no seu caso.",
			whatsappUrl: waUrl
		})
	] });
}
//#endregion
export { AreaPageTemplate as t };
