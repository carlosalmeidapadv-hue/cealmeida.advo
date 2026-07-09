import { t as legal_hero_bg_jpg_asset_default } from "./legal-hero-bg.jpg.asset-DUbn-6rm.js";
import { t as CtaBanner } from "./CtaBanner-CyQXQsGt.js";
import { t as Accordion } from "./Accordion-CnAD5x4j.js";
import { t as dr_carlos_png_asset_default } from "./dr-carlos.png.asset-Bj7FPPbF.js";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, BookOpen, Briefcase, Building2, Clock, FileText, GraduationCap, Handshake, Mail, Map, MapPin, MessageCircle, Phone, Scale, Sprout, UserCheck } from "lucide-react";
//#region src/routes/index.tsx?tsr-split=component
var AREAS = [
	{
		icon: Scale,
		title: "Direito Civil",
		text: "Divórcio, inventário, cobrança de dívidas, indenizações e revisão de contratos. Proteção do seu patrimônio e dos seus direitos.",
		to: "/direito-civil"
	},
	{
		icon: FileText,
		title: "Direito Processual Civil",
		text: "Representação estratégica em ações cíveis, recursos, execuções e defesa em processos judiciais.",
		to: "/processual-civil"
	},
	{
		icon: Briefcase,
		title: "Direito Trabalhista",
		text: "Demissão sem justa causa, horas extras, rescisão, assédio moral e defesa de empresas em ações trabalhistas.",
		to: "/direito-trabalhista"
	},
	{
		icon: Sprout,
		title: "Direito do Agronegócio",
		text: "Contratos rurais, arrendamento, financiamentos, regularização de terras e proteção jurídica para o produtor rural.",
		to: "/agronegocio"
	},
	{
		icon: Building2,
		title: "Consultoria Empresarial",
		text: "Prevenção de conflitos, contratos empresariais, análise de riscos e orientação jurídica para negócios de todos os portes.",
		to: "/consultoria-empresarial"
	},
	{
		icon: Handshake,
		title: "Direito do Consumidor",
		text: "Produto com defeito, cobrança indevida, negativação indevida, direito de arrependimento e práticas abusivas de bancos, lojas e prestadores.",
		to: "/mediacao-arbitragem"
	}
];
var DIFFERENTIALS = [
	{
		icon: UserCheck,
		title: "Atendimento direto com o advogado",
		text: "Do primeiro contato à audiência, quem conduz o caso é o Dr. Carlos — sem transferência para estagiários ou terceiros."
	},
	{
		icon: Map,
		title: "Atuação regional no Vale do Ivaí",
		text: "Escritório físico em Jandaia do Sul/PR, com atendimento nas comarcas de Jandaia do Sul, Apucarana, Mandaguari e Marialva."
	},
	{
		icon: BookOpen,
		title: "Três pós-graduações complementares",
		text: "Formação específica em Direito Civil e Processual Civil, Direito Trabalhista e Direito do Agronegócio, alinhada às demandas da região."
	},
	{
		icon: Clock,
		title: "Retorno em até 24 horas úteis",
		text: "Compromisso de retorno rápido a mensagens de WhatsApp e e-mail nos dias úteis, com acompanhamento das movimentações do processo."
	}
];
var FAQ = [
	{
		q: "Quais documentos preciso levar para a primeira consulta?",
		a: "Isso varia conforme o caso, mas em geral são solicitados documentos pessoais e qualquer material relacionado ao assunto (contratos, notificações, comprovantes). Na marcação do atendimento, você recebe uma orientação específica sobre o que trazer."
	},
	{
		q: "É possível fazer todo o atendimento online?",
		a: "Sim. Grande parte do atendimento pode ser feita por videochamada ou telefone, com o mesmo cuidado e sigilo de um atendimento presencial, ideal para quem não está na região de Jandaia do Sul."
	},
	{
		q: "O escritório atende casos de urgência?",
		a: "Sim. Situações que exigem prazos curtos ou medidas urgentes são priorizadas assim que identificadas, e o contato inicial pode ser feito diretamente pelo WhatsApp."
	},
	{
		q: "Minhas informações e meu caso ficam em sigilo?",
		a: "Sim. Todo atendimento é protegido pelo sigilo profissional da advocacia, e nenhuma informação sobre seu caso é compartilhada sem sua autorização."
	},
	{
		q: "Existe algum custo para a primeira conversa?",
		a: "As condições da consulta inicial são informadas já no primeiro contato, sem surpresas. Qualquer valor de honorários só é definido após entender o seu caso."
	}
];
function Index() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx("section", {
			className: "relative flex min-h-screen items-center",
			style: {
				backgroundImage: `linear-gradient(180deg, rgba(15,15,15,0.78) 0%, rgba(15,15,15,0.70) 40%, rgba(15,15,15,0.88) 100%), url('${legal_hero_bg_jpg_asset_default.url}')`,
				backgroundSize: "cover",
				backgroundPosition: "center"
			},
			children: /* @__PURE__ */ jsx("div", {
				className: "container-x relative py-24 text-center",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-4xl fade-in",
					children: [
						/* @__PURE__ */ jsx("div", { className: "eyebrow h-6" }),
						/* @__PURE__ */ jsxs("h1", {
							className: "mt-6 font-serif text-4xl leading-[1.1] md:text-6xl lg:text-7xl",
							children: [
								"Seu problema tem",
								/* @__PURE__ */ jsx("br", {}),
								/* @__PURE__ */ jsx("span", {
									style: { color: "var(--gold)" },
									children: "solução jurídica."
								})
							]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mx-auto mt-6 max-w-2xl text-base md:text-lg",
							style: { color: "var(--text-secondary)" },
							children: "Assessoria jurídica especializada em Jandaia do Sul e região Norte do Paraná. Atendimento presencial e online, com compromisso real com os seus direitos."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-8 flex flex-wrap justify-center gap-3",
							children: [/* @__PURE__ */ jsx(Link, {
								to: "/contato",
								className: "btn-gold",
								children: "Agendar Consulta"
							}), /* @__PURE__ */ jsx("a", {
								href: "#areas",
								className: "btn-outline-gold",
								children: "Conheça as Áreas de Atuação"
							})]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mx-auto mt-12 flex max-w-2xl flex-col items-center justify-center gap-4 divide-y sm:flex-row sm:divide-x sm:divide-y-0",
							style: { borderColor: "var(--border-subtle)" },
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2 px-4 py-2 text-sm",
									children: [/* @__PURE__ */ jsx(Scale, {
										className: "h-5 w-5",
										style: { color: "var(--gold)" }
									}), /* @__PURE__ */ jsx("span", { children: "Direito Civil e Trabalhista" })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2 px-4 py-2 text-sm",
									style: { borderColor: "var(--border-subtle)" },
									children: [/* @__PURE__ */ jsx(Sprout, {
										className: "h-5 w-5",
										style: { color: "var(--gold)" }
									}), /* @__PURE__ */ jsx("span", { children: "Direito do Agronegócio" })]
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2 px-4 py-2 text-sm",
									style: { borderColor: "var(--border-subtle)" },
									children: [/* @__PURE__ */ jsx(Building2, {
										className: "h-5 w-5",
										style: { color: "var(--gold)" }
									}), /* @__PURE__ */ jsx("span", { children: "Consultoria Empresarial" })]
								})
							]
						})
					]
				})
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section-pad",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x grid items-center gap-12 lg:grid-cols-2",
				children: [/* @__PURE__ */ jsx("div", {
					className: "relative",
					children: /* @__PURE__ */ jsx("div", {
						className: "aspect-[4/5] w-full rounded-sm border-2",
						style: {
							borderColor: "var(--gold)",
							backgroundImage: `url('${dr_carlos_png_asset_default.url}')`,
							backgroundSize: "cover",
							backgroundPosition: "center",
							boxShadow: "0 30px 60px -30px rgba(201,168,76,0.35)"
						},
						"aria-label": "Foto profissional do Dr. Carlos Eduardo Almeida"
					})
				}), /* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "QUEM ESTÁ DO SEU LADO"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-serif text-4xl md:text-5xl",
						children: "Dr. Carlos Eduardo Almeida"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-6 text-[15px] leading-relaxed",
						style: { color: "var(--text-secondary)" },
						children: "Advogado inscrito na OAB/RJ sob o nº 256.624, com pós-graduações em Direito Civil e Processual Civil, Direito Trabalhista e Direito do Agronegócio. Dr. Carlos Eduardo Almeida atua em Jandaia do Sul/PR e cidades do Vale do Ivaí, na defesa técnica de pessoas físicas, trabalhadores, produtores rurais e pequenas empresas."
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 text-[15px] leading-relaxed",
						style: { color: "var(--text-secondary)" },
						children: "O atendimento é conduzido pessoalmente pelo advogado!"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-8 grid grid-cols-3 gap-4",
						children: [
							{
								icon: GraduationCap,
								num: "3",
								label: "Pós-Graduações"
							},
							{
								icon: Scale,
								num: "OAB/RJ 256.624",
								label: "Inscrição"
							},
							{
								icon: MapPin,
								num: "Jandaia do Sul/PR",
								label: "Atendimento"
							}
						].map((s, i) => {
							const Icon = s.icon;
							return /* @__PURE__ */ jsxs("div", {
								className: "rounded-sm border p-4 text-center",
								style: {
									borderColor: "var(--border-subtle)",
									background: "#1A1A1A"
								},
								children: [
									/* @__PURE__ */ jsx(Icon, {
										className: "mx-auto h-5 w-5",
										style: { color: "var(--gold)" }
									}),
									/* @__PURE__ */ jsx("div", {
										className: "mt-2 font-serif text-sm md:text-base",
										style: { color: "var(--text-primary)" },
										children: s.num
									}),
									/* @__PURE__ */ jsx("div", {
										className: "text-xs",
										style: { color: "var(--text-secondary)" },
										children: s.label
									})
								]
							}, i);
						})
					}),
					/* @__PURE__ */ jsxs(Link, {
						to: "/sobre",
						className: "btn-outline-gold mt-8",
						children: ["Saiba mais sobre o Dr. Carlos ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
					})
				] })]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			id: "areas",
			className: "section-pad",
			style: { background: "#1A1A1A" },
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "text-center",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "eyebrow",
								children: "COMO POSSO AJUDAR"
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "mt-3 font-serif text-4xl md:text-5xl",
								children: "Áreas de Atuação"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mx-auto mt-4 max-w-2xl text-[15px]",
								style: { color: "var(--text-secondary)" },
								children: "Escolha a área que corresponde à sua situação e descubra como posso defender seus interesses."
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3",
						children: AREAS.map((a) => {
							const Icon = a.icon;
							return /* @__PURE__ */ jsxs(Link, {
								to: a.to,
								className: "group rounded-sm border p-7 transition-all duration-300 hover:-translate-y-1",
								style: {
									borderColor: "var(--border-subtle)",
									background: "#0F0F0F"
								},
								onMouseEnter: (e) => {
									e.currentTarget.style.borderColor = "var(--gold)";
									e.currentTarget.style.boxShadow = "0 20px 40px -20px rgba(201,168,76,0.3)";
								},
								onMouseLeave: (e) => {
									e.currentTarget.style.borderColor = "var(--border-subtle)";
									e.currentTarget.style.boxShadow = "none";
								},
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "flex h-12 w-12 items-center justify-center rounded-sm",
										style: {
											background: "rgba(201,168,76,0.1)",
											color: "var(--gold)"
										},
										children: /* @__PURE__ */ jsx(Icon, { className: "h-6 w-6" })
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "mt-5 font-serif text-2xl",
										children: a.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-3 text-sm leading-relaxed",
										style: { color: "var(--text-secondary)" },
										children: a.text
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-5 inline-flex items-center gap-1 text-sm font-semibold",
										style: { color: "var(--gold)" },
										children: ["Saiba mais ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
									})
								]
							}, a.title);
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-12 text-center",
						children: /* @__PURE__ */ jsx(Link, {
							to: "/contato",
							className: "btn-outline-gold",
							children: "Ver todas as áreas"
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
						children: "DIFERENCIAIS"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-serif text-4xl md:text-5xl",
						children: "O que torna nosso atendimento diferente"
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-12 grid gap-6 md:grid-cols-2",
					children: DIFFERENTIALS.map((d) => {
						const Icon = d.icon;
						return /* @__PURE__ */ jsxs("div", {
							className: "flex gap-5 rounded-sm border p-7",
							style: {
								borderColor: "var(--border-subtle)",
								background: "#1A1A1A"
							},
							children: [/* @__PURE__ */ jsx("div", {
								className: "flex h-12 w-12 shrink-0 items-center justify-center rounded-sm",
								style: {
									background: "rgba(201,168,76,0.12)",
									color: "var(--gold)"
								},
								children: /* @__PURE__ */ jsx(Icon, { className: "h-6 w-6" })
							}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
								className: "font-serif text-xl",
								children: d.title
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-2 text-sm leading-relaxed",
								style: { color: "var(--text-secondary)" },
								children: d.text
							})] })]
						}, d.title);
					})
				})]
			})
		}),
		/* @__PURE__ */ jsx(CtaBanner, {}),
		/* @__PURE__ */ jsx("section", {
			className: "section-pad",
			style: { background: "#1A1A1A" },
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x max-w-3xl",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-center",
					children: [/* @__PURE__ */ jsx("div", {
						className: "eyebrow",
						children: "DÚVIDAS COMUNS"
					}), /* @__PURE__ */ jsx("h2", {
						className: "mt-3 font-serif text-4xl md:text-5xl",
						children: "Perguntas Frequentes"
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-10",
					children: /* @__PURE__ */ jsx(Accordion, { items: FAQ })
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section-pad",
			style: { background: "#1A1A1A" },
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "text-center",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "eyebrow",
							children: "DEPOIMENTOS"
						}),
						/* @__PURE__ */ jsx("h2", {
							className: "mt-3 font-serif text-4xl md:text-5xl",
							children: "Como somos avaliados no Google"
						}),
						/* @__PURE__ */ jsx("a", {
							href: "https://www.google.com/maps/place/Carlos+Eduardo+Almeida+Advocacia",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "mt-4 inline-block text-sm hover:underline",
							style: { color: "var(--gold)" },
							children: "5,0 ★ — 50 avaliações no Google"
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					className: "mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3",
					children: [
						{
							name: "Nadine Fancelli",
							text: "Advogado de extrema confiança! Muito dedicado em resolver o caso, super indico!"
						},
						{
							name: "Priscilla Santos",
							text: "Além de ser um ótimo advogado, é uma pessoa incrível. Sempre atencioso, educado e disposto a ajudar. Explica tudo de forma clara e simples. Recomendo!"
						},
						{
							name: "Maria Eduarda Milian",
							text: "Excelente advogado! Muito profissional, atencioso e transparente. Explicou tudo com clareza, muito competente e dedicado."
						},
						{
							name: "Eduardo Vidal",
							text: "Excelente profissional! Muito competente, atencioso e ágil. Soube explicar todas as etapas do processo de forma clara."
						},
						{
							name: "Thais Guimarães",
							text: "Excelente profissional, a sua competência é notada logo no primeiro contato, Carlos Eduardo é muito tranquilo, educado, organizado e paciente em esclarecer dúvidas. Indico a todos que precisarem do seu serviço."
						}
					].map((t, i) => /* @__PURE__ */ jsxs("div", {
						className: "rounded-sm border p-7",
						style: {
							borderColor: "var(--border-subtle)",
							background: "#0F0F0F"
						},
						children: [/* @__PURE__ */ jsxs("p", {
							className: "text-[15px] leading-relaxed",
							style: { color: "var(--text-secondary)" },
							children: [
								"“",
								t.text,
								"”"
							]
						}), /* @__PURE__ */ jsx("div", {
							className: "mt-5 font-semibold",
							style: { color: "var(--text-primary)" },
							children: t.name
						})]
					}, i))
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section-pad",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x grid items-center gap-10 lg:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("h2", {
						className: "font-serif text-4xl md:text-5xl",
						children: "Pronto para dar o próximo passo?"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 text-[15px]",
						style: { color: "var(--text-secondary)" },
						children: "Fale com o Dr. Carlos e receba orientação clara sobre o seu caso. Atendimento em Jandaia do Sul/PR e região."
					}),
					/* @__PURE__ */ jsx(Link, {
						to: "/contato",
						className: "btn-gold mt-6",
						children: "Entrar em Contato"
					})
				] }), /* @__PURE__ */ jsxs("div", {
					className: "space-y-4",
					children: [[
						{
							icon: Phone,
							label: "(43) 9 9608-5456",
							href: "tel:+5543996085456"
						},
						{
							icon: Mail,
							label: "contato@cealmeida.adv.br",
							href: "mailto:contato@cealmeida.adv.br"
						},
						{
							icon: MapPin,
							label: "Rua Dr. Clementino S. Puppi, nº 1305, Sala 8 — Jandaia do Sul/PR"
						}
					].map((c, i) => {
						const Icon = c.icon;
						const inner = /* @__PURE__ */ jsxs("div", {
							className: "flex items-start gap-4 rounded-sm border p-5",
							style: {
								borderColor: "var(--border-subtle)",
								background: "#1A1A1A"
							},
							children: [/* @__PURE__ */ jsx("div", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-sm",
								style: {
									background: "rgba(201,168,76,0.12)",
									color: "var(--gold)"
								},
								children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5" })
							}), /* @__PURE__ */ jsx("span", {
								style: { color: "var(--text-primary)" },
								children: c.label
							})]
						});
						return c.href ? /* @__PURE__ */ jsx("a", {
							href: c.href,
							className: "block",
							children: inner
						}, i) : /* @__PURE__ */ jsx("div", { children: inner }, i);
					}), /* @__PURE__ */ jsxs("a", {
						href: "https://wa.me/5543996085456?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20uma%20consulta%20jur%C3%ADdica.",
						target: "_top",
						rel: "noopener noreferrer",
						className: "flex items-center justify-center gap-3 rounded-sm px-5 py-4 font-semibold text-white transition-opacity hover:opacity-90",
						style: { background: "#25D366" },
						children: [/* @__PURE__ */ jsx(MessageCircle, { className: "h-5 w-5" }), "Falar no WhatsApp"]
					})]
				})]
			})
		})
	] });
}
//#endregion
export { Index as component };
