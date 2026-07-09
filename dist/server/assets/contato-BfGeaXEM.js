import { t as PageHero } from "./PageHero-fsEOhxmR.js";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { CheckCircle2, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
//#region src/routes/contato.tsx?tsr-split=component
var WHATSAPP_URL = "https://wa.me/5543996085456?text=Ol%C3%A1+Dr.+Carlos%2C+gostaria+de+agendar+uma+consulta";
function maskPhone(v) {
	const d = v.replace(/\D/g, "").slice(0, 11);
	if (d.length <= 2) return d;
	if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
	if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
	return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}
function ContatoPage() {
	const [phone, setPhone] = useState("");
	const [sent, setSent] = useState(false);
	const onSubmit = (e) => {
		e.preventDefault();
		const form = e.currentTarget;
		const data = new FormData(form);
		const name = String(data.get("name") ?? "");
		const email = String(data.get("email") ?? "");
		const tel = String(data.get("phone") ?? "");
		const area = String(data.get("area") ?? "");
		const message = String(data.get("message") ?? "");
		const subject = `Contato pelo site — ${name} (${area})`;
		const body = `Nome: ${name}\nE-mail: ${email}\nTelefone/WhatsApp: ${tel}\nÁrea: ${area}\n\nMensagem:\n${message}`;
		window.location.href = `mailto:carlosalmeidap.adv@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
		setSent(true);
	};
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsx(PageHero, {
			title: "Fale com o Dr. Carlos Eduardo Almeida",
			eyebrow: "ENTRE EM CONTATO",
			crumbs: [{
				label: "Home",
				to: "/"
			}, { label: "Contato" }]
		}),
		/* @__PURE__ */ jsx("section", {
			className: "section-pad",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x grid gap-12 lg:grid-cols-2",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("h2", {
						className: "font-serif text-3xl md:text-4xl",
						children: "Fale com o Dr. Carlos"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 text-[15px]",
						style: { color: "var(--text-secondary)" },
						children: "Preencha o formulário ou escolha o canal de sua preferência. Respondemos em até 24 horas úteis."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 space-y-3",
						children: [
							/* @__PURE__ */ jsxs("a", {
								href: WHATSAPP_URL,
								target: "_top",
								rel: "noopener noreferrer",
								className: "flex items-start gap-4 rounded-sm border p-5 transition-colors",
								style: {
									borderColor: "var(--border-subtle)",
									background: "#1A1A1A"
								},
								children: [/* @__PURE__ */ jsx("div", {
									className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-sm",
									style: { background: "#25D366" },
									children: /* @__PURE__ */ jsx(MessageCircle, { className: "h-5 w-5 text-white" })
								}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
									className: "font-semibold",
									style: { color: "var(--text-primary)" },
									children: "WhatsApp — (43) 9 9608-5456"
								}), /* @__PURE__ */ jsx("div", {
									className: "text-sm",
									style: { color: "var(--text-secondary)" },
									children: "Clique para iniciar a conversa"
								})] })]
							}),
							/* @__PURE__ */ jsxs("a", {
								href: "tel:+5543996085456",
								className: "flex items-start gap-4 rounded-sm border p-5",
								style: {
									borderColor: "var(--border-subtle)",
									background: "#1A1A1A"
								},
								children: [/* @__PURE__ */ jsx("div", {
									className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-sm",
									style: {
										background: "rgba(201,168,76,0.12)",
										color: "var(--gold)"
									},
									children: /* @__PURE__ */ jsx(Phone, { className: "h-5 w-5" })
								}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
									className: "font-semibold",
									style: { color: "var(--text-primary)" },
									children: "Telefone"
								}), /* @__PURE__ */ jsx("div", {
									className: "text-sm",
									style: { color: "var(--text-secondary)" },
									children: "(43) 9 9608-5456"
								})] })]
							}),
							/* @__PURE__ */ jsxs("a", {
								href: "mailto:contato@cealmeida.adv.br",
								className: "flex items-start gap-4 rounded-sm border p-5",
								style: {
									borderColor: "var(--border-subtle)",
									background: "#1A1A1A"
								},
								children: [/* @__PURE__ */ jsx("div", {
									className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-sm",
									style: {
										background: "rgba(201,168,76,0.12)",
										color: "var(--gold)"
									},
									children: /* @__PURE__ */ jsx(Mail, { className: "h-5 w-5" })
								}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
									className: "font-semibold",
									style: { color: "var(--text-primary)" },
									children: "E-mail"
								}), /* @__PURE__ */ jsx("div", {
									className: "text-sm",
									style: { color: "var(--text-secondary)" },
									children: "contato@cealmeida.adv.br"
								})] })]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-start gap-4 rounded-sm border p-5",
								style: {
									borderColor: "var(--border-subtle)",
									background: "#1A1A1A"
								},
								children: [/* @__PURE__ */ jsx("div", {
									className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-sm",
									style: {
										background: "rgba(201,168,76,0.12)",
										color: "var(--gold)"
									},
									children: /* @__PURE__ */ jsx(MapPin, { className: "h-5 w-5" })
								}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
									className: "font-semibold",
									style: { color: "var(--text-primary)" },
									children: "Endereço"
								}), /* @__PURE__ */ jsx("div", {
									className: "text-sm",
									style: { color: "var(--text-secondary)" },
									children: "Rua Dr. Clementino S. Puppi, nº 1305, Sala 8 — Jandaia do Sul/PR"
								})] })]
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-8 overflow-hidden rounded-sm border",
						style: { borderColor: "var(--border-subtle)" },
						children: /* @__PURE__ */ jsx("iframe", {
							title: "Mapa do escritório",
							src: "https://www.google.com/maps?q=Rua+Dr.+Clementino+S.+Puppi,+1305+Jandaia+do+Sul+PR&output=embed",
							width: "100%",
							height: "280",
							loading: "lazy",
							style: {
								border: 0,
								filter: "grayscale(0.4) contrast(1.05)"
							}
						})
					})
				] }), /* @__PURE__ */ jsxs("div", {
					className: "rounded-sm border p-6 md:p-8",
					style: {
						borderColor: "var(--border-subtle)",
						background: "#1A1A1A"
					},
					children: [/* @__PURE__ */ jsx("h3", {
						className: "font-serif text-2xl",
						children: "Envie uma mensagem"
					}), sent ? /* @__PURE__ */ jsxs("div", {
						className: "mt-8 flex flex-col items-center rounded-sm border p-8 text-center",
						style: { borderColor: "var(--gold)" },
						children: [/* @__PURE__ */ jsx(CheckCircle2, {
							className: "h-10 w-10",
							style: { color: "var(--gold)" }
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-4 font-serif text-lg",
							children: "Mensagem enviada! O Dr. Carlos entrará em contato em até 24 horas úteis."
						})]
					}) : /* @__PURE__ */ jsxs("form", {
						onSubmit,
						className: "mt-6 space-y-4",
						children: [
							/* @__PURE__ */ jsx(FormField, {
								label: "Nome completo",
								children: /* @__PURE__ */ jsx("input", {
									required: true,
									type: "text",
									name: "name",
									className: "input",
									placeholder: "Seu nome"
								})
							}),
							/* @__PURE__ */ jsx(FormField, {
								label: "Telefone / WhatsApp",
								children: /* @__PURE__ */ jsx("input", {
									required: true,
									type: "tel",
									name: "phone",
									value: phone,
									onChange: (e) => setPhone(maskPhone(e.target.value)),
									className: "input",
									placeholder: "(43) 9 9999-9999"
								})
							}),
							/* @__PURE__ */ jsx(FormField, {
								label: "E-mail",
								children: /* @__PURE__ */ jsx("input", {
									required: true,
									type: "email",
									name: "email",
									className: "input",
									placeholder: "voce@email.com"
								})
							}),
							/* @__PURE__ */ jsx(FormField, {
								label: "Área de interesse",
								children: /* @__PURE__ */ jsxs("select", {
									required: true,
									name: "area",
									className: "input",
									defaultValue: "",
									children: [
										/* @__PURE__ */ jsx("option", {
											value: "",
											disabled: true,
											children: "Selecione uma área"
										}),
										/* @__PURE__ */ jsx("option", { children: "Direito Civil" }),
										/* @__PURE__ */ jsx("option", { children: "Direito Trabalhista" }),
										/* @__PURE__ */ jsx("option", { children: "Direito do Agronegócio" }),
										/* @__PURE__ */ jsx("option", { children: "Direito Processual Civil" }),
										/* @__PURE__ */ jsx("option", { children: "Consultoria Empresarial" }),
										/* @__PURE__ */ jsx("option", { children: "Mediação e Arbitragem" }),
										/* @__PURE__ */ jsx("option", { children: "Outro" })
									]
								})
							}),
							/* @__PURE__ */ jsx(FormField, {
								label: "Descreva sua situação",
								children: /* @__PURE__ */ jsx("textarea", {
									required: true,
									name: "message",
									rows: 5,
									className: "input",
									style: { minHeight: 120 },
									placeholder: "Conte-nos brevemente sobre seu caso"
								})
							}),
							/* @__PURE__ */ jsxs("label", {
								className: "flex items-start gap-3 text-sm",
								style: { color: "var(--text-secondary)" },
								children: [/* @__PURE__ */ jsx("input", {
									required: true,
									type: "checkbox",
									className: "mt-1 h-4 w-4",
									style: { accentColor: "var(--gold)" }
								}), /* @__PURE__ */ jsxs("span", { children: [
									"Li e concordo com a",
									" ",
									/* @__PURE__ */ jsx(Link, {
										to: "/politica-de-privacidade",
										className: "underline",
										style: { color: "var(--gold)" },
										children: "Política de Privacidade"
									}),
									"."
								] })]
							}),
							/* @__PURE__ */ jsx("button", {
								type: "submit",
								className: "btn-gold w-full",
								children: "Enviar mensagem"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "text-xs",
								style: { color: "var(--text-muted)" },
								children: "Suas informações são sigilosas e protegidas pela LGPD."
							})
						]
					})]
				})]
			})
		}),
		/* @__PURE__ */ jsx("style", { children: `
        .input {
          width: 100%;
          background: #0F0F0F;
          border: 1px solid var(--border-subtle);
          color: var(--text-primary);
          padding: 0.75rem 0.9rem;
          border-radius: 0.25rem;
          font-size: 15px;
          transition: border-color 0.2s;
        }
        .input:focus { outline: none; border-color: var(--gold); }
        .input::placeholder { color: #666; }
      ` })
	] });
}
function FormField({ label, children }) {
	return /* @__PURE__ */ jsxs("label", {
		className: "block",
		children: [/* @__PURE__ */ jsx("span", {
			className: "mb-1.5 block text-xs font-semibold uppercase tracking-wider",
			style: { color: "var(--text-secondary)" },
			children: label
		}), children]
	});
}
//#endregion
export { ContatoPage as component };
