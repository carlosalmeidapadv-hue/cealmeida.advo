import { t as PageHero } from "./PageHero-fsEOhxmR.js";
import { t as CtaBanner } from "./CtaBanner-CyQXQsGt.js";
import { t as dr_carlos_png_asset_default } from "./dr-carlos.png.asset-Bj7FPPbF.js";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Award, BookOpen, GraduationCap, MapPin, Scale, ShieldCheck } from "lucide-react";
//#region src/routes/sobre.tsx?tsr-split=component
var TIMELINE = [
	{
		icon: GraduationCap,
		title: "Graduação em Direito",
		text: "Formação em [Instituição a preencher]."
	},
	{
		icon: BookOpen,
		title: "Pós-graduação em Direito Civil e Processual Civil",
		text: "Aprofundamento em litígios cíveis e processo."
	},
	{
		icon: BookOpen,
		title: "Pós-graduação em Direito Trabalhista",
		text: "Atuação estratégica em ações trabalhistas."
	},
	{
		icon: BookOpen,
		title: "Pós-graduação em Direito do Agronegócio",
		text: "Consultoria e contencioso para o produtor rural."
	},
	{
		icon: Award,
		title: "Atuação em Jandaia do Sul/PR",
		text: "Escritório com foco na região do Vale do Ivaí."
	}
];
var VALUES = [
	{
		icon: Scale,
		title: "Ética",
		text: "Conduta responsável, transparente e alinhada aos princípios da advocacia."
	},
	{
		icon: ShieldCheck,
		title: "Técnica",
		text: "Estudo constante, estratégia jurídica e cuidado com cada detalhe processual."
	},
	{
		icon: MapPin,
		title: "Comprometimento",
		text: "Dedicação integral à causa do cliente, do primeiro contato à resolução."
	}
];
function SobrePage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			title: "Dr. Carlos Eduardo Almeida — Advogado em Jandaia do Sul/PR",
			eyebrow: "SOBRE O ADVOGADO",
			crumbs: [{
				label: "Home",
				to: "/"
			}, { label: "Sobre" }]
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section-pad",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x grid items-start gap-12 lg:grid-cols-5",
				children: [/* @__PURE__ */ jsx("div", {
					className: "lg:col-span-2",
					children: /* @__PURE__ */ jsx("div", {
						className: "aspect-[4/5] w-full rounded-sm border-2",
						style: {
							borderColor: "var(--gold)",
							backgroundImage: `url('${dr_carlos_png_asset_default.url}')`,
							backgroundSize: "cover",
							backgroundPosition: "center"
						},
						"aria-label": "Foto profissional do Dr. Carlos Eduardo Almeida"
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-3",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "font-serif text-4xl",
							children: "Dr. Carlos Eduardo Almeida"
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-2 text-sm font-semibold",
							style: { color: "var(--gold)" },
							children: "OAB/RJ 256.624"
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-5 text-[15px] leading-relaxed",
							style: { color: "var(--text-secondary)" },
							children: "Bacharel em Direito, com três pós-graduações complementares — Direito Civil e Processual Civil, Direito Trabalhista e Direito do Agronegócio —, o Dr. Carlos dedica sua atuação à defesa técnica de pessoas físicas, trabalhadores, produtores rurais e pequenas empresas do Norte do Paraná."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 text-[15px] leading-relaxed",
							style: { color: "var(--text-secondary)" },
							children: "O escritório atua em Jandaia do Sul/PR e comarcas vizinhas do Vale do Ivaí — Apucarana, Mandaguari e Marialva —, com filosofia de trabalho pautada em comunicação clara, atenção individualizada e conduta ética."
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-4 text-[15px] leading-relaxed",
							style: { color: "var(--text-secondary)" },
							children: "Cada caso é conduzido pessoalmente pelo Dr. Carlos, do primeiro contato à conclusão do processo, sem transferência a terceiros."
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section-pad",
			style: { background: "#1A1A1A" },
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x max-w-4xl",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "FORMAÇÃO E TRAJETÓRIA"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-serif text-4xl",
						children: "Marcos acadêmicos e profissionais"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-10 space-y-6",
						children: TIMELINE.map((t, i) => {
							const Icon = t.icon;
							return /* @__PURE__ */ jsxs("div", {
								className: "flex gap-5",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex flex-col items-center",
									children: [/* @__PURE__ */ jsx("div", {
										className: "flex h-11 w-11 items-center justify-center rounded-full border-2",
										style: {
											borderColor: "var(--gold)",
											color: "var(--gold)",
											background: "#0F0F0F"
										},
										children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5" })
									}), i < TIMELINE.length - 1 && /* @__PURE__ */ jsx("div", {
										className: "w-px flex-1",
										style: { background: "var(--border-subtle)" }
									})]
								}), /* @__PURE__ */ jsxs("div", {
									className: "pb-6",
									children: [/* @__PURE__ */ jsx("h3", {
										className: "font-serif text-xl",
										children: t.title
									}), /* @__PURE__ */ jsx("p", {
										className: "mt-1 text-sm",
										style: { color: "var(--text-secondary)" },
										children: t.text
									})]
								})]
							}, i);
						})
					})
				]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section-pad",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-center",
					children: [/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "VALORES"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-serif text-4xl",
						children: "Princípios que guiam o atendimento"
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-12 grid gap-6 md:grid-cols-3",
					children: VALUES.map((v) => {
						const Icon = v.icon;
						return /* @__PURE__ */ jsxs("div", {
							className: "rounded-sm border p-7 text-center",
							style: {
								borderColor: "var(--border-subtle)",
								background: "#1A1A1A"
							},
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "mx-auto flex h-12 w-12 items-center justify-center rounded-sm",
									style: {
										background: "rgba(201,168,76,0.12)",
										color: "var(--gold)"
									},
									children: /* @__PURE__ */ jsx(Icon, { className: "h-6 w-6" })
								}),
								/* @__PURE__ */ jsx("h3", {
									className: "mt-5 font-serif text-xl",
									children: v.title
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 text-sm",
									style: { color: "var(--text-secondary)" },
									children: v.text
								})
							]
						}, v.title);
					})
				})]
			})
		}),
		/* @__PURE__ */ jsx(CtaBanner, {
			title: "Agende uma conversa sem compromisso",
			text: "Explique sua situação e receba uma avaliação inicial do Dr. Carlos."
		})
	] });
}
//#endregion
export { SobrePage as component };
