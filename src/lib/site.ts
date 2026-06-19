export const WHATSAPP_NUMBER = "52XXXXXXXXXX";

export const whatsappMessage =
	"Hola, quiero agendar un diagnóstico para revisar campañas, sitio y medición.";

export const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

export const services = [
	{
		number: "01",
		title: "Paid Media",
		text: "Estructuramos, lanzamos y optimizamos campañas en Google Ads, Meta Ads y otros canales según el objetivo del negocio.",
		tags: ["Google Ads", "Meta Ads", "Optimización"],
		icon: "target",
	},
	{
		number: "02",
		title: "Web & Landing Pages",
		text: "Diseñamos sitios y páginas de aterrizaje pensadas para reputación, velocidad, claridad y conversión.",
		tags: ["UX / UI", "Desarrollo", "Conversión"],
		icon: "window",
	},
	{
		number: "03",
		title: "Tracking & Measurement",
		text: "Configuramos GA4, Google Tag Manager, pixeles, eventos, conversiones y UTMs para medir lo que realmente importa.",
		tags: ["GA4", "GTM", "Eventos"],
		icon: "pulse",
	},
	{
		number: "04",
		title: "Dashboards",
		text: "Creamos tableros ejecutivos para visualizar inversión, leads, conversiones, CPA, ROAS y performance por canal.",
		tags: ["Looker Studio", "KPIs", "Reporting"],
		icon: "chart",
	},
] as const;

export const processSteps = [
	["01", "Diagnóstico", "Revisamos campañas, sitio, medición y objetivos comerciales."],
	["02", "Estructura", "Definimos canales, landing, eventos, UTMs y tablero de control."],
	["03", "Implementación", "Configuramos campañas, tracking, sitio o landing y dashboard."],
	["04", "Optimización", "Analizamos datos, ajustamos inversión y mejoramos la conversión."],
	["05", "Reporting", "Entregamos una lectura clara de resultados y próximos pasos."],
] as const;

export const detailedServices = [
	"Gestión de Google Ads",
	"Gestión de Meta Ads",
	"Landing pages para campañas",
	"Sitios web institucionales",
	"Auditoría de tracking",
	"GA4 / GTM / pixeles",
	"Dashboards en Looker Studio",
	"Automatización básica de leads",
] as const;

export const industries = [
	"Retail y moda",
	"Restaurantes y hospitality",
	"Servicios profesionales",
	"Clínicas y wellness",
	"Educación",
	"E-commerce",
	"Negocios multisucursal",
] as const;
