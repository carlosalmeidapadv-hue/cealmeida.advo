import { t as legal_hero_bg_jpg_asset_default } from "./legal-hero-bg.jpg.asset-DUbn-6rm.js";
import { useEffect, useState } from "react";
import { HeadContent, Link, Outlet, Scripts, createFileRoute, createRootRouteWithContext, createRouter, lazyRouteComponent, useRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ChevronDown, Instagram, Linkedin, Mail, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
//#region src/styles.css?url
var styles_default = "/assets/styles-Ec-nTbo1.css";
//#endregion
//#region src/lib/lovable-error-reporting.ts
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
var carlos_logo_transparent_png_asset_default = {
	version: 1,
	asset_id: "20b95bd6-b5bf-45e7-9252-9d3ee193e5f7",
	project_id: "3594b256-2ee3-409d-90d6-99ee9ab5a264",
	url: "/__l5e/assets-v1/20b95bd6-b5bf-45e7-9252-9d3ee193e5f7/carlos-logo-transparent.png",
	r2_key: "a/v1/3594b256-2ee3-409d-90d6-99ee9ab5a264/20b95bd6-b5bf-45e7-9252-9d3ee193e5f7/carlos-logo-transparent.png",
	original_filename: "carlos-logo-transparent.png",
	size: 8842,
	content_type: "image/png",
	created_at: "2026-07-03T04:32:43Z"
};
//#endregion
//#region src/components/site/SiteHeader.tsx
var AREAS = [
	{
		to: "/direito-civil",
		label: "Direito Civil"
	},
	{
		to: "/processual-civil",
		label: "Direito Processual Civil"
	},
	{
		to: "/direito-trabalhista",
		label: "Direito Trabalhista"
	},
	{
		to: "/agronegocio",
		label: "Direito do Agronegócio"
	},
	{
		to: "/consultoria-empresarial",
		label: "Consultoria Empresarial"
	},
	{
		to: "/mediacao-arbitragem",
		label: "Direito do Consumidor"
	}
];
function SiteHeader() {
	const [scrolled, setScrolled] = useState(false);
	const [open, setOpen] = useState(false);
	const [areasOpen, setAreasOpen] = useState(false);
	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 24);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ jsxs("header", {
		className: "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
		style: {
			background: scrolled ? "#0F0F0F" : "rgba(15,15,15,0.55)",
			backdropFilter: "blur(10px)",
			borderBottom: "1px solid rgba(201,168,76,0.35)"
		},
		children: [/* @__PURE__ */ jsxs("div", {
			className: "container-x flex items-center justify-between py-3",
			children: [
				/* @__PURE__ */ jsx(Link, {
					to: "/",
					className: "flex min-w-0 items-center",
					children: /* @__PURE__ */ jsx("img", {
						src: carlos_logo_transparent_png_asset_default.url,
						alt: "Carlos Eduardo Almeida Advocacia",
						className: "h-10 w-auto max-w-[210px] object-contain sm:h-12 sm:max-w-[260px]"
					})
				}),
				/* @__PURE__ */ jsxs("nav", {
					className: "hidden items-center gap-8 lg:flex",
					children: [
						/* @__PURE__ */ jsx(Link, {
							to: "/",
							className: "text-sm hover:text-[var(--gold)] transition-colors",
							children: "Início"
						}),
						/* @__PURE__ */ jsx(Link, {
							to: "/sobre",
							className: "text-sm hover:text-[var(--gold)] transition-colors",
							children: "Sobre"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "relative",
							onMouseEnter: () => setAreasOpen(true),
							onMouseLeave: () => setAreasOpen(false),
							children: [/* @__PURE__ */ jsxs("button", {
								className: "flex items-center gap-1 text-sm hover:text-[var(--gold)] transition-colors",
								children: ["Áreas de Atuação ", /* @__PURE__ */ jsx(ChevronDown, { className: "h-4 w-4" })]
							}), areasOpen && /* @__PURE__ */ jsx("div", {
								className: "absolute right-0 top-full min-w-[260px] rounded-sm border p-2",
								style: {
									background: "#0F0F0F",
									borderColor: "var(--border-subtle)"
								},
								children: AREAS.map((a) => /* @__PURE__ */ jsx(Link, {
									to: a.to,
									className: "block rounded-sm px-3 py-2 text-sm hover:bg-[#1A1A1A] hover:text-[var(--gold)]",
									children: a.label
								}, a.to))
							})]
						}),
						/* @__PURE__ */ jsx(Link, {
							to: "/contato",
							className: "text-sm hover:text-[var(--gold)] transition-colors",
							children: "Contato"
						})
					]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "hidden lg:block",
					children: /* @__PURE__ */ jsx(Link, {
						to: "/contato",
						className: "btn-gold text-sm",
						children: "Agendar Consulta"
					})
				}),
				/* @__PURE__ */ jsx("button", {
					className: "lg:hidden text-[var(--text-primary)]",
					onClick: () => setOpen((v) => !v),
					"aria-label": "Abrir menu",
					children: open ? /* @__PURE__ */ jsx(X, { className: "h-6 w-6" }) : /* @__PURE__ */ jsx(Menu, { className: "h-6 w-6" })
				})
			]
		}), open && /* @__PURE__ */ jsx("div", {
			className: "lg:hidden",
			style: {
				background: "#0F0F0F",
				borderTop: "1px solid var(--border-subtle)"
			},
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x flex flex-col gap-1 py-4",
				children: [
					/* @__PURE__ */ jsx(Link, {
						to: "/",
						onClick: () => setOpen(false),
						className: "py-2 text-sm",
						children: "Início"
					}),
					/* @__PURE__ */ jsx(Link, {
						to: "/sobre",
						onClick: () => setOpen(false),
						className: "py-2 text-sm",
						children: "Sobre"
					}),
					/* @__PURE__ */ jsx("div", {
						className: "pt-2 text-xs uppercase tracking-[0.2em]",
						style: { color: "var(--gold)" },
						children: "Áreas de Atuação"
					}),
					AREAS.map((a) => /* @__PURE__ */ jsx(Link, {
						to: a.to,
						onClick: () => setOpen(false),
						className: "py-2 pl-3 text-sm",
						style: { color: "var(--text-secondary)" },
						children: a.label
					}, a.to)),
					/* @__PURE__ */ jsx(Link, {
						to: "/contato",
						onClick: () => setOpen(false),
						className: "py-2 text-sm",
						children: "Contato"
					}),
					/* @__PURE__ */ jsx(Link, {
						to: "/contato",
						onClick: () => setOpen(false),
						className: "btn-gold mt-3 text-sm",
						children: "Agendar Consulta"
					})
				]
			})
		})]
	});
}
//#endregion
//#region src/components/site/SiteFooter.tsx
var WHATSAPP_URL$1 = "https://wa.me/5543996085456?text=Ol%C3%A1+Dr.+Carlos%2C+gostaria+de+agendar+uma+consulta";
function SiteFooter() {
	return /* @__PURE__ */ jsx("footer", {
		style: {
			background: "#0A0A0A",
			borderTop: "1px solid var(--gold)"
		},
		children: /* @__PURE__ */ jsxs("div", {
			className: "container-x py-14",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-10 md:grid-cols-2 lg:grid-cols-4",
					children: [
						/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("img", {
								src: carlos_logo_transparent_png_asset_default.url,
								alt: "Carlos Eduardo Almeida Advocacia",
								className: "h-16 w-auto max-w-[260px] object-contain"
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-2 text-xs uppercase tracking-[0.2em]",
								style: { color: "var(--gold)" },
								children: "Advocacia · OAB/RJ 256.624"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-4 text-sm",
								style: { color: "var(--text-secondary)" },
								children: "Advocacia com ética, técnica e comprometimento em Jandaia do Sul/PR."
							})
						] }),
						/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("h4", {
								className: "mb-4 font-serif text-sm uppercase tracking-widest",
								style: { color: "var(--gold)" },
								children: "Páginas"
							}),
							/* @__PURE__ */ jsxs("ul", {
								className: "space-y-2 text-sm",
								style: { color: "var(--text-secondary)" },
								children: [
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/",
										className: "hover:text-[var(--gold)]",
										children: "Home"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/sobre",
										className: "hover:text-[var(--gold)]",
										children: "Sobre"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/contato",
										className: "hover:text-[var(--gold)]",
										children: "Contato"
									}) })
								]
							}),
							/* @__PURE__ */ jsx("h4", {
								className: "mb-4 mt-6 font-serif text-sm uppercase tracking-widest",
								style: { color: "var(--gold)" },
								children: "Áreas"
							}),
							/* @__PURE__ */ jsxs("ul", {
								className: "space-y-2 text-sm",
								style: { color: "var(--text-secondary)" },
								children: [
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/direito-civil",
										className: "hover:text-[var(--gold)]",
										children: "Direito Civil"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/processual-civil",
										className: "hover:text-[var(--gold)]",
										children: "Processual Civil"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/direito-trabalhista",
										className: "hover:text-[var(--gold)]",
										children: "Trabalhista"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/agronegocio",
										className: "hover:text-[var(--gold)]",
										children: "Agronegócio"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/consultoria-empresarial",
										className: "hover:text-[var(--gold)]",
										children: "Consultoria Empresarial"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/mediacao-arbitragem",
										className: "hover:text-[var(--gold)]",
										children: "Direito do Consumidor"
									}) })
								]
							})
						] }),
						/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
							className: "mb-4 font-serif text-sm uppercase tracking-widest",
							style: { color: "var(--gold)" },
							children: "Contato"
						}), /* @__PURE__ */ jsxs("ul", {
							className: "space-y-3 text-sm",
							style: { color: "var(--text-secondary)" },
							children: [
								/* @__PURE__ */ jsxs("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ jsx(Phone, {
										className: "mt-0.5 h-4 w-4",
										style: { color: "var(--gold)" }
									}), /* @__PURE__ */ jsx("a", {
										href: "tel:+5543996085456",
										className: "hover:text-[var(--gold)]",
										children: "(43) 9 9608-5456"
									})]
								}),
								/* @__PURE__ */ jsxs("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ jsx(Mail, {
										className: "mt-0.5 h-4 w-4",
										style: { color: "var(--gold)" }
									}), /* @__PURE__ */ jsx("a", {
										href: "mailto:contato@cealmeida.adv.br",
										className: "hover:text-[var(--gold)]",
										children: "contato@cealmeida.adv.br"
									})]
								}),
								/* @__PURE__ */ jsxs("li", {
									className: "flex items-start gap-2",
									children: [/* @__PURE__ */ jsx(MapPin, {
										className: "mt-0.5 h-4 w-4",
										style: { color: "var(--gold)" }
									}), /* @__PURE__ */ jsx("span", { children: "Rua Dr. Clementino S. Puppi, nº 1305, Sala 8 — Jandaia do Sul/PR" })]
								}),
								/* @__PURE__ */ jsx("li", {
									className: "pt-2 text-xs",
									children: "Seg. a Sex.: 08h às 18h"
								})
							]
						})] }),
						/* @__PURE__ */ jsx("div", { children: /* @__PURE__ */ jsxs("div", {
							className: "flex gap-3",
							children: [
								/* @__PURE__ */ jsx("a", {
									href: "#",
									"aria-label": "LinkedIn",
									className: "flex h-10 w-10 items-center justify-center rounded-sm border transition-colors hover:text-[var(--gold)]",
									style: { borderColor: "var(--border-subtle)" },
									children: /* @__PURE__ */ jsx(Linkedin, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ jsx("a", {
									href: "#",
									"aria-label": "Instagram",
									className: "flex h-10 w-10 items-center justify-center rounded-sm border transition-colors hover:text-[var(--gold)]",
									style: { borderColor: "var(--border-subtle)" },
									children: /* @__PURE__ */ jsx(Instagram, { className: "h-4 w-4" })
								}),
								/* @__PURE__ */ jsx("a", {
									href: WHATSAPP_URL$1,
									target: "_top",
									rel: "noopener noreferrer",
									"aria-label": "WhatsApp",
									className: "flex h-10 w-10 items-center justify-center rounded-sm border transition-colors hover:text-[var(--gold)]",
									style: { borderColor: "var(--border-subtle)" },
									children: /* @__PURE__ */ jsx(MessageCircle, { className: "h-4 w-4" })
								})
							]
						}) })
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-12 grid gap-4 border-t pt-6 text-xs md:grid-cols-3",
					style: {
						borderColor: "var(--border-subtle)",
						color: "var(--text-muted)"
					},
					children: [
						/* @__PURE__ */ jsx("div", { children: "© 2026 Carlos Eduardo Almeida Advocacia. Todos os direitos reservados." }),
						/* @__PURE__ */ jsx("div", { className: "md:text-center" }),
						/* @__PURE__ */ jsx("div", {
							className: "md:text-right",
							children: /* @__PURE__ */ jsx(Link, {
								to: "/politica-de-privacidade",
								className: "hover:text-[var(--gold)]",
								children: "Política de Privacidade"
							})
						})
					]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-6 text-[12px] leading-relaxed whitespace-pre-line",
					style: { color: "#606060" },
					children: "Carlos Eduardo Almeida Advocacia — OAB/RJ sob o nº 256.624. Este site tem caráter meramente informativo e não constitui oferta de serviços ou garantia de resultados. A publicidade advocatícia é regulada pelo Provimento nº 205/2021 do Conselho Federal da OAB."
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-4 text-[12px] italic",
					style: { color: "#606060" },
					children: "\"Justiça e direito são o fundamento do teu trono; graça e verdade te precedem.\" Salmos 89:14"
				})
			]
		})
	});
}
//#endregion
//#region src/components/site/WhatsAppFloat.tsx
var WHATSAPP_URL = "https://wa.me/5543996085456?text=Ol%C3%A1+Dr.+Carlos%2C+gostaria+de+agendar+uma+consulta";
function WhatsAppFloat() {
	return /* @__PURE__ */ jsx("a", {
		href: WHATSAPP_URL,
		target: "_top",
		rel: "noopener noreferrer",
		"aria-label": "Falar com o Dr. Carlos no WhatsApp",
		className: "wa-float group fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full md:h-16 md:w-16",
		style: { background: "var(--gold)" },
		children: /* @__PURE__ */ jsx("span", {
			className: "flex h-11 w-11 items-center justify-center rounded-full md:h-12 md:w-12",
			style: { background: "#25D366" },
			children: /* @__PURE__ */ jsx("svg", {
				viewBox: "0 0 24 24",
				className: "h-6 w-6 text-white",
				fill: "currentColor",
				"aria-hidden": true,
				children: /* @__PURE__ */ jsx("path", { d: "M20.52 3.48A11.9 11.9 0 0 0 12.06 0C5.5 0 .2 5.3.2 11.86c0 2.09.55 4.13 1.6 5.93L0 24l6.35-1.66a11.85 11.85 0 0 0 5.7 1.45h.01c6.56 0 11.86-5.3 11.86-11.86 0-3.17-1.23-6.15-3.4-8.45zm-8.46 18.24h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.77.99 1.01-3.67-.24-.38a9.87 9.87 0 0 1-1.51-5.21c0-5.45 4.43-9.88 9.88-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.85-9.85 9.85zm5.4-7.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15s-.77.96-.94 1.16c-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48a9 9 0 0 1-1.66-2.06c-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37s-1.04 1.02-1.04 2.48 1.06 2.87 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.5 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.75-.71 2-1.4.25-.69.25-1.28.17-1.4-.07-.13-.27-.2-.57-.35z" })
			})
		})
	});
}
//#endregion
//#region src/components/site/CookieBanner.tsx
function CookieBanner() {
	const [visible, setVisible] = useState(false);
	useEffect(() => {
		try {
			if (!localStorage.getItem("cea-cookies-accepted")) setVisible(true);
		} catch {}
	}, []);
	if (!visible) return null;
	const accept = () => {
		try {
			localStorage.setItem("cea-cookies-accepted", "1");
		} catch {}
		setVisible(false);
	};
	return /* @__PURE__ */ jsx("div", {
		className: "fixed inset-x-0 bottom-0 z-40 border-t",
		style: {
			background: "#0A0A0A",
			borderColor: "var(--gold)"
		},
		children: /* @__PURE__ */ jsxs("div", {
			className: "container-x flex flex-col items-start justify-between gap-3 py-4 md:flex-row md:items-center",
			children: [/* @__PURE__ */ jsxs("p", {
				className: "text-sm",
				style: { color: "var(--text-secondary)" },
				children: [
					"Utilizamos cookies para melhorar sua experiência. Ao continuar navegando, você concorda com nossa",
					" ",
					/* @__PURE__ */ jsx(Link, {
						to: "/politica-de-privacidade",
						className: "underline",
						style: { color: "var(--gold)" },
						children: "Política de Privacidade"
					}),
					"."
				]
			}), /* @__PURE__ */ jsxs("div", {
				className: "flex gap-2",
				children: [/* @__PURE__ */ jsx(Link, {
					to: "/politica-de-privacidade",
					className: "btn-outline-gold text-xs",
					children: "Ver Política"
				}), /* @__PURE__ */ jsx("button", {
					onClick: accept,
					className: "btn-gold text-xs",
					children: "Aceitar"
				})]
			})]
		})
	});
}
//#endregion
//#region src/routes/__root.tsx
function NotFoundComponent() {
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ jsx("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-6",
					children: /* @__PURE__ */ jsx(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	useEffect(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ jsx("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ jsxs("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ jsx("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ jsx("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$12 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{
				name: "author",
				content: "Carlos Eduardo Almeida Advocacia"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				property: "og:site_name",
				content: "Carlos Eduardo Almeida Advocacia"
			},
			{
				name: "twitter:card",
				content: "summary"
			},
			{ title: "Advogado em Jandaia do Sul | Carlos Eduardo Almeida Advocacia | OAB/RJ 256.624" },
			{
				property: "og:title",
				content: "Advogado em Jandaia do Sul | Carlos Eduardo Almeida Advocacia | OAB/RJ 256.624"
			},
			{
				name: "twitter:title",
				content: "Advogado em Jandaia do Sul | Carlos Eduardo Almeida Advocacia | OAB/RJ 256.624"
			},
			{
				name: "description",
				content: "Advogado em Jandaia do Sul, Norte do Paraná. Dr. Carlos Eduardo Almeida (OAB/RJ 256.624) atua em Direito Trabalhista, Civil, Empresarial e Agronegócio. Consulta presencial e online. Agende pelo WhatsApp."
			},
			{
				property: "og:description",
				content: "Advogado em Jandaia do Sul, Norte do Paraná. Dr. Carlos Eduardo Almeida (OAB/RJ 256.624) atua em Direito Trabalhista, Civil, Empresarial e Agronegócio. Consulta presencial e online. Agende pelo WhatsApp."
			},
			{
				name: "twitter:description",
				content: "Advogado em Jandaia do Sul, Norte do Paraná. Dr. Carlos Eduardo Almeida (OAB/RJ 256.624) atua em Direito Trabalhista, Civil, Empresarial e Agronegócio. Consulta presencial e online. Agende pelo WhatsApp."
			},
			{
				property: "og:image",
				content: "https://storage.googleapis.com/gpt-engineer-file-uploads/XlklgESnd4QQCEKu3Y6D3Myd5QB2/social-images/social-1783613820612-LOGO_CARLOS_EDUARDO_ALMEIDA_(8).webp"
			},
			{
				name: "twitter:image",
				content: "https://storage.googleapis.com/gpt-engineer-file-uploads/XlklgESnd4QQCEKu3Y6D3Myd5QB2/social-images/social-1783613820612-LOGO_CARLOS_EDUARDO_ALMEIDA_(8).webp"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap"
			}
		],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "LegalService",
				name: "Carlos Eduardo Almeida Advocacia",
				description: "Escritório de advocacia em Jandaia do Sul especializado em Direito Trabalhista, Civil, Empresarial e Agronegócio. OAB/RJ 256.624.",
				url: "https://cealmeida.adv.br",
				telephone: "+5543996085456",
				email: "contato@cealmeida.adv.br",
				address: {
					"@type": "PostalAddress",
					streetAddress: "Rua Dr. Clementino S. Puppi, nº 1305, Sala 8",
					addressLocality: "Jandaia do Sul",
					addressRegion: "PR",
					postalCode: "86900-000",
					addressCountry: "BR"
				},
				areaServed: [
					"Jandaia do Sul",
					"Arapongas",
					"Apucarana",
					"Mandaguari",
					"Maringá",
					"Londrina",
					"São João do Ivaí"
				],
				openingHoursSpecification: [{
					"@type": "OpeningHoursSpecification",
					dayOfWeek: [
						"Monday",
						"Tuesday",
						"Wednesday",
						"Thursday",
						"Friday"
					],
					opens: "09:00",
					closes: "18:00"
				}],
				founder: {
					"@type": "Person",
					name: "Carlos Eduardo Almeida",
					jobTitle: "Advogado",
					description: "Advogado inscrito na OAB/RJ sob o número 256.624"
				},
				sameAs: ["https://www.instagram.com/carlosalmeidap.adv", "https://wa.me/5543996085456"]
			})
		}]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		children: [/* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }), /* @__PURE__ */ jsxs("body", { children: [children, /* @__PURE__ */ jsx(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$12.useRouteContext();
	return /* @__PURE__ */ jsx(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ jsxs("div", {
			className: "flex min-h-screen flex-col",
			children: [
				/* @__PURE__ */ jsx(SiteHeader, {}),
				/* @__PURE__ */ jsx("main", {
					className: "flex-1",
					children: /* @__PURE__ */ jsx(Outlet, {})
				}),
				/* @__PURE__ */ jsx(SiteFooter, {}),
				/* @__PURE__ */ jsx(WhatsAppFloat, {}),
				/* @__PURE__ */ jsx(CookieBanner, {})
			]
		})
	});
}
//#endregion
//#region src/routes/sobre.tsx
var $$splitComponentImporter$10 = () => import("./sobre-4b0m-Ej_.js");
var Route$11 = createFileRoute("/sobre")({
	head: () => ({
		meta: [
			{ title: "Sobre o Dr. Carlos Eduardo Almeida | Advogado OAB/RJ 256.624 | Jandaia do Sul" },
			{
				name: "description",
				content: "Conheça o Dr. Carlos Eduardo Almeida, advogado em Jandaia do Sul/PR com pós-graduação em Direito Civil, Trabalhista e Agronegócio. OAB/RJ 256.624."
			},
			{
				property: "og:title",
				content: "Sobre o Dr. Carlos Eduardo Almeida"
			},
			{
				property: "og:description",
				content: "Advogado em Jandaia do Sul/PR — Direito Civil, Trabalhista e Agronegócio."
			},
			{
				property: "og:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				property: "og:url",
				content: "/sobre"
			}
		],
		links: [{
			rel: "canonical",
			href: "/sobre"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
//#endregion
//#region src/routes/sitemap[.]xml.ts
var BASE_URL = "";
var paths = [
	"/",
	"/sobre",
	"/direito-civil",
	"/processual-civil",
	"/direito-trabalhista",
	"/agronegocio",
	"/consultoria-empresarial",
	"/mediacao-arbitragem",
	"/blog",
	"/contato",
	"/politica-de-privacidade"
];
var Route$10 = createFileRoute("/sitemap.xml")({ server: { handlers: { GET: async () => {
	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url>\n    <loc>${BASE_URL}${p}</loc>\n    <changefreq>weekly</changefreq>\n  </url>`).join("\n")}\n</urlset>`;
	return new Response(xml, { headers: {
		"Content-Type": "application/xml",
		"Cache-Control": "public, max-age=3600"
	} });
} } } });
//#endregion
//#region src/routes/processual-civil.tsx
var $$splitComponentImporter$9 = () => import("./processual-civil-BLdyjCJQ.js");
var Route$9 = createFileRoute("/processual-civil")({
	head: () => ({
		meta: [
			{ title: "Advogado de Processual Civil em Jandaia do Sul/PR | Ações e Recursos" },
			{
				name: "description",
				content: "Representação em ações cíveis, recursos, execuções e defesa em processos judiciais. Dr. Carlos Eduardo Almeida — OAB/RJ 256.624."
			},
			{
				property: "og:title",
				content: "Advogado de Direito Processual Civil em Jandaia do Sul/PR"
			},
			{
				property: "og:description",
				content: "Atuação estratégica em ações cíveis, recursos e execuções."
			},
			{
				property: "og:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				property: "og:url",
				content: "/processual-civil"
			}
		],
		links: [{
			rel: "canonical",
			href: "/processual-civil"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
//#endregion
//#region src/routes/politica-de-privacidade.tsx
var $$splitComponentImporter$8 = () => import("./politica-de-privacidade-B03zzUTz.js");
var Route$8 = createFileRoute("/politica-de-privacidade")({
	head: () => ({
		meta: [
			{ title: "Política de Privacidade | Carlos Eduardo Almeida Advocacia" },
			{
				name: "description",
				content: "Política de Privacidade e tratamento de dados conforme a LGPD — Carlos Eduardo Almeida Advocacia."
			},
			{
				property: "og:title",
				content: "Política de Privacidade"
			},
			{
				property: "og:description",
				content: "Como tratamos seus dados pessoais em conformidade com a LGPD."
			},
			{
				property: "og:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				property: "og:url",
				content: "/politica-de-privacidade"
			}
		],
		links: [{
			rel: "canonical",
			href: "/politica-de-privacidade"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
//#endregion
//#region src/routes/mediacao-arbitragem.tsx
var $$splitComponentImporter$7 = () => import("./mediacao-arbitragem-C1XpeW1-.js");
var Route$7 = createFileRoute("/mediacao-arbitragem")({
	head: () => ({
		meta: [
			{ title: "Advogado de Direito do Consumidor em Jandaia do Sul/PR | Dr. Carlos Eduardo Almeida" },
			{
				name: "description",
				content: "Advogado de Direito do Consumidor em Jandaia do Sul/PR. Produto com defeito, cobrança indevida, negativação indevida, direito de arrependimento e práticas abusivas. OAB/RJ 256.624."
			},
			{
				property: "og:title",
				content: "Advogado de Direito do Consumidor em Jandaia do Sul/PR"
			},
			{
				property: "og:description",
				content: "Defesa dos direitos do consumidor: produto com defeito, cobrança indevida, negativação e práticas abusivas."
			},
			{
				property: "og:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				property: "og:url",
				content: "/mediacao-arbitragem"
			}
		],
		links: [{
			rel: "canonical",
			href: "/mediacao-arbitragem"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
//#endregion
//#region src/routes/direito-trabalhista.tsx
var $$splitComponentImporter$6 = () => import("./direito-trabalhista-DS09mxGn.js");
var Route$6 = createFileRoute("/direito-trabalhista")({
	head: () => ({
		meta: [
			{ title: "Advogado Trabalhista em Jandaia do Sul/PR | Defesa de Trabalhadores e Empresas" },
			{
				name: "description",
				content: "Demissão, horas extras, assédio moral e ações trabalhistas em Jandaia do Sul/PR. Dr. Carlos Eduardo Almeida — OAB/RJ 256.624. Fale agora."
			},
			{
				property: "og:title",
				content: "Advogado Trabalhista em Jandaia do Sul/PR"
			},
			{
				property: "og:description",
				content: "Defesa de trabalhadores e empresas na Justiça do Trabalho."
			},
			{
				property: "og:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				property: "og:url",
				content: "/direito-trabalhista"
			}
		],
		links: [{
			rel: "canonical",
			href: "/direito-trabalhista"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
//#endregion
//#region src/routes/direito-civil.tsx
var $$splitComponentImporter$5 = () => import("./direito-civil-CkMElHWe.js");
var Route$5 = createFileRoute("/direito-civil")({
	head: () => ({
		meta: [
			{ title: "Advogado de Direito Civil em Jandaia do Sul/PR | Dr. Carlos Eduardo Almeida" },
			{
				name: "description",
				content: "Divórcio, inventário, indenizações e contratos em Jandaia do Sul/PR. Advogado de Direito Civil com atendimento personalizado. OAB/RJ 256.624. Consulte agora."
			},
			{
				property: "og:title",
				content: "Advogado de Direito Civil em Jandaia do Sul/PR"
			},
			{
				property: "og:description",
				content: "Divórcio, inventário, indenizações e contratos no Vale do Ivaí/PR."
			},
			{
				property: "og:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				property: "og:url",
				content: "/direito-civil"
			}
		],
		links: [{
			rel: "canonical",
			href: "/direito-civil"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
//#endregion
//#region src/routes/contato.tsx
var $$splitComponentImporter$4 = () => import("./contato-BfGeaXEM.js");
var Route$4 = createFileRoute("/contato")({
	head: () => ({
		meta: [
			{ title: "Contato | Agende sua Consulta | Carlos Eduardo Almeida Advocacia — Jandaia do Sul/PR" },
			{
				name: "description",
				content: "Entre em contato com o Dr. Carlos Eduardo Almeida. Atendimento em Jandaia do Sul/PR e região. WhatsApp (43) 9 9608-5456. OAB/RJ 256.624."
			},
			{
				property: "og:title",
				content: "Contato — Carlos Eduardo Almeida Advocacia"
			},
			{
				property: "og:description",
				content: "Agende uma conversa com o Dr. Carlos Eduardo Almeida."
			},
			{
				property: "og:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				property: "og:url",
				content: "/contato"
			}
		],
		links: [{
			rel: "canonical",
			href: "/contato"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
//#endregion
//#region src/routes/consultoria-empresarial.tsx
var $$splitComponentImporter$3 = () => import("./consultoria-empresarial-GVLR6r7v.js");
var Route$3 = createFileRoute("/consultoria-empresarial")({
	head: () => ({
		meta: [
			{ title: "Consultoria Jurídica Empresarial em Jandaia do Sul/PR | Dr. Carlos Eduardo Almeida" },
			{
				name: "description",
				content: "Consultoria jurídica preventiva para empresas em Jandaia do Sul/PR: contratos, análise de riscos e orientação para negócios. OAB/RJ 256.624."
			},
			{
				property: "og:title",
				content: "Consultoria Empresarial em Jandaia do Sul/PR"
			},
			{
				property: "og:description",
				content: "Orientação jurídica preventiva para pequenas e médias empresas."
			},
			{
				property: "og:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				property: "og:url",
				content: "/consultoria-empresarial"
			}
		],
		links: [{
			rel: "canonical",
			href: "/consultoria-empresarial"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
//#endregion
//#region src/routes/blog.tsx
var $$splitComponentImporter$2 = () => import("./blog-DWUK72vX.js");
var Route$2 = createFileRoute("/blog")({
	head: () => ({
		meta: [
			{ title: "Blog Jurídico | Carlos Eduardo Almeida Advocacia — Jandaia do Sul/PR" },
			{
				name: "description",
				content: "Artigos e conteúdos sobre Direito Civil, Trabalhista e Agronegócio. Em breve, novos artigos do Dr. Carlos Eduardo Almeida."
			},
			{
				property: "og:title",
				content: "Blog Jurídico | Carlos Eduardo Almeida Advocacia"
			},
			{
				property: "og:description",
				content: "Conteúdo jurídico acessível para pessoas e empresas do Vale do Ivaí/PR."
			},
			{
				property: "og:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				property: "og:url",
				content: "/blog"
			}
		],
		links: [{
			rel: "canonical",
			href: "/blog"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
//#endregion
//#region src/routes/agronegocio.tsx
var $$splitComponentImporter$1 = () => import("./agronegocio-DBGjWzGu.js");
var Route$1 = createFileRoute("/agronegocio")({
	head: () => ({
		meta: [
			{ title: "Advogado do Agronegócio no Paraná | Direito Rural | Dr. Carlos Eduardo Almeida" },
			{
				name: "description",
				content: "Contratos rurais, arrendamento e regularização de terras no norte do Paraná. Advogado do Agronegócio — OAB/RJ 256.624. Atendimento em Jandaia do Sul."
			},
			{
				property: "og:title",
				content: "Advogado do Agronegócio em Jandaia do Sul/PR"
			},
			{
				property: "og:description",
				content: "Direito rural, contratos e proteção jurídica para o produtor."
			},
			{
				property: "og:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				property: "og:url",
				content: "/agronegocio"
			}
		],
		links: [{
			rel: "canonical",
			href: "/agronegocio"
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
//#endregion
//#region src/routes/index.tsx
var $$splitComponentImporter = () => import("./routes-CKpUEBaW.js");
var Route = createFileRoute("/")({
	head: () => ({
		meta: [
			{ title: "Advogado em Jandaia do Sul | Carlos Eduardo Almeida Advocacia | OAB/RJ 256.624" },
			{
				name: "description",
				content: "Advogado em Jandaia do Sul, Norte do Paraná. Dr. Carlos Eduardo Almeida (OAB/RJ 256.624) atua em Direito Trabalhista, Civil, Empresarial e Agronegócio. Consulta presencial e online. Agende pelo WhatsApp."
			},
			{
				property: "og:title",
				content: "Advogado em Jandaia do Sul | Carlos Eduardo Almeida Advocacia | OAB/RJ 256.624"
			},
			{
				property: "og:description",
				content: "Advogado em Jandaia do Sul, Norte do Paraná. Dr. Carlos Eduardo Almeida (OAB/RJ 256.624) atua em Direito Trabalhista, Civil, Empresarial e Agronegócio. Consulta presencial e online. Agende pelo WhatsApp."
			},
			{
				property: "og:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:image",
				content: legal_hero_bg_jpg_asset_default.url
			},
			{
				property: "og:url",
				content: "/"
			}
		],
		links: [{
			rel: "canonical",
			href: "/"
		}],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": [
					"Attorney",
					"LegalService",
					"LocalBusiness"
				],
				name: "Carlos Eduardo Almeida Advocacia",
				image: "https://cealmeida.adv.br/dr-carlos.png",
				url: "https://cealmeida.adv.br",
				telephone: "+5543996085456",
				email: "contato@cealmeida.adv.br",
				priceRange: "$$",
				address: {
					"@type": "PostalAddress",
					streetAddress: "Rua Dr. Clementino S. Puppi, nº 1305, Sala 8",
					addressLocality: "Jandaia do Sul",
					addressRegion: "PR",
					postalCode: "86900-000",
					addressCountry: "BR"
				},
				areaServed: [
					"Jandaia do Sul",
					"Apucarana",
					"Mandaguari",
					"Marialva",
					"Vale do Ivaí"
				],
				openingHoursSpecification: [{
					"@type": "OpeningHoursSpecification",
					dayOfWeek: [
						"Monday",
						"Tuesday",
						"Wednesday",
						"Thursday",
						"Friday"
					],
					opens: "08:00",
					closes: "18:00"
				}],
				founder: {
					"@type": "Person",
					name: "Carlos Eduardo Almeida",
					jobTitle: "Advogado",
					identifier: "OAB/RJ 256.624"
				}
			})
		}, {
			type: "application/ld+json",
			children: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "FAQPage",
				mainEntity: [
					{
						"@type": "Question",
						name: "Como funciona a primeira consulta?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "A primeira conversa é um atendimento inicial onde você expõe sua situação e o Dr. Carlos avalia as possibilidades jurídicas disponíveis."
						}
					},
					{
						"@type": "Question",
						name: "Quais regiões são atendidas?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "O escritório atende presencialmente em Jandaia do Sul/PR e cidades do Vale do Ivaí, além de atendimento online."
						}
					},
					{
						"@type": "Question",
						name: "Quanto tempo leva um processo?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "O prazo varia conforme o tipo de ação, a comarca e a complexidade do caso; uma estimativa é fornecida na consulta inicial."
						}
					},
					{
						"@type": "Question",
						name: "Como são cobrados os honorários?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Os honorários seguem a Tabela de Honorários da OAB e as particularidades de cada caso, apresentados com transparência antes de qualquer compromisso."
						}
					},
					{
						"@type": "Question",
						name: "Posso acompanhar o andamento do meu processo?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Sim. O escritório mantém comunicação ativa, informando cada movimentação relevante."
						}
					}
				]
			})
		}]
	}),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
//#region src/routeTree.gen.ts
var SobreRoute = Route$11.update({
	id: "/sobre",
	path: "/sobre",
	getParentRoute: () => Route$12
});
var SitemapDotxmlRoute = Route$10.update({
	id: "/sitemap.xml",
	path: "/sitemap.xml",
	getParentRoute: () => Route$12
});
var ProcessualCivilRoute = Route$9.update({
	id: "/processual-civil",
	path: "/processual-civil",
	getParentRoute: () => Route$12
});
var PoliticaDePrivacidadeRoute = Route$8.update({
	id: "/politica-de-privacidade",
	path: "/politica-de-privacidade",
	getParentRoute: () => Route$12
});
var MediacaoArbitragemRoute = Route$7.update({
	id: "/mediacao-arbitragem",
	path: "/mediacao-arbitragem",
	getParentRoute: () => Route$12
});
var DireitoTrabalhistaRoute = Route$6.update({
	id: "/direito-trabalhista",
	path: "/direito-trabalhista",
	getParentRoute: () => Route$12
});
var DireitoCivilRoute = Route$5.update({
	id: "/direito-civil",
	path: "/direito-civil",
	getParentRoute: () => Route$12
});
var ContatoRoute = Route$4.update({
	id: "/contato",
	path: "/contato",
	getParentRoute: () => Route$12
});
var ConsultoriaEmpresarialRoute = Route$3.update({
	id: "/consultoria-empresarial",
	path: "/consultoria-empresarial",
	getParentRoute: () => Route$12
});
var BlogRoute = Route$2.update({
	id: "/blog",
	path: "/blog",
	getParentRoute: () => Route$12
});
var AgronegocioRoute = Route$1.update({
	id: "/agronegocio",
	path: "/agronegocio",
	getParentRoute: () => Route$12
});
var rootRouteChildren = {
	IndexRoute: Route.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$12
	}),
	AgronegocioRoute,
	BlogRoute,
	ConsultoriaEmpresarialRoute,
	ContatoRoute,
	DireitoCivilRoute,
	DireitoTrabalhistaRoute,
	MediacaoArbitragemRoute,
	PoliticaDePrivacidadeRoute,
	ProcessualCivilRoute,
	SitemapDotxmlRoute,
	SobreRoute
};
var routeTree = Route$12._addFileChildren(rootRouteChildren)._addFileTypes();
//#endregion
//#region src/router.tsx
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
