import { t as PageHero } from "./PageHero-fsEOhxmR.js";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region src/routes/politica-de-privacidade.tsx?tsr-split=component
function Section({ title, children }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "mt-10",
		children: [/* @__PURE__ */ jsx("h2", {
			className: "font-serif text-2xl md:text-3xl",
			children: title
		}), /* @__PURE__ */ jsx("div", {
			className: "mt-3 space-y-3 text-[15px] leading-relaxed",
			style: { color: "var(--text-secondary)" },
			children
		})]
	});
}
function PoliticaPage() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx(PageHero, {
		title: "Política de Privacidade",
		eyebrow: "LGPD",
		crumbs: [{
			label: "Home",
			to: "/"
		}, { label: "Política de Privacidade" }]
	}), /* @__PURE__ */ jsx("section", {
		className: "section-pad",
		children: /* @__PURE__ */ jsxs("div", {
			className: "container-x max-w-3xl",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "text-[15px] leading-relaxed",
					style: { color: "var(--text-secondary)" },
					children: "Esta Política de Privacidade descreve como o escritório Carlos Eduardo Almeida Advocacia coleta, utiliza e protege dados pessoais fornecidos por meio deste site, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018)."
				}),
				/* @__PURE__ */ jsx(Section, {
					title: "Dados coletados",
					children: /* @__PURE__ */ jsx("p", { children: "Coletamos os dados que você fornece voluntariamente no formulário de contato: nome, telefone, e-mail, área de interesse e a descrição da sua situação. Também podem ser registrados dados técnicos de navegação, como endereço IP e cookies." })
				}),
				/* @__PURE__ */ jsx(Section, {
					title: "Finalidade",
					children: /* @__PURE__ */ jsx("p", { children: "Os dados são utilizados exclusivamente para responder ao seu contato, prestar esclarecimentos e, quando aplicável, formalizar a contratação de serviços jurídicos." })
				}),
				/* @__PURE__ */ jsx(Section, {
					title: "Compartilhamento",
					children: /* @__PURE__ */ jsx("p", { children: "Não comercializamos e não compartilhamos dados pessoais com terceiros para fins de marketing. Eventuais compartilhamentos ocorrem apenas quando necessário à prestação do serviço ou por obrigação legal." })
				}),
				/* @__PURE__ */ jsx(Section, {
					title: "Direitos do titular",
					children: /* @__PURE__ */ jsx("p", { children: "Você pode, a qualquer momento, solicitar acesso, correção, portabilidade, anonimização ou eliminação dos seus dados, além de revogar o consentimento previamente concedido." })
				}),
				/* @__PURE__ */ jsx(Section, {
					title: "Contato do responsável",
					children: /* @__PURE__ */ jsxs("p", { children: [
						"Responsável: Dr. Carlos Eduardo Almeida — OAB/RJ 256.624.",
						/* @__PURE__ */ jsx("br", {}),
						"E-mail para solicitações LGPD:",
						" ",
						/* @__PURE__ */ jsx("a", {
							href: "mailto:contato@cealmeida.adv.br",
							style: { color: "var(--gold)" },
							children: "contato@cealmeida.adv.br"
						}),
						"."
					] })
				}),
				/* @__PURE__ */ jsx(Section, {
					title: "Vigência",
					children: /* @__PURE__ */ jsx("p", { children: "Esta Política entra em vigor em 1º de janeiro de 2026 e pode ser atualizada a qualquer momento." })
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mt-12",
					children: /* @__PURE__ */ jsx(Link, {
						to: "/",
						className: "btn-outline-gold",
						children: "Voltar para a Home"
					})
				})
			]
		})
	})] });
}
//#endregion
export { PoliticaPage as component };
