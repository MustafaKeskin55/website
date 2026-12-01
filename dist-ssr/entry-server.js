import { StrictMode, createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { renderToString } from "react-dom/server";
import { ArrowRight, BatteryCharging, BellOff, BellRing, BookOpen, Calculator, CalendarDays, ChevronLeft, ChevronRight, Clock, Compass, ExternalLink, FileText, Hash, Mail, MapPin, Menu, Play, QrCode, Radio, RotateCcw, Search, ShieldCheck, Smartphone, Sparkles, Star, Vibrate, X } from "lucide-react";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
//#region web-src/data/seoMeta.ts
var ORIGIN = "https://muminpusulasi.keskindev.com";
var OG_IMAGE = `${ORIGIN}/images/00_app_icon_512x512.png`;
var STATIC_META = {
	"/": {
		title: "Mümin Pusulası — 81 İl Namaz Vakitleri, Kıble Pusulası ve Ezan Alarmı",
		description: "Türkiye 81 ili için internetsiz namaz vakitleri, zamanında çalan ezan alarmı, hassas kıble pusulası, 8 ana ekran kartı ve online zikirmatik.",
		canonical: `${ORIGIN}/`,
		ogType: "website",
		jsonLd: {
			"@context": "https://schema.org",
			"@graph": [{
				"@type": "SoftwareApplication",
				name: "Mümin Pusulası: Ezan & Kıble",
				operatingSystem: "Android",
				applicationCategory: "LifestyleApplication",
				offers: {
					"@type": "Offer",
					price: "0",
					priceCurrency: "TRY"
				},
				downloadUrl: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
				url: `${ORIGIN}/`,
				image: OG_IMAGE,
				inLanguage: "tr"
			}, {
				"@type": "FAQPage",
				mainEntity: [
					{
						"@type": "Question",
						name: "Mümin Pusulası internet olmadan namaz vakitlerini gösterir mi?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Evet. Türkiye’nin 81 ili ve ilçeleri için vakitler cihazınızda hesaplanır; internet bağlantısı olmadan yıl boyunca çalışır."
						}
					},
					{
						"@type": "Question",
						name: "Sabah ezanı alarmı telefon kilitliyken de çalar mı?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Evet. Sabah ezanı ve diğer vakit alarmları telefon derin uykudayken bile tam dakikasında çalacak şekilde tasarlanmıştır."
						}
					},
					{
						"@type": "Question",
						name: "Uygulamada kaç adet ana ekran kartı (widget) bulunuyor?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Toplam 8 kart bulunur: Namaz Vakitleri Tablosu (4x2), Sıradaki Vakit Sayacı (2x1), Günün Ayet ve Hadisi (4x2), Etkileşimli Zikirmatik (2x2), Kaza Namazı Özeti (3x2), Ramazan İftar & Sahur Sayacı (4x1), Günlük Dua Kartı (4x2) ve Günün Kıssası (4x2)."
						}
					},
					{
						"@type": "Question",
						name: "Konum ve ibadet bilgilerim başka bir yere gönderiliyor mu?",
						acceptedAnswer: {
							"@type": "Answer",
							text: "Hayır. Konum bilginiz yalnızca bulunduğunuz ile göre namaz vaktini ve kıble yönünü bulmak için kullanılır; kaza çetelesi ve zikir sayılarınız sadece kendi telefonunuzda saklanır."
						}
					}
				]
			}]
		}
	},
	"/namaz-vakitleri": {
		title: "81 İl Namaz Vakitleri & 30 Günlük Ezan Saatleri | Mümin Pusulası",
		description: "Türkiye’nin 81 ili için günlük namaz vakitleri, canlı imsak-akşam geri sayımı ve 30 günlük imsakiye tabloları.",
		canonical: `${ORIGIN}/namaz-vakitleri`,
		ogType: "website",
		jsonLd: {
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Ana Sayfa",
				item: `${ORIGIN}/`
			}, {
				"@type": "ListItem",
				position: 2,
				name: "81 İl Namaz Vakitleri",
				item: `${ORIGIN}/namaz-vakitleri`
			}]
		}
	},
	"/zikirmatik": {
		title: "Online Zikirmatik — Kayıtlı Tesbih Sayacı | Mümin Pusulası",
		description: "33, 99, 100 ve 1000 hedefli online zikirmatik. Sübhanallah, Elhamdülillah, Allahu Ekber, Salavat ve Arapça zikirlerle sayımınızı tarayıcıda kaydedin.",
		canonical: `${ORIGIN}/zikirmatik`,
		ogType: "website",
		jsonLd: {
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Ana Sayfa",
				item: `${ORIGIN}/`
			}, {
				"@type": "ListItem",
				position: 2,
				name: "Online Zikirmatik",
				item: `${ORIGIN}/zikirmatik`
			}]
		}
	},
	"/dini-gunler": {
		title: "2026 ve 2027 Dini Günler Takvimi — Kandiller ve Bayramlar | Mümin Pusulası",
		description: "2026–2027 Dini Günler Takvimi: Üç Aylar, Regaip, Miraç, Berat, Ramazan Başlangıcı, Kadir Gecesi, Ramazan ve Kurban Bayramı tarihleri ile canlı geri sayım.",
		canonical: `${ORIGIN}/dini-gunler`,
		ogType: "article",
		jsonLd: {
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Ana Sayfa",
				item: `${ORIGIN}/`
			}, {
				"@type": "ListItem",
				position: 2,
				name: "2026–2027 Dini Günler",
				item: `${ORIGIN}/dini-gunler`
			}]
		}
	},
	"/esmaul-husna": {
		title: "Esmâü’l-Hüsnâ — Allah’ın 99 İsmi, Arapça Yazılışı ve Anlamları | Mümin Pusulası",
		description: "Allah’ın 99 güzel ismi (Esmâü’l-Hüsnâ): Er-Rahmân’dan Es-Sabûr’a tüm 99 ismin Arapça yazılışı, okunuşu ve Türkçe anlamları ile hızlı arama.",
		canonical: `${ORIGIN}/esmaul-husna`,
		ogType: "article",
		jsonLd: {
			"@context": "https://schema.org",
			"@type": "Article",
			headline: "Esmâü’l-Hüsnâ: Allah’ın 99 İsmi, Arapça Yazılışı ve Türkçe Anlamları",
			inLanguage: "tr",
			author: {
				"@type": "Person",
				name: "Mustafa Keskin",
				url: "https://keskindev.com"
			},
			publisher: {
				"@type": "Organization",
				name: "Mümin Pusulası",
				url: `${ORIGIN}/`
			},
			mainEntityOfPage: `${ORIGIN}/esmaul-husna`
		}
	},
	"/kible-acilari": {
		title: "81 İl Kıble Açıları, Pusula Yönü ve Kâbe Mesafesi | Mümin Pusulası",
		description: "Türkiye 81 ili için kıble derecesi, pusula açısı, yön ve Kâbe mesafesi tablosu ile canlı kıble pusulası.",
		canonical: `${ORIGIN}/kible-acilari`,
		ogType: "article",
		jsonLd: {
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Ana Sayfa",
				item: `${ORIGIN}/`
			}, {
				"@type": "ListItem",
				position: 2,
				name: "81 İl Kıble Açıları",
				item: `${ORIGIN}/kible-acilari`
			}]
		}
	},
	"/kaza-namazi-hesaplama": {
		title: "Kaza Namazı Hesaplama Aracı — 5 Vakit ve Vitir | Mümin Pusulası",
		description: "Yıl, ay ve gün bazında Sabah, Öğle, İkindi, Akşam, Yatsı ve Vitir kaza namazı borcunuzu toplam rekât olarak hesaplayın.",
		canonical: `${ORIGIN}/kaza-namazi-hesaplama`,
		ogType: "website",
		jsonLd: {
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Ana Sayfa",
				item: `${ORIGIN}/`
			}, {
				"@type": "ListItem",
				position: 2,
				name: "Kaza Namazı Hesaplama",
				item: `${ORIGIN}/kaza-namazi-hesaplama`
			}]
		}
	},
	"/ezan-alarmi-doze-mode": {
		title: "Sabah Ezanı Alarmı Çalmıyor mu? Telefon Pil Ayarı Rehberi | Mümin Pusulası",
		description: "Samsung, Xiaomi, Huawei ve Oppo telefonlarda pil tasarrufu engelini kaldırarak sabah ezanı alarmlarının zamanında çalmasını sağlayın.",
		canonical: `${ORIGIN}/ezan-alarmi-doze-mode`,
		ogType: "article",
		jsonLd: {
			"@context": "https://schema.org",
			"@type": "Article",
			headline: "Sabah Ezanı Alarmı ve Telefon Pil Ayarı Rehberi",
			inLanguage: "tr",
			author: {
				"@type": "Person",
				name: "Mustafa Keskin",
				url: "https://keskindev.com"
			},
			publisher: {
				"@type": "Organization",
				name: "Mümin Pusulası",
				url: `${ORIGIN}/`
			},
			mainEntityOfPage: `${ORIGIN}/ezan-alarmi-doze-mode`
		}
	},
	"/android-namaz-widgetlari": {
		title: "8 Pratik Namaz Vakti ve Zikirmatik Ana Ekran Kartı | Mümin Pusulası",
		description: "Namaz Vakitleri Tablosu (4x2), Sıradaki Vakit Sayacı (2x1), Etkileşimli Zikirmatik (2x2), Ramazan Sayacı ve toplam 8 ana ekran kartı.",
		canonical: `${ORIGIN}/android-namaz-widgetlari`,
		ogType: "article",
		jsonLd: {
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Ana Sayfa",
				item: `${ORIGIN}/`
			}, {
				"@type": "ListItem",
				position: 2,
				name: "8 Ana Ekran Kartı (Widget)",
				item: `${ORIGIN}/android-namaz-widgetlari`
			}]
		}
	},
	"/privacy": {
		title: "Gizlilik Politikası ve Veri Güvenliği | Mümin Pusulası",
		description: "Mümin Pusulası gizlilik politikası: toplanan veriler, Quran Foundation API kullanımı, veri güvenliği, saklama süreleri ve hesap/veri silme hakları.",
		canonical: `${ORIGIN}/privacy`,
		ogType: "article",
		jsonLd: {
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Ana Sayfa",
				item: `${ORIGIN}/`
			}, {
				"@type": "ListItem",
				position: 2,
				name: "Gizlilik Politikası",
				item: `${ORIGIN}/privacy`
			}]
		}
	},
	"/kullanim-sartlari": {
		title: "Kullanım Şartları | Mümin Pusulası",
		description: "Mümin Pusulası uygulaması kullanım şartları: hizmet tanımı, Quran Foundation Kuran içeriği kullanım kuralları, sorumluluk reddi ve iletişim.",
		canonical: `${ORIGIN}/kullanim-sartlari`,
		ogType: "article",
		jsonLd: {
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [{
				"@type": "ListItem",
				position: 1,
				name: "Ana Sayfa",
				item: `${ORIGIN}/`
			}, {
				"@type": "ListItem",
				position: 2,
				name: "Kullanım Şartları",
				item: `${ORIGIN}/kullanim-sartlari`
			}]
		}
	}
};
function normalizePath(rawPath) {
	const clean = (rawPath || "/").split("?")[0].split("#")[0].trim();
	if (clean === "" || clean === "/index.html") return "/";
	const withoutHtml = clean.endsWith(".html") ? clean.slice(0, -5) : clean;
	return (withoutHtml.length > 1 && withoutHtml.endsWith("/") ? withoutHtml.slice(0, -1) : withoutHtml) || "/";
}
function getRouteSeo(rawPath) {
	const path = normalizePath(rawPath);
	if (STATIC_META[path]) return STATIC_META[path];
	return STATIC_META["/"];
}
//#endregion
//#region web-src/components/RouterContext.tsx
var RouterContext = createContext({
	path: "/",
	navigate: () => {}
});
function RouterProvider({ initialPath = "/", children }) {
	const [path, setPath] = useState(() => {
		if (typeof window !== "undefined") return normalizePath(window.location.pathname);
		return normalizePath(initialPath);
	});
	useEffect(() => {
		const onPopState = () => {
			setPath(normalizePath(window.location.pathname));
		};
		window.addEventListener("popstate", onPopState);
		return () => window.removeEventListener("popstate", onPopState);
	}, []);
	useEffect(() => {
		if (typeof document === "undefined") return;
		if (!path.startsWith("/namaz-vakitleri/")) {
			const seo = getRouteSeo(path);
			document.title = seo.title;
			const metaDesc = document.querySelector("meta[name=\"description\"]");
			if (metaDesc) metaDesc.setAttribute("content", seo.description);
		}
	}, [path]);
	const navigate = useCallback((to) => {
		if (typeof window === "undefined") return;
		if (to.startsWith("#")) {
			const target = document.getElementById(to.slice(1));
			if (target) {
				const y = target.getBoundingClientRect().top + window.scrollY - 82;
				window.scrollTo({
					top: Math.max(0, y),
					behavior: "smooth"
				});
			}
			return;
		}
		const nextPath = normalizePath(to);
		if (nextPath !== normalizePath(window.location.pathname)) {
			window.history.pushState({}, "", nextPath);
			setPath(nextPath);
			window.scrollTo({
				top: 0,
				behavior: "auto"
			});
		} else window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}, []);
	return /* @__PURE__ */ jsx(RouterContext.Provider, {
		value: {
			path,
			navigate
		},
		children
	});
}
function useRoute() {
	return useContext(RouterContext);
}
function Link({ href, onClick, children, ...rest }) {
	const { navigate } = useRoute();
	const handleClick = (e) => {
		if (onClick) onClick(e);
		if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0 || href.startsWith("http") || href.startsWith("mailto:") || rest.download !== void 0 || rest.target === "_blank") return;
		if (href.startsWith("/#")) {
			const hash = href.slice(1);
			if (normalizePath(window.location.pathname) === "/") {
				e.preventDefault();
				navigate(hash);
				return;
			}
		}
		e.preventDefault();
		navigate(href);
	};
	return /* @__PURE__ */ jsx("a", {
		href,
		onClick: handleClick,
		...rest,
		children
	});
}
//#endregion
//#region web-src/components/Layout.tsx
var NAV_ITEMS = [
	{
		href: "/namaz-vakitleri",
		label: "Namaz Vakitleri"
	},
	{
		href: "/zikirmatik",
		label: "Zikirmatik"
	},
	{
		href: "/kible-acilari",
		label: "Kıble"
	},
	{
		href: "/dini-gunler",
		label: "Dini Günler"
	},
	{
		href: "/esmaul-husna",
		label: "Esmâü’l-Hüsnâ"
	},
	{
		href: "/kaza-namazi-hesaplama",
		label: "Kaza Hesapla"
	}
];
function Layout({ children }) {
	const { path } = useRoute();
	const [drawerOpen, setDrawerOpen] = useState(false);
	useEffect(() => {
		setDrawerOpen(false);
	}, [path]);
	useEffect(() => {
		if (!drawerOpen) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") setDrawerOpen(false);
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [drawerOpen]);
	return /* @__PURE__ */ jsxs("div", {
		className: "flex min-h-screen flex-col bg-[#070E0B] text-[#F4F6F5]",
		children: [
			/* @__PURE__ */ jsx("a", {
				href: "#main-content",
				className: "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#E5C158] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#070E0B]",
				children: "İçeriğe geç"
			}),
			/* @__PURE__ */ jsx("header", {
				className: "sticky top-0 z-40 h-[64px] border-b border-white/[0.08] bg-[#070E0B]/85 backdrop-blur-xl sm:h-[68px]",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto flex h-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6",
					children: [
						/* @__PURE__ */ jsxs(Link, {
							href: "/",
							className: "flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3",
							children: [/* @__PURE__ */ jsx("img", {
								src: "/images/00_app_icon_512x512.png",
								alt: "Mümin Pusulası",
								width: 38,
								height: 38,
								className: "h-9 w-9 shrink-0 rounded-xl border border-[#E5C158]/35 object-cover shadow-sm"
							}), /* @__PURE__ */ jsxs("div", {
								className: "flex flex-col leading-tight",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-[15px] font-bold tracking-tight text-[#F4F6F5]",
									children: "Mümin Pusulası"
								}), /* @__PURE__ */ jsx("span", {
									className: "text-[11px] font-medium text-[#E5C158]",
									children: "Namaz Vakitleri & Kıble"
								})]
							})]
						}),
						/* @__PURE__ */ jsx("nav", {
							"aria-label": "Ana Menü",
							className: "hidden items-center gap-1 lg:flex",
							children: NAV_ITEMS.map((item) => {
								const active = path === item.href || item.href === "/namaz-vakitleri" && path.startsWith("/namaz-vakitleri/");
								return /* @__PURE__ */ jsx(Link, {
									href: item.href,
									"aria-current": active ? "page" : void 0,
									className: `rounded-full px-3.5 py-2 text-[13.5px] font-medium transition ${active ? "bg-[#12241C] text-[#E5C158] ring-1 ring-[#E5C158]/30" : "text-[#B6C7BE] hover:bg-white/[0.06] hover:text-white"}`,
									children: item.label
								}, item.href);
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2",
							children: [
								/* @__PURE__ */ jsxs("a", {
									href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-[#158058] px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#199969] sm:hidden",
									children: [/* @__PURE__ */ jsx(Smartphone, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ jsx("span", { children: "İndir" })]
								}),
								/* @__PURE__ */ jsxs("a", {
									href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "hidden items-center gap-2 rounded-full border border-emerald-400/25 bg-[#158058] px-4 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#199969] sm:inline-flex",
									children: [/* @__PURE__ */ jsx(Smartphone, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ jsx("span", { children: "Google Play’den İndir" })]
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setDrawerOpen(true),
									"aria-label": "Menüyü Aç",
									"aria-expanded": drawerOpen,
									className: "inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#0D1B15] text-[#F4F6F5] transition hover:border-[#E5C158]/35 lg:hidden",
									children: /* @__PURE__ */ jsx(Menu, { className: "h-5 w-5" })
								})
							]
						})
					]
				})
			}),
			drawerOpen && /* @__PURE__ */ jsxs("div", {
				className: "fixed inset-0 z-50 lg:hidden",
				role: "dialog",
				"aria-modal": "true",
				children: [/* @__PURE__ */ jsx("div", {
					className: "absolute inset-0 bg-black/70 backdrop-blur-sm",
					onClick: () => setDrawerOpen(false)
				}), /* @__PURE__ */ jsxs("div", {
					className: "absolute inset-y-0 right-0 flex w-full max-w-xs flex-col border-l border-white/10 bg-[#0D1B15] p-5 shadow-2xl",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-3",
								children: [/* @__PURE__ */ jsx("img", {
									src: "/images/00_app_icon_512x512.png",
									alt: "Mümin Pusulası",
									width: 34,
									height: 34,
									className: "h-8 w-8 rounded-lg border border-[#E5C158]/35"
								}), /* @__PURE__ */ jsxs("div", {
									className: "leading-tight",
									children: [/* @__PURE__ */ jsx("div", {
										className: "text-sm font-bold text-white",
										children: "Mümin Pusulası"
									}), /* @__PURE__ */ jsx("div", {
										className: "text-[11px] text-[#E5C158]",
										children: "Ücretsiz İbadet Rehberi"
									})]
								})]
							}), /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => setDrawerOpen(false),
								"aria-label": "Menüyü Kapat",
								className: "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#12241C] text-[#B6C7BE]",
								children: /* @__PURE__ */ jsx(X, { className: "h-4 w-4" })
							})]
						}),
						/* @__PURE__ */ jsxs("nav", {
							className: "flex flex-1 flex-col gap-1 overflow-y-auto",
							children: [
								/* @__PURE__ */ jsx(Link, {
									href: "/",
									className: `rounded-xl px-3.5 py-3 text-sm font-medium ${path === "/" ? "bg-[#12241C] text-[#E5C158]" : "text-[#B6C7BE] hover:bg-white/[0.05]"}`,
									children: "Ana Sayfa"
								}),
								NAV_ITEMS.map((item) => {
									const active = path === item.href || item.href === "/namaz-vakitleri" && path.startsWith("/namaz-vakitleri/");
									return /* @__PURE__ */ jsx(Link, {
										href: item.href,
										className: `rounded-xl px-3.5 py-3 text-sm font-medium ${active ? "bg-[#12241C] text-[#E5C158]" : "text-[#B6C7BE] hover:bg-white/[0.05]"}`,
										children: item.label
									}, item.href);
								}),
								/* @__PURE__ */ jsx(Link, {
									href: "/android-namaz-widgetlari",
									className: `rounded-xl px-3.5 py-3 text-sm font-medium ${path === "/android-namaz-widgetlari" ? "bg-[#12241C] text-[#E5C158]" : "text-[#B6C7BE] hover:bg-white/[0.05]"}`,
									children: "Ana Ekran Kartları (Widget)"
								}),
								/* @__PURE__ */ jsx(Link, {
									href: "/ezan-alarmi-doze-mode",
									className: `rounded-xl px-3.5 py-3 text-sm font-medium ${path === "/ezan-alarmi-doze-mode" ? "bg-[#12241C] text-[#E5C158]" : "text-[#B6C7BE] hover:bg-white/[0.05]"}`,
									children: "Sabah Ezanı Alarm Ayarları"
								})
							]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-4 flex flex-col gap-2.5 border-t border-white/[0.08] pt-4",
							children: /* @__PURE__ */ jsxs("a", {
								href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex items-center justify-center gap-2 rounded-xl bg-[#158058] px-4 py-3 text-sm font-semibold text-white",
								children: [/* @__PURE__ */ jsx(Smartphone, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", { children: "Google Play’den İndir" })]
							})
						})
					]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "flex-1",
				children
			}),
			/* @__PURE__ */ jsx("footer", {
				className: "border-t border-white/[0.08] bg-[#040907] py-12 sm:py-14",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-6xl px-4 sm:px-6",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ jsxs(Link, {
										href: "/",
										className: "inline-flex items-center gap-3",
										children: [/* @__PURE__ */ jsx("img", {
											src: "/images/00_app_icon_512x512.png",
											alt: "Mümin Pusulası",
											width: 34,
											height: 34,
											className: "h-8 w-8 rounded-lg border border-[#E5C158]/30"
										}), /* @__PURE__ */ jsx("span", {
											className: "text-base font-bold text-[#F4F6F5]",
											children: "Mümin Pusulası"
										})]
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-xs leading-relaxed text-[#8A9E94]",
										children: "81 il için internetsiz namaz vakitleri, zamanında çalan ezan alarmları, hassas kıble pusulası ve ana ekran kartları sunan ücretsiz ibadet rehberi."
									}),
									/* @__PURE__ */ jsx("p", {
										className: "text-[11px] leading-relaxed text-[#657970]",
										children: "Bağımsız bir uygulamadır; resmi kurumlarla kurumsal bağı bulunmaz."
									})
								]
							}),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
								className: "mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#E5C158]",
								children: "İbadet Araçları"
							}), /* @__PURE__ */ jsxs("ul", {
								className: "space-y-2.5 text-sm text-[#A5B8AE]",
								children: [
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										href: "/namaz-vakitleri",
										className: "transition hover:text-white",
										children: "81 İl Namaz Vakitleri"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										href: "/zikirmatik",
										className: "transition hover:text-white",
										children: "Online Zikirmatik"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										href: "/kible-acilari",
										className: "transition hover:text-white",
										children: "81 İl Kıble Açıları"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										href: "/dini-gunler",
										className: "transition hover:text-white",
										children: "2026–2027 Dini Günler"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										href: "/esmaul-husna",
										className: "transition hover:text-white",
										children: "Esmâü’l-Hüsnâ (99 İsim)"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										href: "/kaza-namazi-hesaplama",
										className: "transition hover:text-white",
										children: "Kaza Namazı Hesaplama"
									}) })
								]
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
								className: "mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#E5C158]",
								children: "Uygulama & Yardım"
							}), /* @__PURE__ */ jsxs("ul", {
								className: "space-y-2.5 text-sm text-[#A5B8AE]",
								children: [
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										href: "/android-namaz-widgetlari",
										className: "transition hover:text-white",
										children: "8 Ana Ekran Kartı (Widget)"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										href: "/ezan-alarmi-doze-mode",
										className: "transition hover:text-white",
										children: "Sabah Ezanı Alarm Ayarları"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
										href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex items-center gap-1.5 transition hover:text-white",
										children: [/* @__PURE__ */ jsx("span", { children: "Google Play Mağaza Sayfası" }), /* @__PURE__ */ jsx(ExternalLink, { className: "h-3.5 w-3.5 text-[#E5C158]" })]
									}) })
								]
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h4", {
								className: "mb-3.5 text-xs font-semibold uppercase tracking-wider text-[#E5C158]",
								children: "Gizlilik ve İletişim"
							}), /* @__PURE__ */ jsxs("ul", {
								className: "space-y-2.5 text-sm text-[#A5B8AE]",
								children: [
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, {
										href: "/privacy",
										className: "inline-flex items-center gap-1.5 transition hover:text-white",
										children: [/* @__PURE__ */ jsx(ShieldCheck, { className: "h-4 w-4 text-emerald-400" }), /* @__PURE__ */ jsx("span", { children: "Gizlilik Politikası" })]
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, {
										href: "/kullanim-sartlari",
										className: "inline-flex items-center gap-1.5 transition hover:text-white",
										children: [/* @__PURE__ */ jsx(FileText, { className: "h-4 w-4 text-emerald-400" }), /* @__PURE__ */ jsx("span", { children: "Kullanım Şartları" })]
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs("a", {
										href: "mailto:destek@muminpusulasi.com",
										className: "inline-flex items-center gap-1.5 text-[#E5C158] transition hover:text-[#f2d67c]",
										children: [/* @__PURE__ */ jsx(Mail, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", { children: "destek@muminpusulasi.com" })]
									}) }),
									/* @__PURE__ */ jsx("li", {
										className: "text-xs text-[#657970]",
										children: "Geliştirici: Mustafa Keskin (keskindev.com)"
									})
								]
							})] })
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-[#6E8278]",
						children: [/* @__PURE__ */ jsx("span", { children: "© 2026 Mümin Pusulası. Tüm hakları saklıdır." }), /* @__PURE__ */ jsx("span", { children: "Türkiye’nin 81 ili için ücretsiz ibadet rehberi" })]
					})]
				})
			})
		]
	});
}
//#endregion
//#region src/prayer-engine.js
var KAABA_LAT = 21.422477;
var KAABA_LNG = 39.826181;
var ALL_81_CITIES$1 = [
	{
		plate: 1,
		name: "Adana",
		slug: "adana",
		lat: 37,
		lng: 35.3213
	},
	{
		plate: 2,
		name: "Adıyaman",
		slug: "adiyaman",
		lat: 37.7648,
		lng: 38.2786
	},
	{
		plate: 3,
		name: "Afyonkarahisar",
		slug: "afyonkarahisar",
		lat: 38.7507,
		lng: 30.5567
	},
	{
		plate: 4,
		name: "Ağrı",
		slug: "agri",
		lat: 39.7191,
		lng: 43.0503
	},
	{
		plate: 5,
		name: "Amasya",
		slug: "amasya",
		lat: 40.6534,
		lng: 35.8331
	},
	{
		plate: 6,
		name: "Ankara",
		slug: "ankara",
		lat: 39.9334,
		lng: 32.8597
	},
	{
		plate: 7,
		name: "Antalya",
		slug: "antalya",
		lat: 36.8969,
		lng: 30.7133
	},
	{
		plate: 8,
		name: "Artvin",
		slug: "artvin",
		lat: 41.1828,
		lng: 41.8183
	},
	{
		plate: 9,
		name: "Aydın",
		slug: "aydin",
		lat: 37.856,
		lng: 27.8416
	},
	{
		plate: 10,
		name: "Balıkesir",
		slug: "balikesir",
		lat: 39.6484,
		lng: 27.8826
	},
	{
		plate: 11,
		name: "Bilecik",
		slug: "bilecik",
		lat: 40.1426,
		lng: 29.9793
	},
	{
		plate: 12,
		name: "Bingöl",
		slug: "bingol",
		lat: 38.8854,
		lng: 40.4983
	},
	{
		plate: 13,
		name: "Bitlis",
		slug: "bitlis",
		lat: 38.4006,
		lng: 42.1095
	},
	{
		plate: 14,
		name: "Bolu",
		slug: "bolu",
		lat: 40.735,
		lng: 31.6061
	},
	{
		plate: 15,
		name: "Burdur",
		slug: "burdur",
		lat: 37.7203,
		lng: 30.2908
	},
	{
		plate: 16,
		name: "Bursa",
		slug: "bursa",
		lat: 40.1885,
		lng: 29.061
	},
	{
		plate: 17,
		name: "Çanakkale",
		slug: "canakkale",
		lat: 40.1553,
		lng: 26.4142
	},
	{
		plate: 18,
		name: "Çankırı",
		slug: "cankiri",
		lat: 40.6013,
		lng: 33.6134
	},
	{
		plate: 19,
		name: "Çorum",
		slug: "corum",
		lat: 40.5506,
		lng: 34.9556
	},
	{
		plate: 20,
		name: "Denizli",
		slug: "denizli",
		lat: 37.7765,
		lng: 29.0864
	},
	{
		plate: 21,
		name: "Diyarbakır",
		slug: "diyarbakir",
		lat: 37.9144,
		lng: 40.2306
	},
	{
		plate: 22,
		name: "Edirne",
		slug: "edirne",
		lat: 41.6768,
		lng: 26.5603
	},
	{
		plate: 23,
		name: "Elazığ",
		slug: "elazig",
		lat: 38.681,
		lng: 39.2264
	},
	{
		plate: 24,
		name: "Erzincan",
		slug: "erzincan",
		lat: 39.75,
		lng: 39.5
	},
	{
		plate: 25,
		name: "Erzurum",
		slug: "erzurum",
		lat: 39.9043,
		lng: 41.2679
	},
	{
		plate: 26,
		name: "Eskişehir",
		slug: "eskisehir",
		lat: 39.7767,
		lng: 30.5206
	},
	{
		plate: 27,
		name: "Gaziantep",
		slug: "gaziantep",
		lat: 37.0662,
		lng: 37.3833
	},
	{
		plate: 28,
		name: "Giresun",
		slug: "giresun",
		lat: 40.9128,
		lng: 38.3895
	},
	{
		plate: 29,
		name: "Gümüşhane",
		slug: "gumushane",
		lat: 40.46,
		lng: 39.47
	},
	{
		plate: 30,
		name: "Hakkâri",
		slug: "hakkari",
		lat: 37.5833,
		lng: 43.7333
	},
	{
		plate: 31,
		name: "Hatay",
		slug: "hatay",
		lat: 36.2023,
		lng: 36.1613
	},
	{
		plate: 32,
		name: "Isparta",
		slug: "isparta",
		lat: 37.7648,
		lng: 30.5566
	},
	{
		plate: 33,
		name: "Mersin",
		slug: "mersin",
		lat: 36.8121,
		lng: 34.6415
	},
	{
		plate: 34,
		name: "İstanbul",
		slug: "istanbul",
		lat: 41.0082,
		lng: 28.9784
	},
	{
		plate: 35,
		name: "İzmir",
		slug: "izmir",
		lat: 38.4237,
		lng: 27.1428
	},
	{
		plate: 36,
		name: "Kars",
		slug: "kars",
		lat: 40.6167,
		lng: 43.1
	},
	{
		plate: 37,
		name: "Kastamonu",
		slug: "kastamonu",
		lat: 41.3887,
		lng: 33.7827
	},
	{
		plate: 38,
		name: "Kayseri",
		slug: "kayseri",
		lat: 38.7312,
		lng: 35.4787
	},
	{
		plate: 39,
		name: "Kırklareli",
		slug: "kirklareli",
		lat: 41.7333,
		lng: 27.2167
	},
	{
		plate: 40,
		name: "Kırşehir",
		slug: "kirsehir",
		lat: 39.1425,
		lng: 34.1709
	},
	{
		plate: 41,
		name: "Kocaeli",
		slug: "kocaeli",
		lat: 40.8533,
		lng: 29.8815
	},
	{
		plate: 42,
		name: "Konya",
		slug: "konya",
		lat: 37.8746,
		lng: 32.4932
	},
	{
		plate: 43,
		name: "Kütahya",
		slug: "kutahya",
		lat: 39.4167,
		lng: 29.9833
	},
	{
		plate: 44,
		name: "Malatya",
		slug: "malatya",
		lat: 38.3552,
		lng: 38.3095
	},
	{
		plate: 45,
		name: "Manisa",
		slug: "manisa",
		lat: 38.6191,
		lng: 27.4289
	},
	{
		plate: 46,
		name: "Kahramanmaraş",
		slug: "kahramanmaras",
		lat: 37.5858,
		lng: 36.9371
	},
	{
		plate: 47,
		name: "Mardin",
		slug: "mardin",
		lat: 37.3212,
		lng: 40.7245
	},
	{
		plate: 48,
		name: "Muğla",
		slug: "mugla",
		lat: 37.2153,
		lng: 28.3636
	},
	{
		plate: 49,
		name: "Muş",
		slug: "mus",
		lat: 38.7432,
		lng: 41.5064
	},
	{
		plate: 50,
		name: "Nevşehir",
		slug: "nevsehir",
		lat: 38.6244,
		lng: 34.7141
	},
	{
		plate: 51,
		name: "Niğde",
		slug: "nigde",
		lat: 37.9667,
		lng: 34.6833
	},
	{
		plate: 52,
		name: "Ordu",
		slug: "ordu",
		lat: 40.9839,
		lng: 37.8764
	},
	{
		plate: 53,
		name: "Rize",
		slug: "rize",
		lat: 41.0201,
		lng: 40.5234
	},
	{
		plate: 54,
		name: "Sakarya",
		slug: "sakarya",
		lat: 40.7569,
		lng: 30.3783
	},
	{
		plate: 55,
		name: "Samsun",
		slug: "samsun",
		lat: 41.2867,
		lng: 36.33
	},
	{
		plate: 56,
		name: "Siirt",
		slug: "siirt",
		lat: 37.9333,
		lng: 41.95
	},
	{
		plate: 57,
		name: "Sinop",
		slug: "sinop",
		lat: 42.0231,
		lng: 35.1531
	},
	{
		plate: 58,
		name: "Sivas",
		slug: "sivas",
		lat: 39.7477,
		lng: 37.0179
	},
	{
		plate: 59,
		name: "Tekirdağ",
		slug: "tekirdag",
		lat: 40.9833,
		lng: 27.5167
	},
	{
		plate: 60,
		name: "Tokat",
		slug: "tokat",
		lat: 40.3167,
		lng: 36.55
	},
	{
		plate: 61,
		name: "Trabzon",
		slug: "trabzon",
		lat: 41.0027,
		lng: 39.7168
	},
	{
		plate: 62,
		name: "Tunceli",
		slug: "tunceli",
		lat: 39.1079,
		lng: 39.5401
	},
	{
		plate: 63,
		name: "Şanlıurfa",
		slug: "sanliurfa",
		lat: 37.1674,
		lng: 38.7955
	},
	{
		plate: 64,
		name: "Uşak",
		slug: "usak",
		lat: 38.6823,
		lng: 29.4082
	},
	{
		plate: 65,
		name: "Van",
		slug: "van",
		lat: 38.4891,
		lng: 43.4089
	},
	{
		plate: 66,
		name: "Yozgat",
		slug: "yozgat",
		lat: 39.8181,
		lng: 34.8147
	},
	{
		plate: 67,
		name: "Zonguldak",
		slug: "zonguldak",
		lat: 41.4564,
		lng: 31.7987
	},
	{
		plate: 68,
		name: "Aksaray",
		slug: "aksaray",
		lat: 38.3687,
		lng: 34.037
	},
	{
		plate: 69,
		name: "Bayburt",
		slug: "bayburt",
		lat: 40.2552,
		lng: 40.2249
	},
	{
		plate: 70,
		name: "Karaman",
		slug: "karaman",
		lat: 37.1759,
		lng: 33.2287
	},
	{
		plate: 71,
		name: "Kırıkkale",
		slug: "kirikkale",
		lat: 39.8468,
		lng: 33.5153
	},
	{
		plate: 72,
		name: "Batman",
		slug: "batman",
		lat: 37.8812,
		lng: 41.1294
	},
	{
		plate: 73,
		name: "Şırnak",
		slug: "sirnak",
		lat: 37.5164,
		lng: 42.4611
	},
	{
		plate: 74,
		name: "Bartın",
		slug: "bartin",
		lat: 41.6344,
		lng: 32.3375
	},
	{
		plate: 75,
		name: "Ardahan",
		slug: "ardahan",
		lat: 41.1105,
		lng: 42.7022
	},
	{
		plate: 76,
		name: "Iğdır",
		slug: "igdir",
		lat: 39.9196,
		lng: 44.0454
	},
	{
		plate: 77,
		name: "Yalova",
		slug: "yalova",
		lat: 40.65,
		lng: 29.2667
	},
	{
		plate: 78,
		name: "Karabük",
		slug: "karabuk",
		lat: 41.2061,
		lng: 32.6204
	},
	{
		plate: 79,
		name: "Kilis",
		slug: "kilis",
		lat: 36.7184,
		lng: 37.1212
	},
	{
		plate: 80,
		name: "Osmaniye",
		slug: "osmaniye",
		lat: 37.0742,
		lng: 36.2478
	},
	{
		plate: 81,
		name: "Düzce",
		slug: "duzce",
		lat: 40.8438,
		lng: 31.1565
	}
];
var SLUG_MAP = new Map(ALL_81_CITIES$1.map((c) => [c.slug, c]));
function getCityBySlug$1(slug) {
	if (!slug) return null;
	return SLUG_MAP.get(String(slug).trim().toLowerCase()) || null;
}
function toRad(deg) {
	return deg * Math.PI / 180;
}
function toDeg(rad) {
	return rad * 180 / Math.PI;
}
function getTurkeyNow$1() {
	const now = /* @__PURE__ */ new Date();
	const utcMs = now.getTime() + now.getTimezoneOffset() * 6e4;
	return new Date(utcMs + 108e5);
}
function getTurkeyTodayParts$1() {
	const tr = getTurkeyNow$1();
	return {
		year: tr.getFullYear(),
		month: tr.getMonth() + 1,
		day: tr.getDate(),
		hours: tr.getHours(),
		minutes: tr.getMinutes(),
		seconds: tr.getSeconds(),
		iso: `${tr.getFullYear()}-${String(tr.getMonth() + 1).padStart(2, "0")}-${String(tr.getDate()).padStart(2, "0")}`
	};
}
function getDayOfYear(year, month, day) {
	const start = Date.UTC(year, 0, 0);
	const current = Date.UTC(year, month - 1, day);
	return Math.floor((current - start) / 864e5);
}
function decimalToHHMM(dec) {
	let normalized = dec;
	while (normalized < 0) normalized += 24;
	while (normalized >= 24) normalized -= 24;
	let hours = Math.floor(normalized);
	let minutes = Math.round((normalized - hours) * 60);
	if (minutes >= 60) {
		minutes = 0;
		hours = (hours + 1) % 24;
	}
	return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}
function calculatePrayerTimes$1(city, year, month, day) {
	const dayOfYear = getDayOfYear(year, month, day);
	const b = 2 * Math.PI * (dayOfYear - 81) / 365;
	const declination = toRad(23.45) * Math.sin(b);
	const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
	const noon = 15 - city.lng / 15 - eot / 60;
	const latRad = toRad(city.lat);
	function getHourAngle(angleDegrees) {
		const angleRad = toRad(angleDegrees);
		const cosH = (Math.sin(angleRad) - Math.sin(latRad) * Math.sin(declination)) / (Math.cos(latRad) * Math.cos(declination));
		return toDeg(Math.acos(Math.max(-1, Math.min(1, cosH)))) / 15;
	}
	const fajrHA = getHourAngle(-18);
	const sunriseHA = getHourAngle(-.833);
	const noonAltitude = Math.PI / 2 - Math.abs(latRad - declination);
	const noonShadow = 1 / Math.tan(noonAltitude);
	const asrHA = getHourAngle(toDeg(Math.atan(1 / (1 + noonShadow))));
	const sunsetHA = sunriseHA;
	const ishaHA = getHourAngle(-17);
	return {
		imsak: decimalToHHMM(noon - fajrHA - 2 / 60),
		gunes: decimalToHHMM(noon - sunriseHA - 7 / 60),
		ogle: decimalToHHMM(noon + 5.5 / 60),
		ikindi: decimalToHHMM(noon + asrHA + 4.5 / 60),
		aksam: decimalToHHMM(noon + sunsetHA + 7.5 / 60),
		yatsi: decimalToHHMM(noon + ishaHA + 2 / 60)
	};
}
var MONTHS_TR = [
	"Ocak",
	"Şubat",
	"Mart",
	"Nisan",
	"Mayıs",
	"Haziran",
	"Temmuz",
	"Ağustos",
	"Eylül",
	"Ekim",
	"Kasım",
	"Aralık"
];
var DAYS_TR = [
	"Pazar",
	"Pazartesi",
	"Salı",
	"Çarşamba",
	"Perşembe",
	"Cuma",
	"Cumartesi"
];
function formatTurkishDate$1(year, month, day) {
	const dt = new Date(Date.UTC(year, month - 1, day));
	return `${day} ${MONTHS_TR[month - 1]} ${year} ${DAYS_TR[dt.getUTCDay()]}`;
}
function calculate30Days$1(city, startYear, startMonth, startDay) {
	const baseMs = Date.UTC(startYear, startMonth - 1, startDay);
	const rows = [];
	for (let i = 0; i < 30; i++) {
		const d = new Date(baseMs + i * 864e5);
		const y = d.getUTCFullYear();
		const m = d.getUTCMonth() + 1;
		const day = d.getUTCDate();
		rows.push({
			year: y,
			month: m,
			day,
			dateLabel: `${day} ${MONTHS_TR[m - 1]}`,
			dayName: DAYS_TR[d.getUTCDay()],
			isToday: i === 0,
			times: calculatePrayerTimes$1(city, y, m, day)
		});
	}
	return rows;
}
function calculateQiblaInfo$1(city) {
	const phi1 = toRad(city.lat);
	const phi2 = toRad(KAABA_LAT);
	const dl = toRad(KAABA_LNG - city.lng);
	const y = Math.sin(dl);
	const x = Math.cos(phi1) * Math.tan(phi2) - Math.sin(phi1) * Math.cos(dl);
	const trueDeg = (toDeg(Math.atan2(y, x)) + 360) % 360;
	const magDeg = (trueDeg - 5.5 + 360) % 360;
	let dir = "Kuzey";
	if (trueDeg >= 22.5 && trueDeg < 67.5) dir = "Kuzeydoğu";
	else if (trueDeg >= 67.5 && trueDeg < 112.5) dir = "Doğu";
	else if (trueDeg >= 112.5 && trueDeg < 157.5) dir = "Güneydoğu";
	else if (trueDeg >= 157.5 && trueDeg < 202.5) dir = "Güney";
	else if (trueDeg >= 202.5 && trueDeg < 247.5) dir = "Güneybatı";
	else if (trueDeg >= 247.5 && trueDeg < 292.5) dir = "Batı";
	else if (trueDeg >= 292.5 && trueDeg < 337.5) dir = "Kuzeybatı";
	const dLat = toRad(KAABA_LAT - city.lat);
	const dLon = toRad(KAABA_LNG - city.lng);
	const a = Math.sin(dLat / 2) ** 2 + Math.cos(phi1) * Math.cos(phi2) * Math.sin(dLon / 2) ** 2;
	const km = Math.round(12742 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
	return {
		trueDeg: Number(trueDeg.toFixed(1)),
		trueLabel: `${trueDeg.toFixed(1).replace(".", ",")}°`,
		magLabel: `${magDeg.toFixed(1).replace(".", ",")}°`,
		dir,
		km,
		kmLabel: new Intl.NumberFormat("tr-TR").format(km)
	};
}
//#endregion
//#region web-src/lib/prayerEngine.ts
var ALL_81_CITIES = ALL_81_CITIES$1;
function getCityBySlug(slug) {
	return getCityBySlug$1(slug);
}
function getTurkeyNow() {
	return getTurkeyNow$1();
}
function getTurkeyTodayParts() {
	return getTurkeyTodayParts$1();
}
function calculatePrayerTimes(city, year, month, day) {
	return calculatePrayerTimes$1(city, year, month, day);
}
function calculate30Days(city, startYear, startMonth, startDay) {
	return calculate30Days$1(city, startYear, startMonth, startDay);
}
function calculateQiblaInfo(city) {
	return calculateQiblaInfo$1(city);
}
function formatTurkishDate(year, month, day) {
	return formatTurkishDate$1(year, month, day);
}
var PRAYER_LABELS = [
	{
		key: "imsak",
		label: "İmsak",
		arabic: "الفجر"
	},
	{
		key: "gunes",
		label: "Güneş",
		arabic: "الشروق"
	},
	{
		key: "ogle",
		label: "Öğle",
		arabic: "الظهر"
	},
	{
		key: "ikindi",
		label: "İkindi",
		arabic: "العصر"
	},
	{
		key: "aksam",
		label: "Akşam",
		arabic: "المغرب"
	},
	{
		key: "yatsi",
		label: "Yatsı",
		arabic: "العشاء"
	}
];
function hhmmToSeconds(hhmm) {
	const [h, m] = hhmm.split(":").map((n) => Number.parseInt(n, 10));
	return (h || 0) * 3600 + (m || 0) * 60;
}
function getNextPrayerCountdown(times, trNow = getTurkeyNow(), tomorrowImsak) {
	const nowSec = trNow.getHours() * 3600 + trNow.getMinutes() * 60 + trNow.getSeconds();
	const order = [
		{
			key: "imsak",
			label: "İmsak"
		},
		{
			key: "gunes",
			label: "Güneş"
		},
		{
			key: "ogle",
			label: "Öğle"
		},
		{
			key: "ikindi",
			label: "İkindi"
		},
		{
			key: "aksam",
			label: "Akşam"
		},
		{
			key: "yatsi",
			label: "Yatsı"
		}
	];
	let nextKey = "imsak";
	let nextLabel = "İmsak";
	let nextTime = tomorrowImsak || times.imsak;
	let diffSec = 0;
	let found = false;
	for (const item of order) {
		const targetSec = hhmmToSeconds(times[item.key]);
		if (targetSec > nowSec) {
			nextKey = item.key;
			nextLabel = item.label;
			nextTime = times[item.key];
			diffSec = targetSec - nowSec;
			found = true;
			break;
		}
	}
	if (!found) {
		const tomorrowSec = hhmmToSeconds(tomorrowImsak || times.imsak) + 86400;
		diffSec = Math.max(0, tomorrowSec - nowSec);
	}
	const hh = Math.floor(diffSec / 3600);
	const mm = Math.floor(diffSec % 3600 / 60);
	const ss = diffSec % 60;
	const remainingFormatted = `${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
	return {
		nextKey,
		nextLabel,
		nextTime,
		remainingFormatted
	};
}
//#endregion
//#region web-src/components/LivePrayerStrip.tsx
function LivePrayerStrip({ defaultSlug = "istanbul" }) {
	const [selectedSlug, setSelectedSlug] = useState(() => {
		if (typeof window !== "undefined") {
			const saved = window.localStorage.getItem("mp_selected_city_slug");
			if (saved && getCityBySlug(saved)) return saved;
		}
		return defaultSlug;
	});
	const [trNow, setTrNow] = useState(() => getTurkeyNow());
	useEffect(() => {
		const id = window.setInterval(() => {
			setTrNow(getTurkeyNow());
		}, 1e3);
		return () => window.clearInterval(id);
	}, []);
	const city = getCityBySlug(selectedSlug) || ALL_81_CITIES[33];
	const y = trNow.getFullYear();
	const m = trNow.getMonth() + 1;
	const d = trNow.getDate();
	const times = calculatePrayerTimes(city, y, m, d);
	const tomorrow = new Date(Date.UTC(y, m - 1, d) + 864e5);
	const countdown = getNextPrayerCountdown(times, trNow, calculatePrayerTimes(city, tomorrow.getUTCFullYear(), tomorrow.getUTCMonth() + 1, tomorrow.getUTCDate()).imsak);
	const handleCityChange = (slug) => {
		setSelectedSlug(slug);
		if (typeof window !== "undefined") window.localStorage.setItem("mp_selected_city_slug", slug);
	};
	return /* @__PURE__ */ jsxs("div", {
		className: "rounded-2xl border border-white/[0.09] bg-[#0D1B15]/95 p-4 shadow-xl sm:p-5",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "mb-3.5 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-2.5",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-1.5",
						children: [/* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4 text-[#E5C158]" }), /* @__PURE__ */ jsx("label", {
							htmlFor: "hero-city-select",
							className: "text-xs font-semibold uppercase tracking-wider text-[#94A89E]",
							children: "İl Seçin"
						})]
					}), /* @__PURE__ */ jsx("select", {
						id: "hero-city-select",
						value: city.slug,
						onChange: (e) => handleCityChange(e.target.value),
						className: "min-h-[44px] w-full flex-1 rounded-xl border border-white/15 bg-[#12241C] px-3.5 py-2 text-base font-semibold text-[#F4F6F5] outline-none transition focus:border-[#E5C158] sm:w-auto sm:flex-initial sm:rounded-full sm:py-1.5 sm:text-sm",
						children: ALL_81_CITIES.map((c) => /* @__PURE__ */ jsxs("option", {
							value: c.slug,
							className: "bg-[#0D1B15] text-[#F4F6F5]",
							children: [
								String(c.plate).padStart(2, "0"),
								" — ",
								c.name
							]
						}, c.slug))
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex items-center justify-between gap-2 rounded-full border border-[#E5C158]/25 bg-[#12241C] px-3.5 py-2 text-xs sm:justify-start sm:py-1.5",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ jsx("span", { className: "h-2 w-2 rounded-full bg-emerald-400" }), /* @__PURE__ */ jsxs("span", {
							className: "text-[#94A89E]",
							children: [
								"Sıradaki (",
								countdown.nextLabel,
								"):"
							]
						})]
					}), /* @__PURE__ */ jsx("strong", {
						className: "font-mono font-bold tabular-nums text-[#E5C158]",
						children: countdown.remainingFormatted
					})]
				})]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-3 gap-2 sm:grid-cols-6",
				children: PRAYER_LABELS.map((item) => {
					const isNext = item.key === countdown.nextKey;
					return /* @__PURE__ */ jsxs("div", {
						className: `flex flex-col items-center rounded-xl border px-2 py-2.5 text-center transition ${isNext ? "border-[#E5C158]/70 bg-[#E5C158]/10 shadow-sm" : "border-white/[0.06] bg-[#12241C]/80"}`,
						children: [/* @__PURE__ */ jsx("span", {
							className: `text-[11px] font-medium ${isNext ? "text-[#E5C158]" : "text-[#8FA59A]"}`,
							children: item.label
						}), /* @__PURE__ */ jsx("strong", {
							className: `mt-0.5 text-base font-bold tabular-nums ${isNext ? "text-white" : "text-[#F4F6F5]"}`,
							children: times[item.key]
						})]
					}, item.key);
				})
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.06] pt-3 text-xs text-[#7E948A]",
				children: [/* @__PURE__ */ jsx("span", { children: "Türkiye saatine göre anlık vakitler" }), /* @__PURE__ */ jsxs(Link, {
					href: `/namaz-vakitleri/${city.slug}`,
					className: "inline-flex items-center gap-1 font-semibold text-[#E5C158] transition hover:text-[#f2d67c]",
					children: [/* @__PURE__ */ jsxs("span", { children: [city.name, " 30 Günlük Vakit Tablosu"] }), /* @__PURE__ */ jsx(ArrowRight, { className: "h-3.5 w-3.5" })]
				})]
			})
		]
	});
}
//#endregion
//#region web-src/hooks/usePlayStats.ts
function usePlayStats() {
	const [data, setData] = useState(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState(false);
	useEffect(() => {
		let active = true;
		const controller = new AbortController();
		fetch("/api/play-stats", {
			signal: controller.signal,
			headers: { Accept: "application/json" }
		}).then((res) => {
			if (!res.ok) throw new Error(`HTTP ${res.status}`);
			return res.json();
		}).then((json) => {
			if (!active) return;
			if (json && json.success) {
				setData(json);
				setError(false);
			} else setError(true);
		}).catch((err) => {
			if (!active || err?.name === "AbortError") return;
			setError(true);
		}).finally(() => {
			if (active) setLoading(false);
		});
		return () => {
			active = false;
			controller.abort();
		};
	}, []);
	return {
		data,
		loading,
		error
	};
}
//#endregion
//#region web-src/components/PlayStoreReviews.tsx
function PlayStoreReviews() {
	const { data, loading, error } = usePlayStats();
	return /* @__PURE__ */ jsx("section", {
		id: "yorumlar",
		className: "border-t border-white/[0.07] py-14 sm:py-20",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "mb-8 flex flex-wrap items-end justify-between gap-4",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
						className: "text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl",
						children: "Kullanıcı Yorumları ve Puanlar"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-2 max-w-2xl text-sm leading-relaxed text-[#9AB0A6] sm:text-base",
						children: "Mümin Pusulası kullananların Google Play’deki gerçek puanları ve paylaştığı düşünceler."
					})] }), /* @__PURE__ */ jsxs("a", {
						href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0D1B15] px-4 py-2 text-xs font-semibold text-[#F4F6F5] transition hover:border-[#E5C158]/40 hover:text-[#E5C158]",
						children: [/* @__PURE__ */ jsx("span", { children: "Tüm Yorumları Gör" }), /* @__PURE__ */ jsx(ExternalLink, { className: "h-3.5 w-3.5" })]
					})]
				}),
				loading && /* @__PURE__ */ jsxs("div", {
					className: "space-y-4",
					children: [/* @__PURE__ */ jsx("div", { className: "h-24 animate-pulse rounded-2xl border border-white/[0.06] bg-[#0D1B15]" }), /* @__PURE__ */ jsx("div", {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: [
							1,
							2,
							3
						].map((k) => /* @__PURE__ */ jsx("div", { className: "h-36 animate-pulse rounded-2xl border border-white/[0.06] bg-[#0D1B15]" }, k))
					})]
				}),
				!loading && error && /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-6 sm:flex-row sm:items-center",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
						className: "text-base font-semibold text-white",
						children: "Güncel yorumlar şu an yüklenemedi"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1 text-sm text-[#9AB0A6]",
						children: "Tüm kullanıcı değerlendirmelerini doğrudan Google Play Store sayfasından okuyabilirsiniz."
					})] }), /* @__PURE__ */ jsxs("a", {
						href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#158058] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#199969] sm:w-auto",
						children: [/* @__PURE__ */ jsx("span", { children: "Google Play’e Git" }), /* @__PURE__ */ jsx(ExternalLink, { className: "h-4 w-4" })]
					})]
				}),
				!loading && data && /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsxs("div", {
					className: "mb-6 flex flex-col justify-between gap-5 rounded-2xl border border-[#E5C158]/20 bg-[#0D1B15] px-5 py-5 sm:flex-row sm:flex-wrap sm:items-center sm:px-6",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "grid grid-cols-2 gap-4 sm:flex sm:flex-wrap sm:items-center sm:gap-10",
						children: [
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-1.5 text-2xl font-extrabold tabular-nums text-[#E5C158]",
								children: [/* @__PURE__ */ jsx("span", { children: data.ratingText }), /* @__PURE__ */ jsx(Star, { className: "h-5 w-5 fill-[#E5C158] text-[#E5C158]" })]
							}), /* @__PURE__ */ jsx("div", {
								className: "mt-0.5 text-xs text-[#8CA297]",
								children: "Google Play Puanı"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
								className: "text-2xl font-extrabold tabular-nums text-white",
								children: data.downloads
							}), /* @__PURE__ */ jsx("div", {
								className: "mt-0.5 text-xs text-[#8CA297]",
								children: "İndirme"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
								className: "text-2xl font-extrabold tabular-nums text-white",
								children: data.ratingCount
							}), /* @__PURE__ */ jsx("div", {
								className: "mt-0.5 text-xs text-[#8CA297]",
								children: "Değerlendirme"
							})] }),
							/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
								className: "text-2xl font-extrabold text-emerald-400",
								children: "Ücretsiz"
							}), /* @__PURE__ */ jsx("div", {
								className: "mt-0.5 text-xs text-[#8CA297]",
								children: "Android Uygulaması"
							})] })
						]
					}), /* @__PURE__ */ jsxs("span", {
						className: "inline-flex w-fit items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300",
						children: [/* @__PURE__ */ jsx("span", { className: "h-2 w-2 rounded-full bg-emerald-400" }), /* @__PURE__ */ jsx("span", { children: "Google Play’den güncel" })]
					})]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: data.reviews.map((rev, idx) => {
						const initials = rev.author.split(" ").slice(0, 2).map((p) => p[0]?.toUpperCase() || "").join("");
						return /* @__PURE__ */ jsx("article", {
							className: "flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 transition hover:border-[#E5C158]/30",
							children: /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
								className: "mb-3 flex items-center justify-between gap-3",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ jsx("div", {
										className: "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#158058]/50 bg-[#12241C] text-xs font-bold text-[#E5C158]",
										children: initials || "MP"
									}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
										className: "text-sm font-semibold text-[#F4F6F5]",
										children: rev.author
									}), rev.dateLabel && /* @__PURE__ */ jsx("div", {
										className: "text-[11px] text-[#7B9186]",
										children: rev.dateLabel
									})] })]
								}), /* @__PURE__ */ jsx("div", {
									className: "flex items-center gap-0.5",
									"aria-label": `${rev.stars} yıldız`,
									children: Array.from({ length: Math.min(5, Math.max(1, rev.stars)) }).map((_, s) => /* @__PURE__ */ jsx(Star, { className: "h-3.5 w-3.5 fill-[#E5C158] text-[#E5C158]" }, s))
								})]
							}), /* @__PURE__ */ jsx("p", {
								className: "text-sm leading-relaxed text-[#B6C7BE]",
								children: rev.text
							})] })
						}, `${rev.author}-${idx}`);
					})
				})] })
			]
		})
	});
}
//#endregion
//#region web-src/components/WidgetShowcase.tsx
var ANDROID_WIDGETS = [
	{
		id: "table",
		name: "Namaz Vakitleri Tablosu",
		size: "4×2",
		shortDesc: "6 vaktin tamamını ve sıradaki vakti vurgular.",
		detailDesc: "İmsak’tan Yatsı’ya tüm vakitleri tek kartta gösterir; yaklaşan vakti altın rengiyle belirginleştirir."
	},
	{
		id: "counter",
		name: "Sıradaki Vakit Sayacı",
		size: "2×1",
		shortDesc: "Kompakt geri sayım ve sonraki ezan saati.",
		detailDesc: "Ana ekranda az yer kaplayarak yalnızca bir sonraki namaza kalan saat ve dakikayı gösterir."
	},
	{
		id: "zikir",
		name: "Etkileşimli Zikirmatik",
		size: "2×2",
		shortDesc: "Uygulamayı açmadan doğrudan ekranda zikir sayın.",
		detailDesc: "Telefonunuzun ana ekranından tek dokunuşla tesbihat çekmenizi ve sıfırlamanızı sağlar."
	},
	{
		id: "ramazan",
		name: "Ramazan İftar & Sahur Sayacı",
		size: "4×1",
		shortDesc: "İftar ve Sahur vakitleri için özel sayaç şeridi.",
		detailDesc: "Oruç günlerinde Sahur (İmsak) ve İftar (Akşam) vakitlerine kalan süreyi tek bakışta gösterir."
	},
	{
		id: "ayet",
		name: "Günün Ayet ve Hadisi",
		size: "4×2",
		shortDesc: "Her gün yenilenen kaynaklı ayet ve hadis kartı.",
		detailDesc: "Sûre ve hadis kaynağıyla birlikte günün mesajını ana ekranınıza sade bir kartla taşır."
	},
	{
		id: "kaza",
		name: "Kaza Namazı Özeti",
		size: "3×2",
		shortDesc: "Kalan kaza vakitlerinize hızlı erişim.",
		detailDesc: "Kalan toplam kaza sayınızı ana ekranda gösterir ve kıldığınız vakti anında düşmenizi sağlar."
	},
	{
		id: "dua",
		name: "Günlük Dua Kartı",
		size: "4×2",
		shortDesc: "Arapça metinli ve Türkçe mealli günlük dua.",
		detailDesc: "Sabah-akşam dualarını gün içinde ana ekrandan kolayca okumanızı sağlar."
	},
	{
		id: "peygamber",
		name: "Günün Kıssası",
		size: "4×2",
		shortDesc: "Peygamberler ve sahabe hayatından günlük özet.",
		detailDesc: "İlim köşesinden özenle seçilmiş günlük okuma notunu ana ekran kartı olarak sunar."
	}
];
function WidgetVectorPreview({ widgetId, interactive = true }) {
	const [zikirCount, setZikirCount] = useState(14);
	const trNow = getTurkeyNow();
	const istanbul = ALL_81_CITIES[33];
	const times = calculatePrayerTimes(istanbul, trNow.getFullYear(), trNow.getMonth() + 1, trNow.getDate());
	const next = getNextPrayerCountdown(times, trNow);
	if (widgetId === "table") return /* @__PURE__ */ jsxs("div", {
		className: "w-full rounded-2xl border border-[#E5C158]/30 bg-[#0D1B15] p-3.5 shadow-lg",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-2.5 flex flex-wrap items-center justify-between gap-1 text-[11px]",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-semibold text-[#E5C158]",
				children: "İstanbul • Bugün"
			}), /* @__PURE__ */ jsxs("span", {
				className: "font-mono text-[#9AB0A6]",
				children: [
					"Sıradaki: ",
					next.nextLabel,
					" (",
					next.nextTime,
					")"
				]
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "grid grid-cols-3 gap-1.5 sm:grid-cols-6 sm:gap-1",
			children: PRAYER_LABELS.map((p) => {
				const active = p.key === next.nextKey;
				return /* @__PURE__ */ jsxs("div", {
					className: `rounded-lg border px-1 py-1.5 text-center ${active ? "border-[#E5C158] bg-[#E5C158]/15" : "border-white/[0.06] bg-[#12241C]"}`,
					children: [/* @__PURE__ */ jsx("div", {
						className: `text-[10px] sm:text-[9px] ${active ? "text-[#E5C158]" : "text-[#7E948A]"}`,
						children: p.label
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-0.5 text-xs font-bold tabular-nums text-white sm:text-[11px]",
						children: times[p.key]
					})]
				}, p.key);
			})
		})]
	});
	if (widgetId === "counter") return /* @__PURE__ */ jsxs("div", {
		className: "flex w-full max-w-[240px] items-center justify-between rounded-2xl border border-[#E5C158]/30 bg-[#0D1B15] px-4 py-3 shadow-lg",
		children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
			className: "text-[10px] font-medium uppercase tracking-wider text-[#94A89E]",
			children: [next.nextLabel, " Vakti"]
		}), /* @__PURE__ */ jsx("div", {
			className: "text-lg font-extrabold tabular-nums text-white",
			children: next.nextTime
		})] }), /* @__PURE__ */ jsxs("div", {
			className: "rounded-xl bg-[#158058]/25 px-2.5 py-1.5 text-right ring-1 ring-[#158058]/50",
			children: [/* @__PURE__ */ jsx("div", {
				className: "text-[9px] text-emerald-300",
				children: "Kalan"
			}), /* @__PURE__ */ jsx("div", {
				className: "font-mono text-xs font-bold tabular-nums text-[#E5C158]",
				children: next.remainingFormatted.slice(0, 5)
			})]
		})]
	});
	if (widgetId === "zikir") return /* @__PURE__ */ jsxs("div", {
		className: "w-full max-w-[220px] rounded-2xl border border-[#E5C158]/30 bg-[#0D1B15] p-3.5 text-center shadow-lg",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "mb-1 flex items-center justify-between text-[10px] text-[#94A89E]",
				children: [/* @__PURE__ */ jsx("span", { children: "Sübhanallah" }), /* @__PURE__ */ jsxs("span", { children: [zikirCount, "/33"] })]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "my-2 text-3xl font-extrabold tabular-nums text-white",
				children: zikirCount
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-center gap-2",
				children: [/* @__PURE__ */ jsx("button", {
					type: "button",
					disabled: !interactive,
					onClick: () => interactive && setZikirCount((c) => c >= 33 ? 1 : c + 1),
					className: "flex-1 rounded-xl bg-[#158058] py-2 text-xs font-bold text-white transition hover:bg-[#199969]",
					children: "+1 Zikir Çek"
				}), /* @__PURE__ */ jsx("button", {
					type: "button",
					disabled: !interactive,
					"aria-label": "Sıfırla",
					onClick: () => interactive && setZikirCount(0),
					className: "inline-flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-[#12241C] text-[#94A89E] hover:text-white",
					children: /* @__PURE__ */ jsx(RotateCcw, { className: "h-3.5 w-3.5" })
				})]
			})
		]
	});
	if (widgetId === "ramazan") return /* @__PURE__ */ jsxs("div", {
		className: "flex w-full flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E5C158]/30 bg-[#0D1B15] px-4 py-3 shadow-lg",
		children: [
			/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
				className: "text-[10px] text-[#94A89E]",
				children: "Sahur (İmsak)"
			}), /* @__PURE__ */ jsx("div", {
				className: "text-sm font-bold tabular-nums text-white",
				children: times.imsak
			})] }),
			/* @__PURE__ */ jsxs("div", {
				className: "rounded-full border border-[#E5C158]/35 bg-[#12241C] px-3 py-1 text-[11px] font-semibold text-[#E5C158]",
				children: [next.nextLabel === "Akşam" ? "İftara Kalan: " : "Sıradaki: ", next.remainingFormatted.slice(0, 5)]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "text-right",
				children: [/* @__PURE__ */ jsx("div", {
					className: "text-[10px] text-[#94A89E]",
					children: "İftar (Akşam)"
				}), /* @__PURE__ */ jsx("div", {
					className: "text-sm font-bold tabular-nums text-[#E5C158]",
					children: times.aksam
				})]
			})
		]
	});
	if (widgetId === "ayet") return /* @__PURE__ */ jsxs("div", {
		className: "w-full rounded-2xl border border-white/10 bg-[#0D1B15] p-3.5 shadow-lg",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-1.5 flex items-center justify-between text-[10px]",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-semibold text-[#E5C158]",
				children: "Günün Âyet-i Kerîmesi"
			}), /* @__PURE__ */ jsx("span", {
				className: "text-[#7E948A]",
				children: "Hûd 11/88"
			})]
		}), /* @__PURE__ */ jsx("p", {
			className: "text-xs leading-relaxed text-[#D8E3DD]",
			children: "“Benim başarım ancak Allah’ın yardımıyla gerçekleşir. Yalnız O’na güvendim ve O’na yöneliyorum.”"
		})]
	});
	if (widgetId === "kaza") return /* @__PURE__ */ jsxs("div", {
		className: "w-full max-w-[270px] rounded-2xl border border-white/10 bg-[#0D1B15] p-3.5 shadow-lg",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-2 flex items-center justify-between",
			children: [/* @__PURE__ */ jsx("span", {
				className: "text-[11px] font-semibold text-[#E5C158]",
				children: "Kaza Takibi"
			}), /* @__PURE__ */ jsx("span", {
				className: "text-[11px] text-[#94A89E]",
				children: "Günlük Çetele"
			})]
		}), /* @__PURE__ */ jsx("div", {
			className: "grid grid-cols-3 gap-1.5 text-center",
			children: [
				"Sabah",
				"Öğle",
				"İkindi"
			].map((v) => /* @__PURE__ */ jsxs("div", {
				className: "rounded-lg border border-white/[0.06] bg-[#12241C] py-1.5",
				children: [/* @__PURE__ */ jsx("div", {
					className: "text-[10px] text-[#94A89E]",
					children: v
				}), /* @__PURE__ */ jsx("div", {
					className: "text-xs font-bold text-white",
					children: "-1 Kaza"
				})]
			}, v))
		})]
	});
	if (widgetId === "dua") return /* @__PURE__ */ jsxs("div", {
		className: "w-full rounded-2xl border border-white/10 bg-[#0D1B15] p-3.5 shadow-lg",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "mb-1 text-[10px] font-semibold text-[#E5C158]",
				children: "Günün Duası"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "font-arabic text-right text-base text-[#E5C158]",
				children: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الآخِرَةِ حَسَنَةً"
			}),
			/* @__PURE__ */ jsx("p", {
				className: "mt-1 text-[11px] text-[#B6C7BE]",
				children: "“Rabbimiz! Bize dünyada da iyilik, ahirette de iyilik ihsan eyle.”"
			})
		]
	});
	return /* @__PURE__ */ jsxs("div", {
		className: "w-full rounded-2xl border border-white/10 bg-[#0D1B15] p-3.5 shadow-lg",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mb-1.5 flex items-center justify-between text-[10px]",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-semibold text-[#E5C158]",
				children: "İlim & Kıssa Köşesi"
			}), /* @__PURE__ */ jsx("span", {
				className: "text-[#7E948A]",
				children: "Günlük Okuma"
			})]
		}), /* @__PURE__ */ jsx("p", {
			className: "text-xs leading-relaxed text-[#B6C7BE]",
			children: "Peygamber Efendimiz’in (s.a.v.) ve sahabe-i kirâmın hayatından günlük rehber kesitler."
		})]
	});
}
function WidgetShowcase() {
	const [selectedId, setSelectedId] = useState(ANDROID_WIDGETS[0].id);
	const current = ANDROID_WIDGETS.find((w) => w.id === selectedId) || ANDROID_WIDGETS[0];
	return /* @__PURE__ */ jsx("section", {
		id: "widgets",
		className: "border-t border-white/[0.07] py-14 sm:py-20",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-8 flex flex-wrap items-end justify-between gap-4 sm:mb-10",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "max-w-2xl",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl",
						children: "8 Pratik Ana Ekran Kartı (Widget)"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-2 text-sm leading-relaxed text-[#9AB0A6] sm:text-base",
						children: "Uygulamayı açmadan telefon ana ekranından vakitleri takip edin, zikir çekin veya günün ayetini okuyun. Aşağıdan bir kart seçip önizlemesini inceleyin."
					})]
				}), /* @__PURE__ */ jsxs(Link, {
					href: "/android-namaz-widgetlari",
					className: "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0D1B15] px-4 py-2 text-xs font-semibold text-[#E5C158] transition hover:border-[#E5C158]/40",
					children: [/* @__PURE__ */ jsx("span", { children: "Tüm Kartları Gör" }), /* @__PURE__ */ jsx(ArrowRight, { className: "h-3.5 w-3.5" })]
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "grid items-center gap-6 rounded-3xl border border-white/[0.08] bg-[#0D1B15] p-4 sm:gap-8 sm:p-8 lg:grid-cols-12",
				children: [/* @__PURE__ */ jsx("div", {
					className: "lg:col-span-5",
					children: /* @__PURE__ */ jsxs("div", {
						className: "mx-auto flex min-h-[360px] max-w-[330px] flex-col justify-between rounded-[34px] border border-[#E5C158]/25 bg-gradient-to-b from-[#0A1812] via-[#07110D] to-[#040A08] p-4 shadow-2xl sm:min-h-[410px]",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between px-2 text-[11px] font-medium text-[#9AB0A6]",
								children: [/* @__PURE__ */ jsx("span", { children: "09:41" }), /* @__PURE__ */ jsx("span", { children: "Ana Ekran Önizlemesi" })]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "my-auto flex flex-col items-center gap-3 py-4",
								children: [/* @__PURE__ */ jsx(WidgetVectorPreview, {
									widgetId: current.id,
									interactive: true
								}), /* @__PURE__ */ jsxs("span", {
									className: "rounded-full border border-[#E5C158]/30 bg-[#12241C] px-3 py-1 text-[11px] font-medium text-[#E5C158]",
									children: [
										current.name,
										" (",
										current.size,
										")"
									]
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "grid grid-cols-4 gap-2 rounded-2xl border border-white/[0.07] bg-[#0D1B15]/90 p-2.5",
								children: [
									"V",
									"Z",
									"M",
									"K"
								].map((ch, idx) => /* @__PURE__ */ jsx("div", {
									className: `flex h-9 items-center justify-center rounded-xl text-xs font-bold ${idx === 2 ? "border border-[#E5C158]/40 bg-[#158058]/30 text-[#E5C158]" : "border border-white/[0.06] bg-[#12241C] text-[#7E948A]"}`,
									children: ch
								}, ch))
							})
						]
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "lg:col-span-7",
					children: [/* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-1 gap-2.5 sm:grid-cols-2",
						children: ANDROID_WIDGETS.map((w) => {
							const active = w.id === current.id;
							return /* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: () => setSelectedId(w.id),
								className: `flex flex-col items-start rounded-2xl border p-4 text-left transition ${active ? "border-[#E5C158]/70 bg-[#12241C]" : "border-white/[0.07] bg-[#070E0B]/60 hover:border-white/20 hover:bg-[#12241C]/60"}`,
								children: [/* @__PURE__ */ jsxs("div", {
									className: "mb-1 flex w-full items-center justify-between gap-2",
									children: [/* @__PURE__ */ jsx("span", {
										className: `text-sm font-semibold ${active ? "text-white" : "text-[#D8E3DD]"}`,
										children: w.name
									}), /* @__PURE__ */ jsx("span", {
										className: "shrink-0 rounded-full border border-white/10 bg-[#070E0B] px-2 py-0.5 text-[11px] font-semibold text-[#E5C158]",
										children: w.size
									})]
								}), /* @__PURE__ */ jsx("p", {
									className: "text-xs leading-relaxed text-[#8CA297]",
									children: w.shortDesc
								})]
							}, w.id);
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "mt-4 rounded-2xl border border-white/[0.08] bg-[#070E0B]/70 p-4",
						children: [/* @__PURE__ */ jsx("div", {
							className: "text-xs font-semibold text-[#E5C158]",
							children: current.name
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-sm text-[#B6C7BE]",
							children: current.detailDesc
						})]
					})]
				})]
			})]
		})
	});
}
//#endregion
//#region web-src/data/screenshots.ts
var VERIFIED_SCREENSHOTS = [
	{
		id: "home",
		label: "Ana Sayfa",
		title: "Anlık Vakit ve Geri Sayım",
		description: "Sıradaki vakte kalan süre, 6 vakit özeti, Akıllı Cami Modu ve Hicri takvim tek bakışta elinizin altında.",
		src: "/images/real_screen_01_home.png",
		width: 1280,
		height: 2856
	},
	{
		id: "vakitler",
		label: "Namaz Vakitleri",
		title: "Özelleştirilebilir Ezan Sesleri",
		description: "Her vakit için Mekke, Sabah Ezanı, titreşim veya sessiz bildirim seçeneğini ayrı ayrı ayarlayın.",
		src: "/images/real_app_02_vakitler.jpg",
		width: 921,
		height: 2048
	},
	{
		id: "cami-modu",
		label: "Akıllı Cami Modu",
		title: "Namazda Otomatik Sessize Alma",
		description: "Ezan vakti girdiğinde telefonu otomatik sessize alır; vakit çıkışında ses profilini geri yükler.",
		src: "/images/real_app_17_vakitler_cami_modu.jpg",
		width: 921,
		height: 2048
	},
	{
		id: "kible",
		label: "Kıble Pusulası",
		title: "Kıble Pusulası",
		description: "Kâbe yönünü derece olarak gösteren pusula ve kalan mesafe bilgisiyle bulunduğunuz yerden kıbleyi kolayca bulun.",
		src: "/images/real_app_11_kible.jpg",
		width: 921,
		height: 2048
	},
	{
		id: "zikirmatik",
		label: "Zikir & Tesbih",
		title: "Sesli ve Dokunsal Tesbihat",
		description: "33’lük ve 99’luk turlar, Arapça okunuş, Türkçe anlam ve titreşimli çekim deneyimi.",
		src: "/images/real_app_04_tasbeeh.jpg",
		width: 921,
		height: 2048
	},
	{
		id: "kaza",
		label: "Kaza Takibi",
		title: "5 Farz, Vitir ve Oruç Çetelesi",
		description: "Geçmiş namaz ve oruç borçlarınızı tek dokunuşla düşerek toplam kaza hedefinizi takip edin.",
		src: "/images/real_app_05_kaza.jpg",
		width: 921,
		height: 2048
	},
	{
		id: "ilim-cuma",
		label: "Günün Ayet & Hadisi",
		title: "Hayırlı Cumalar & İlim Köşesi",
		description: "Kaynaklı günün ayet-i kerimesi, hadis-i şerifi ve WhatsApp ile paylaşılabilen Cuma tebrik kartları.",
		src: "/images/real_app_15_ilim_cuma.jpg",
		width: 921,
		height: 2048
	},
	{
		id: "duvar",
		label: "Duvar Kâğıtları",
		title: "Ayetli & Hadisli İslami Galeri",
		description: "Kâbe, Mescid-i Nebevî ve yüksek çözünürlüklü arka planlar üzerine hat ve dua katmanı ekleyin.",
		src: "/images/real_app_12_duvar_galeri.jpg",
		width: 921,
		height: 2048
	}
];
//#endregion
//#region web-src/components/ScreenshotGallery.tsx
function ScreenshotGallery() {
	const [activeIndex, setActiveIndex] = useState(0);
	const current = VERIFIED_SCREENSHOTS[activeIndex] || VERIFIED_SCREENSHOTS[0];
	const handlePrev = () => {
		setActiveIndex((idx) => (idx - 1 + VERIFIED_SCREENSHOTS.length) % VERIFIED_SCREENSHOTS.length);
	};
	const handleNext = () => {
		setActiveIndex((idx) => (idx + 1) % VERIFIED_SCREENSHOTS.length);
	};
	return /* @__PURE__ */ jsx("section", {
		id: "ekranlar",
		className: "border-t border-white/[0.07] py-14 sm:py-20",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-6xl px-4 sm:px-6",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "mb-6 flex flex-wrap items-end justify-between gap-4 sm:mb-8",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "max-w-2xl",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl",
							children: "Uygulama İçi Ekran Görüntüleri"
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm leading-relaxed text-[#9AB0A6] sm:text-base",
							children: "Göz yormayan koyu tasarımıyla namaz vakitlerinden kıble pusulasına kadar tüm bölümleri yakından görün."
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-2",
						children: [
							/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: handlePrev,
								"aria-label": "Önceki ekran",
								className: "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0D1B15] text-[#F4F6F5] transition hover:border-[#E5C158]/50 hover:text-[#E5C158]",
								children: /* @__PURE__ */ jsx(ChevronLeft, { className: "h-4 w-4" })
							}),
							/* @__PURE__ */ jsxs("span", {
								className: "min-w-[48px] text-center text-xs font-semibold tabular-nums text-[#9AB0A6]",
								children: [
									activeIndex + 1,
									" / ",
									VERIFIED_SCREENSHOTS.length
								]
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: handleNext,
								"aria-label": "Sonraki ekran",
								className: "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-[#0D1B15] text-[#F4F6F5] transition hover:border-[#E5C158]/50 hover:text-[#E5C158]",
								children: /* @__PURE__ */ jsx(ChevronRight, { className: "h-4 w-4" })
							})
						]
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "no-scrollbar mb-6 flex flex-nowrap gap-2 overflow-x-auto pb-2 sm:mb-8 sm:flex-wrap sm:overflow-visible sm:pb-0",
					children: VERIFIED_SCREENSHOTS.map((shot, i) => {
						return /* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setActiveIndex(i),
							className: `shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition sm:py-1.5 ${i === activeIndex ? "border-[#E5C158] bg-[#E5C158] text-[#070E0B]" : "border-white/10 bg-[#0D1B15] text-[#A8BCB2] hover:border-white/25 hover:text-white"}`,
							children: shot.label
						}, shot.id);
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid items-center gap-6 rounded-3xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:gap-8 sm:p-8 lg:grid-cols-12",
					children: [/* @__PURE__ */ jsx("div", {
						className: "flex justify-center lg:col-span-5",
						children: /* @__PURE__ */ jsx("div", {
							className: "w-full max-w-[240px] rounded-[34px] border border-[#E5C158]/30 bg-[#050A08] p-2.5 shadow-2xl sm:max-w-[275px]",
							children: /* @__PURE__ */ jsx("div", {
								className: "overflow-hidden rounded-[26px] border border-white/[0.06] bg-[#040907]",
								children: /* @__PURE__ */ jsx("img", {
									src: current.src,
									alt: current.title,
									width: current.width,
									height: current.height,
									className: "aspect-[9/19.5] w-full object-cover"
								})
							})
						})
					}), /* @__PURE__ */ jsxs("div", {
						className: "space-y-5 sm:space-y-6 lg:col-span-7",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("span", {
								className: "inline-block rounded-full border border-[#E5C158]/30 bg-[#12241C] px-3 py-1 text-xs font-semibold text-[#E5C158]",
								children: current.label
							}),
							/* @__PURE__ */ jsx("h3", {
								className: "mt-3 text-xl font-bold text-white sm:text-2xl",
								children: current.title
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 text-sm leading-relaxed text-[#A5B8AE] sm:text-base",
								children: current.description
							})
						] }), /* @__PURE__ */ jsx("div", {
							className: "grid grid-cols-4 gap-2.5 sm:gap-3",
							children: VERIFIED_SCREENSHOTS.map((shot, i) => {
								return /* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: () => setActiveIndex(i),
									className: `group overflow-hidden rounded-xl border p-1 transition ${i === activeIndex ? "border-[#E5C158] bg-[#12241C]" : "border-white/[0.08] bg-[#070E0B] opacity-75 hover:opacity-100"}`,
									children: /* @__PURE__ */ jsx("img", {
										src: shot.src,
										alt: shot.label,
										width: shot.width,
										height: shot.height,
										loading: "lazy",
										className: "aspect-[9/19.5] w-full rounded-lg object-cover"
									})
								}, shot.id);
							})
						})]
					})]
				})
			]
		})
	});
}
//#endregion
//#region web-src/components/QrModal.tsx
function QrModal({ open, onClose }) {
	useEffect(() => {
		if (!open) return;
		const onKeyDown = (e) => {
			if (e.key === "Escape") onClose();
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [open, onClose]);
	if (!open) return null;
	return /* @__PURE__ */ jsx("div", {
		className: "fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md",
		role: "dialog",
		"aria-modal": "true",
		"aria-labelledby": "qr-modal-title",
		onClick: onClose,
		children: /* @__PURE__ */ jsxs("div", {
			className: "w-full max-w-sm rounded-2xl border border-[#E5C158]/30 bg-[#0D1B15] p-6 shadow-2xl",
			onClick: (e) => e.stopPropagation(),
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "mb-5 flex items-center justify-between",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
						id: "qr-modal-title",
						className: "text-lg font-semibold text-[#F4F6F5]",
						children: "Telefona İndir"
					}), /* @__PURE__ */ jsx("p", {
						className: "text-xs text-[#94A89E]",
						children: "Google Play • Ücretsiz Android Uygulaması"
					})] }), /* @__PURE__ */ jsx("button", {
						type: "button",
						onClick: onClose,
						"aria-label": "Kapat",
						className: "inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#12241C] text-[#B6C7BE] transition hover:border-[#E5C158]/40 hover:text-white",
						children: /* @__PURE__ */ jsx(X, { className: "h-4 w-4" })
					})]
				}),
				/* @__PURE__ */ jsx("div", {
					className: "mx-auto mb-5 w-48 rounded-2xl bg-white p-3 shadow-inner",
					children: /* @__PURE__ */ jsx("img", {
						src: "/images/qr_playstore.png",
						alt: "Mümin Pusulası Google Play QR Kodu",
						width: 400,
						height: 400,
						className: "h-auto w-full rounded-lg"
					})
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mb-5 text-center text-xs leading-relaxed text-[#94A89E]",
					children: "Telefon kameranızla QR kodu okutarak Google Play mağaza sayfasına doğrudan ulaşabilirsiniz."
				}),
				/* @__PURE__ */ jsx("div", {
					className: "flex flex-col gap-2.5",
					children: /* @__PURE__ */ jsxs("a", {
						href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex items-center justify-center gap-2 rounded-xl bg-[#158058] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#199969]",
						children: [/* @__PURE__ */ jsx(ExternalLink, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", { children: "Google Play’de Aç" })]
					})
				})
			]
		})
	});
}
//#endregion
//#region web-src/pages/HomePage.tsx
var FEATURED_CITIES = [
	{
		slug: "istanbul",
		name: "İstanbul"
	},
	{
		slug: "ankara",
		name: "Ankara"
	},
	{
		slug: "izmir",
		name: "İzmir"
	},
	{
		slug: "bursa",
		name: "Bursa"
	},
	{
		slug: "antalya",
		name: "Antalya"
	},
	{
		slug: "konya",
		name: "Konya"
	},
	{
		slug: "adana",
		name: "Adana"
	},
	{
		slug: "gaziantep",
		name: "Gaziantep"
	},
	{
		slug: "trabzon",
		name: "Trabzon"
	},
	{
		slug: "samsun",
		name: "Samsun"
	},
	{
		slug: "ordu",
		name: "Ordu"
	}
];
var HERO_SHOTS = VERIFIED_SCREENSHOTS.slice(0, 6);
var WEB_TOOLS = [
	{
		href: "/namaz-vakitleri",
		title: "81 İl Namaz Vakitleri",
		desc: "Türkiye’nin tüm illeri için günlük ezan saatleri, canlı geri sayım ve 30 günlük imsakiye tabloları.",
		cta: "Vakitleri incele",
		icon: Clock
	},
	{
		href: "/zikirmatik",
		title: "Online Zikirmatik",
		desc: "33, 99, 100 ve 1000 hedefli; sayımınızı ve seçtiğiniz zikri tarayıcınızda saklayan tesbih sayacı.",
		cta: "Zikirmatiği aç",
		icon: Hash
	},
	{
		href: "/esmaul-husna",
		title: "Esmâü’l-Hüsnâ (99 İsim)",
		desc: "Allah’ın 99 güzel isminin Arapça yazılışı, Türkçe okunuşu ve anlamlarıyla hızlı arama.",
		cta: "99 ismi oku",
		icon: BookOpen
	},
	{
		href: "/kible-acilari",
		title: "81 İl Kıble Açıları",
		desc: "Bulunduğunuz ile göre Kâbe yönü, pusula açısı ve Kâbe mesafesi tablosu ile canlı kıble pusulası.",
		cta: "Kıble açısına bak",
		icon: Compass
	},
	{
		href: "/dini-gunler",
		title: "2026–2027 Dini Günler",
		desc: "Üç Aylar, kandil geceleri, Ramazan Başlangıcı ve bayram tarihleri için canlı geri sayım takvimi.",
		cta: "Takvimi gör",
		icon: CalendarDays
	},
	{
		href: "/kaza-namazi-hesaplama",
		title: "Kaza Namazı Hesaplama",
		desc: "Yıl, ay ve gün bazında 5 vakit ve Vitir borcunuzu toplam rekât olarak hesaplayıp planlayın.",
		cta: "Hesaplayıcıyı aç",
		icon: Calculator
	}
];
var FEATURES = [
	{
		title: "81 İl İnternetsiz Vakit Takibi",
		desc: "Türkiye’nin 81 ili ve ilçeleri için Diyanet’le uyumlu namaz vakitleri telefonunuzda hesaplanır; internet olmasa da çalışır.",
		note: "365 gün internetsiz kullanım",
		icon: Compass
	},
	{
		title: "Zamanında Çalan Sabah Ezanı",
		desc: "Telefon ekranı kapalıyken veya güç tasarrufundayken bile sabah ezanı ve vakit alarmları tam dakikasında çalar.",
		note: "Kesintisiz vakit alarmı",
		icon: BatteryCharging
	},
	{
		title: "Akıllı Cami Modu",
		desc: "Namaz vakti girdiğinde telefonunuzu otomatik sessize alır; vakit çıktığında eski ses düzeyine kendiliğinden döner.",
		note: "Cemaatte telefon çalmasına son",
		icon: BellOff
	},
	{
		title: "Hassas Kıble Pusulası",
		desc: "Bulunduğunuz konuma göre Kâbe yönünü derece olarak gösterir; parazit varsa sizi uyarır ve doğru yönü bulmanızı kolaylaştırır.",
		note: "Kâbe mesafesi ve yön rehberi",
		icon: Sparkles
	},
	{
		title: "Kişisel Kayıtlarınız Güvende",
		desc: "Konum bilginiz, zikir sayacınız ve kaza namazı çeteleniz dışarıya aktarılmaz; yalnızca kendi telefonunuzda saklanır.",
		note: "Gizliliğinize tam saygı",
		icon: ShieldCheck
	},
	{
		title: "Hafif ve Pil Dostu",
		desc: "Telefonunuzu yormadan hızlı açılır, arka planda gereksiz pil tüketmeden gün boyu vakitleri takip etmenizi sağlar.",
		note: "Hızlı ve sade arayüz",
		icon: Smartphone
	}
];
var FAQS = [
	{
		q: "Mümin Pusulası internet olmadan namaz vakitlerini gösterir mi?",
		a: "Evet. Türkiye’nin 81 ili ve ilçeleri için namaz vakitleri doğrudan telefonunuzda hesaplanır. İlk kurulumdan sonra internet bağlantısı olmadan yıl boyunca vakitleri görebilir ve alarmları kullanabilirsiniz."
	},
	{
		q: "Sabah ezanı alarmı telefon kilitliyken de çalar mı?",
		a: "Evet. Sabah ezanı ve diğer vakit alarmları telefon derin uykudayken bile tam dakikasında çalacak şekilde hazırlanmıştır. Bazı marka telefonların ekstra pil tasarrufu kısıtlamaları için hazırladığımız kolay ayar rehberine de göz atabilirsiniz."
	},
	{
		q: "Ana ekrana kaç farklı namaz vakti ve zikir kartı (widget) ekleyebilirim?",
		a: "Toplam 8 farklı ana ekran kartı bulunur: Namaz Vakitleri Tablosu (4×2), Sıradaki Vakit Sayacı (2×1), Etkileşimli Zikirmatik (2×2), Ramazan İftar & Sahur Sayacı (4×1), Günün Ayet ve Hadisi (4×2), Kaza Namazı Özeti (3×2), Günlük Dua Kartı (4×2) ve Günün Kıssası (4×2)."
	},
	{
		q: "Konum ve ibadet bilgilerim başka bir yere gönderiliyor mu?",
		a: "Hayır. Konum bilginiz yalnızca bulunduğunuz ilin namaz vaktini ve kıble yönünü bulmak için kullanılır. Kaza borçlarınız ve zikirmatik sayımlarınız sadece kendi cihazınızda saklanır."
	}
];
function HomePage() {
	const [heroShotIdx, setHeroShotIdx] = useState(0);
	const [qrOpen, setQrOpen] = useState(false);
	const [kaabaLiveOpen, setKaabaLiveOpen] = useState(false);
	const [kaabaUseChannel, setKaabaUseChannel] = useState(false);
	const { data: playData } = usePlayStats();
	const activeShot = HERO_SHOTS[heroShotIdx] || HERO_SHOTS[0];
	return /* @__PURE__ */ jsxs("main", {
		id: "main-content",
		children: [
			/* @__PURE__ */ jsxs("section", {
				className: "relative overflow-hidden py-10 sm:py-16 lg:py-20",
				children: [/* @__PURE__ */ jsx("div", {
					"aria-hidden": "true",
					className: "pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_65%_50%_at_75%_0%,rgba(21,128,88,0.22),transparent_70%),radial-gradient(ellipse_45%_40%_at_10%_80%,rgba(229,193,88,0.08),transparent_70%)]"
				}), /* @__PURE__ */ jsxs("div", {
					className: "relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-7",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "mb-4 flex flex-wrap items-center gap-2 sm:mb-5",
								children: [playData ? /* @__PURE__ */ jsxs("a", {
									href: "#yorumlar",
									className: "inline-flex items-center gap-2 rounded-full border border-[#E5C158]/35 bg-[#0D1B15] px-3.5 py-1.5 text-xs font-semibold text-[#F4F6F5] transition hover:border-[#E5C158]",
									children: [/* @__PURE__ */ jsx(Star, { className: "h-3.5 w-3.5 fill-[#E5C158] text-[#E5C158]" }), /* @__PURE__ */ jsxs("span", { children: [
										"Google Play ",
										playData.ratingText,
										" (",
										playData.ratingCount,
										" oy) • ",
										playData.downloads,
										" indirme"
									] })]
								}) : /* @__PURE__ */ jsxs("a", {
									href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex items-center gap-2 rounded-full border border-[#E5C158]/30 bg-[#0D1B15] px-3.5 py-1.5 text-xs font-semibold text-[#E5C158] transition hover:border-[#E5C158]",
									children: [/* @__PURE__ */ jsx(Smartphone, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ jsx("span", { children: "Google Play’de Ücretsiz" })]
								}), /* @__PURE__ */ jsx("span", {
									className: "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0D1B15] px-3 py-1.5 text-xs font-medium text-[#9AB0A6]",
									children: /* @__PURE__ */ jsx("span", { children: "81 İl Diyanet’le Uyumlu" })
								})]
							}),
							/* @__PURE__ */ jsx("h1", {
								className: "text-3xl font-extrabold leading-[1.14] tracking-tight text-white sm:text-5xl sm:leading-[1.1]",
								children: "İnternetsiz namaz vakitleri, doğru kıble pusulası ve ibadet rehberi."
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-4 max-w-xl text-sm leading-relaxed text-[#A5B8AE] sm:text-lg",
								children: "Türkiye’nin 81 ili için internetsiz vakit takibi, sabah ezanı alarmı, Akıllı Cami Modu, 8 pratik ana ekran kartı ve tarayıcıda çalışan zikirmatik tek yerde."
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-6 flex flex-wrap items-center gap-3 sm:mt-7",
								children: [/* @__PURE__ */ jsxs("a", {
									href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#158058] px-5 py-3.5 text-left text-white shadow-lg shadow-emerald-950/50 ring-1 ring-emerald-400/25 transition hover:bg-[#199969] sm:w-auto sm:justify-start sm:py-3",
									children: [/* @__PURE__ */ jsx(Smartphone, { className: "h-5 w-5 shrink-0" }), /* @__PURE__ */ jsxs("div", {
										className: "leading-tight",
										children: [/* @__PURE__ */ jsx("div", {
											className: "text-[11px] font-medium text-emerald-100/85",
											children: "Ücretsiz Android Uygulaması"
										}), /* @__PURE__ */ jsx("div", {
											className: "text-sm font-bold",
											children: "Google Play’den İndir"
										})]
									})]
								}), /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => setQrOpen(true),
									className: "hidden items-center gap-2 rounded-xl border border-white/10 bg-[#0D1B15] px-4 py-3.5 text-sm font-semibold text-[#B6C7BE] transition hover:border-[#E5C158]/40 hover:text-white sm:inline-flex",
									children: [/* @__PURE__ */ jsx(QrCode, { className: "h-4 w-4 text-[#E5C158]" }), /* @__PURE__ */ jsx("span", { children: "QR Kod" })]
								})]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-7 sm:mt-8",
								children: /* @__PURE__ */ jsx(LivePrayerStrip, { defaultSlug: "istanbul" })
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex flex-col items-center lg:col-span-5",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "w-full max-w-[245px] rounded-[36px] border border-[#E5C158]/30 bg-gradient-to-b from-[#162C23] via-[#0B1712] to-[#08120E] p-2.5 shadow-2xl sm:max-w-[295px] sm:rounded-[38px] sm:p-3",
							children: [/* @__PURE__ */ jsx("div", { className: "mx-auto mb-2 h-1.5 w-14 rounded-full bg-white/15 sm:mb-2.5" }), /* @__PURE__ */ jsx("div", {
								className: "overflow-hidden rounded-[26px] border border-white/[0.08] bg-[#040907] sm:rounded-[28px]",
								children: /* @__PURE__ */ jsx("img", {
									src: activeShot.src,
									alt: activeShot.title,
									width: activeShot.width,
									height: activeShot.height,
									className: "aspect-[9/19.5] w-full object-cover"
								})
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "no-scrollbar mt-4 flex w-full max-w-sm flex-nowrap gap-1.5 overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-2 sm:flex-wrap sm:justify-center sm:overflow-visible",
							children: HERO_SHOTS.map((shot, idx) => /* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => setHeroShotIdx(idx),
								className: `shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold transition sm:py-1 ${heroShotIdx === idx ? "bg-[#E5C158] text-[#070E0B]" : "text-[#9AB0A6] hover:bg-white/[0.06] hover:text-white"}`,
								children: shot.label
							}, shot.id))
						})]
					})]
				})]
			}),
			/* @__PURE__ */ jsx("section", {
				className: "border-t border-white/[0.07] py-14 sm:py-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-6xl px-4 sm:px-6",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "mb-8 max-w-2xl sm:mb-10",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl",
								children: "Web Araçları ve İbadet Rehberleri"
							}), /* @__PURE__ */ jsx("p", {
								className: "mt-2 text-sm leading-relaxed text-[#9AB0A6] sm:text-base",
								children: "81 ilin 30 günlük namaz vakitlerinden online zikirmatiğe, Esmâü’l-Hüsnâ’dan kaza namazı hesaplayıcıya kadar her şey tarayıcınızda hazır."
							})]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
							children: WEB_TOOLS.map((tool) => {
								const Icon = tool.icon;
								return /* @__PURE__ */ jsxs(Link, {
									href: tool.href,
									className: "group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 transition hover:-translate-y-0.5 hover:border-[#E5C158]/40 hover:bg-[#10211A] sm:p-6",
									children: [/* @__PURE__ */ jsxs("div", { children: [
										/* @__PURE__ */ jsx("div", {
											className: "mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#158058]/40 bg-[#158058]/15 text-[#E5C158]",
											children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5" })
										}),
										/* @__PURE__ */ jsx("h3", {
											className: "text-lg font-bold text-white",
											children: tool.title
										}),
										/* @__PURE__ */ jsx("p", {
											className: "mt-2 text-sm leading-relaxed text-[#9AB0A6]",
											children: tool.desc
										})
									] }), /* @__PURE__ */ jsxs("div", {
										className: "mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E5C158] transition group-hover:gap-2",
										children: [/* @__PURE__ */ jsx("span", { children: tool.cta }), /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
									})]
								}, tool.href);
							})
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-6 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "mb-3 flex flex-wrap items-center justify-between gap-2",
								children: [/* @__PURE__ */ jsx("h3", {
									className: "text-sm font-semibold text-white",
									children: "Hızlı İl Seçimi — 30 Günlük Vakit Tabloları"
								}), /* @__PURE__ */ jsx(Link, {
									href: "/namaz-vakitleri",
									className: "text-xs font-semibold text-[#E5C158] hover:underline",
									children: "81 ilin tamamı →"
								})]
							}), /* @__PURE__ */ jsx("div", {
								className: "flex flex-wrap gap-2",
								children: FEATURED_CITIES.map((c) => /* @__PURE__ */ jsxs(Link, {
									href: `/namaz-vakitleri/${c.slug}`,
									className: "rounded-full border border-white/10 bg-[#12241C] px-3.5 py-2 text-xs font-medium text-[#C5D5CD] transition hover:border-[#E5C158]/45 hover:text-white sm:py-1.5",
									children: [c.name, " Namaz Vakitleri"]
								}, c.slug))
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ jsx(PlayStoreReviews, {}),
			/* @__PURE__ */ jsx(WidgetShowcase, {}),
			/* @__PURE__ */ jsx("section", {
				className: "border-t border-white/[0.07] py-14 sm:py-18",
				children: /* @__PURE__ */ jsx("div", {
					className: "mx-auto max-w-6xl px-4 sm:px-6",
					children: /* @__PURE__ */ jsxs("div", {
						className: "grid items-center gap-6 rounded-3xl border border-[#E5C158]/25 bg-gradient-to-br from-[#0D1B15] via-[#0B1611] to-[#070E0B] p-5 sm:p-8 lg:grid-cols-12",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "lg:col-span-5",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-[#158058]/15 px-3 py-1 text-xs font-semibold text-emerald-300",
									children: [/* @__PURE__ */ jsx(Radio, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ jsx("span", { children: "Resmi 7/24 Mescid-i Harâm Yayını" })]
								}),
								/* @__PURE__ */ jsx("h2", {
									className: "mt-4 text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl",
									children: "Kâbe-i Muazzama Canlı Yayın"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2.5 text-sm leading-relaxed text-[#9AB0A6]",
									children: "Suudi Arabistan resmi Kur’an-ı Kerim kanalı yayını yalnızca izlemek istediğinizde yüklenir; böylece sayfa hızını ve veri kullanımınızı hiç yormaz."
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mt-5 flex flex-wrap items-center gap-3",
									children: [/* @__PURE__ */ jsxs("button", {
										type: "button",
										onClick: () => setKaabaLiveOpen(true),
										className: "inline-flex items-center gap-2 rounded-xl bg-[#E5C158] px-4 py-2.5 text-sm font-bold text-[#070E0B] transition hover:bg-[#f0cf6b]",
										children: [/* @__PURE__ */ jsx(Play, { className: "h-4 w-4 fill-current" }), /* @__PURE__ */ jsx("span", { children: kaabaLiveOpen ? "Yayın Açık" : "Canlı Yayını Başlat" })]
									}), kaabaLiveOpen && /* @__PURE__ */ jsx("button", {
										type: "button",
										onClick: () => setKaabaUseChannel((prev) => !prev),
										className: "rounded-xl border border-white/15 bg-[#12241C] px-3.5 py-2.5 text-xs font-semibold text-[#C5D5CD] transition hover:border-[#E5C158]/40 hover:text-white",
										children: kaabaUseChannel ? "Ana Yayına Dön" : "Alternatif Kanal Akışı"
									})]
								})
							]
						}), /* @__PURE__ */ jsx("div", {
							className: "lg:col-span-7",
							children: /* @__PURE__ */ jsx("div", {
								className: "relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-[#050B08]",
								children: kaabaLiveOpen ? /* @__PURE__ */ jsx("iframe", {
									src: kaabaUseChannel ? "https://www.youtube.com/embed/live_stream?channel=UCos52azQNBgW63_9uDJOpDA&autoplay=1&rel=0" : "https://www.youtube.com/embed/IsJTAdC3-Jw?autoplay=1&rel=0",
									title: "بث مباشر || قناة القرآن الكريم Makkah Live",
									allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
									referrerPolicy: "strict-origin-when-cross-origin",
									allowFullScreen: true,
									className: "h-full w-full border-0"
								}) : /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => setKaabaLiveOpen(true),
									className: "group flex h-full w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_center,rgba(21,128,88,0.22),rgba(5,11,8,0.96))] p-6 text-center transition hover:bg-[radial-gradient(circle_at_center,rgba(229,193,88,0.22),rgba(5,11,8,0.96))]",
									children: [/* @__PURE__ */ jsx("span", {
										className: "inline-flex h-14 w-14 items-center justify-center rounded-full border border-[#E5C158]/50 bg-[#E5C158] text-[#070E0B] shadow-lg transition group-hover:scale-105",
										children: /* @__PURE__ */ jsx(Play, { className: "ml-0.5 h-6 w-6 fill-current" })
									}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
										className: "text-sm font-bold text-white",
										children: "Mescid-i Harâm 7/24 Canlı"
									}), /* @__PURE__ */ jsx("div", {
										className: "mt-1 text-xs text-[#9AB0A6]",
										children: "Oynatıcıyı yüklemek ve izlemek için dokunun"
									})] })]
								})
							})
						})]
					})
				})
			}),
			/* @__PURE__ */ jsx("section", {
				id: "ozellikler",
				className: "border-t border-white/[0.07] py-14 sm:py-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-6xl px-4 sm:px-6",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "mb-8 max-w-2xl sm:mb-10",
						children: [/* @__PURE__ */ jsx("h2", {
							className: "text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl",
							children: "Neden Mümin Pusulası?"
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-2 text-sm leading-relaxed text-[#9AB0A6] sm:text-base",
							children: "Günlük ibadetlerinizi kolaylaştıran sade, hızlı ve gizliliğinize saygılı tasarım."
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: FEATURES.map((feat) => {
							const Icon = feat.icon;
							return /* @__PURE__ */ jsxs("div", {
								className: "flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6",
								children: [/* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsx("div", {
										className: "mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#12241C] text-[#E5C158]",
										children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5" })
									}),
									/* @__PURE__ */ jsx("h3", {
										className: "text-base font-bold text-white",
										children: feat.title
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-2 text-sm leading-relaxed text-[#9AB0A6]",
										children: feat.desc
									})
								] }), /* @__PURE__ */ jsx("div", {
									className: "mt-4 pt-3 text-xs font-semibold text-[#E5C158]",
									children: feat.note
								})]
							}, feat.title);
						})
					})]
				})
			}),
			/* @__PURE__ */ jsx(ScreenshotGallery, {}),
			/* @__PURE__ */ jsx("section", {
				id: "faq",
				className: "border-t border-white/[0.07] py-14 sm:py-20",
				children: /* @__PURE__ */ jsxs("div", {
					className: "mx-auto max-w-4xl px-4 sm:px-6",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "mb-8 text-center",
							children: /* @__PURE__ */ jsx("h2", {
								className: "text-2xl font-bold tracking-tight text-[#F4F6F5] sm:text-3xl",
								children: "Sıkça Sorulan Sorular"
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "space-y-3",
							children: FAQS.map((item, idx) => /* @__PURE__ */ jsxs("details", {
								open: idx === 0,
								className: "group rounded-2xl border border-white/[0.08] bg-[#0D1B15] open:border-[#E5C158]/35 open:bg-[#10211A]",
								children: [/* @__PURE__ */ jsx("summary", {
									className: "cursor-pointer list-none px-5 py-4 text-sm font-semibold text-white sm:px-6 sm:text-base",
									children: item.q
								}), /* @__PURE__ */ jsx("div", {
									className: "px-5 pb-5 text-sm leading-relaxed text-[#A5B8AE] sm:px-6",
									children: item.a
								})]
							}, item.q))
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-12 grid items-center gap-8 rounded-3xl border border-[#E5C158]/30 bg-gradient-to-br from-[#12241C] via-[#0D1B15] to-[#070E0B] p-6 sm:mt-14 sm:p-10 md:grid-cols-[1fr_auto]",
							children: [/* @__PURE__ */ jsxs("div", { children: [
								/* @__PURE__ */ jsx("h2", {
									className: "text-2xl font-bold tracking-tight text-white sm:text-3xl",
									children: "Mümin Pusulası’nı telefonunuza indirin"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2.5 max-w-xl text-sm leading-relaxed text-[#A5B8AE]",
									children: "81 il internetsiz namaz vakitleri, zamanında çalan sabah ezanı alarmı ve 8 ana ekran kartı Google Play’de sizi bekliyor."
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-6 flex flex-wrap gap-3",
									children: /* @__PURE__ */ jsxs("a", {
										href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
										target: "_blank",
										rel: "noopener noreferrer",
										className: "inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#158058] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#199969] sm:w-auto sm:py-3",
										children: [/* @__PURE__ */ jsx(Smartphone, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", { children: "Google Play’den İndir" })]
									})
								})
							] }), /* @__PURE__ */ jsxs("div", {
								className: "hidden flex-col items-center rounded-2xl border border-white/10 bg-[#070E0B]/80 p-4 md:flex",
								children: [/* @__PURE__ */ jsx("div", {
									className: "w-32 rounded-xl bg-white p-2",
									children: /* @__PURE__ */ jsx("img", {
										src: "/images/qr_playstore.png",
										alt: "Google Play QR Kodu",
										width: 400,
										height: 400,
										loading: "lazy",
										className: "h-auto w-full rounded"
									})
								}), /* @__PURE__ */ jsx("span", {
									className: "mt-2 text-xs text-[#8CA297]",
									children: "Telefonla okutun"
								})]
							})]
						})
					]
				})
			}),
			/* @__PURE__ */ jsx(QrModal, {
				open: qrOpen,
				onClose: () => setQrOpen(false)
			})
		]
	});
}
//#endregion
//#region web-src/pages/NamazVakitleriHubPage.tsx
function NamazVakitleriHubPage() {
	const [query, setQuery] = useState("");
	const today = getTurkeyTodayParts();
	const filtered = useMemo(() => {
		const q = query.trim().toLocaleLowerCase("tr");
		if (!q) return ALL_81_CITIES;
		return ALL_81_CITIES.filter((c) => c.name.toLocaleLowerCase("tr").includes(q) || c.slug.includes(q) || String(c.plate).padStart(2, "0").includes(q));
	}, [query]);
	return /* @__PURE__ */ jsxs("main", {
		id: "main-content",
		children: [/* @__PURE__ */ jsx("section", {
			className: "border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("nav", {
						"aria-label": "İçerik Haritası",
						className: "mb-4 flex items-center gap-2 text-xs text-[#8CA297]",
						children: [
							/* @__PURE__ */ jsx(Link, {
								href: "/",
								className: "text-[#E5C158] hover:underline",
								children: "Ana Sayfa"
							}),
							/* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
							/* @__PURE__ */ jsx("span", {
								"aria-current": "page",
								children: "81 İl Namaz Vakitleri"
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "text-2xl font-extrabold tracking-tight text-white sm:text-4xl",
						children: "Türkiye 81 İl Namaz Vakitleri"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base",
						children: "İstediğiniz ili seçerek bugünkü ezan saatlerini, sıradaki vakte kalan süreyi, kıble açısını ve 30 günlük imsakiye tablosunu görüntüleyin."
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-6 sm:mt-7",
						children: /* @__PURE__ */ jsx(LivePrayerStrip, { defaultSlug: "istanbul" })
					})
				]
			})
		}), /* @__PURE__ */ jsx("section", {
			className: "py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "mb-6 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-4 sm:p-5",
					children: [
						/* @__PURE__ */ jsx("label", {
							htmlFor: "city-dir-search",
							className: "mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E5C158]",
							children: "Plaka veya İl Adı ile Filtrele"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "relative",
							children: [/* @__PURE__ */ jsx(Search, { className: "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E948A]" }), /* @__PURE__ */ jsx("input", {
								id: "city-dir-search",
								type: "search",
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Örn: İstanbul, Ankara, Ordu, 34, 06...",
								className: "min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] py-2.5 pl-10 pr-4 text-base text-white placeholder-[#6D847A] outline-none transition focus:border-[#E5C158] sm:text-sm"
							})]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "mt-2 text-xs text-[#8CA297]",
							children: [filtered.length, " il listeleniyor"]
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
					children: filtered.map((city) => {
						const times = calculatePrayerTimes(city, today.year, today.month, today.day);
						return /* @__PURE__ */ jsxs(Link, {
							href: `/namaz-vakitleri/${city.slug}`,
							className: "flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-4 transition hover:border-[#E5C158]/45 hover:bg-[#12241C]",
							children: [/* @__PURE__ */ jsx("span", {
								className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#158058]/40 bg-[#158058]/15 text-sm font-bold tabular-nums text-[#E5C158]",
								children: String(city.plate).padStart(2, "0")
							}), /* @__PURE__ */ jsxs("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "truncate text-sm font-bold text-white",
									children: [city.name, " Namaz Vakitleri"]
								}), /* @__PURE__ */ jsxs("div", {
									className: "mt-0.5 text-xs tabular-nums text-[#8CA297]",
									children: [
										"İmsak ",
										times.imsak,
										" • Akşam ",
										times.aksam
									]
								})]
							})]
						}, city.slug);
					})
				})]
			})
		})]
	});
}
//#endregion
//#region web-src/pages/CityPrayerPage.tsx
function CityPrayerPage({ slug }) {
	const { navigate } = useRoute();
	const city = getCityBySlug(slug) || ALL_81_CITIES[33];
	const [trNow, setTrNow] = useState(() => getTurkeyNow());
	useEffect(() => {
		const id = window.setInterval(() => setTrNow(getTurkeyNow()), 1e3);
		return () => window.clearInterval(id);
	}, []);
	useEffect(() => {
		if (typeof document !== "undefined") document.title = `${city.name} Namaz Vakitleri (${trNow.getFullYear()}) ve 30 Günlük Ezan Saatleri | Mümin Pusulası`;
	}, [city.name, trNow]);
	const y = trNow.getFullYear();
	const m = trNow.getMonth() + 1;
	const d = trNow.getDate();
	const todayTimes = calculatePrayerTimes(city, y, m, d);
	const rows30 = calculate30Days(city, y, m, d);
	const countdown = getNextPrayerCountdown(todayTimes, trNow, rows30[1]?.times.imsak || todayTimes.imsak);
	const qibla = calculateQiblaInfo(city);
	const nearbyCities = ALL_81_CITIES.filter((c) => c.slug !== city.slug).map((c) => ({
		city: c,
		dist: Math.hypot(c.lat - city.lat, c.lng - city.lng)
	})).sort((a, b) => a.dist - b.dist).slice(0, 8).map((x) => x.city);
	return /* @__PURE__ */ jsxs("main", {
		id: "main-content",
		children: [/* @__PURE__ */ jsx("section", {
			className: "border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [/* @__PURE__ */ jsxs("nav", {
					"aria-label": "İçerik Haritası",
					className: "mb-4 flex flex-wrap items-center gap-2 text-xs text-[#8CA297]",
					children: [
						/* @__PURE__ */ jsx(Link, {
							href: "/",
							className: "text-[#E5C158] hover:underline",
							children: "Ana Sayfa"
						}),
						/* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
						/* @__PURE__ */ jsx(Link, {
							href: "/namaz-vakitleri",
							className: "text-[#E5C158] hover:underline",
							children: "81 İl"
						}),
						/* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
						/* @__PURE__ */ jsx("span", {
							"aria-current": "page",
							children: city.name
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "grid items-center gap-6 lg:grid-cols-12",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-8",
						children: [
							/* @__PURE__ */ jsxs("h1", {
								className: "text-2xl font-extrabold tracking-tight text-white sm:text-4xl",
								children: [
									city.name,
									" Namaz Vakitleri — ",
									formatTurkishDate(y, m, d)
								]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base",
								children: [
									city.name,
									" (",
									String(city.plate).padStart(2, "0"),
									") için Diyanet’le uyumlu günlük ezan saatleri, sıradaki vakit geri sayımı, kıble açısı ve 30 günlük imsakiye tablosu."
								]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center",
								children: [/* @__PURE__ */ jsx("select", {
									"aria-label": "Başka İl Seçin",
									value: city.slug,
									onChange: (e) => navigate(`/namaz-vakitleri/${e.target.value}`),
									className: "min-h-[44px] w-full rounded-xl border border-white/15 bg-[#12241C] px-4 py-2.5 text-base font-semibold text-white outline-none focus:border-[#E5C158] sm:w-auto sm:text-sm",
									children: ALL_81_CITIES.map((c) => /* @__PURE__ */ jsxs("option", {
										value: c.slug,
										className: "bg-[#0D1B15]",
										children: [
											String(c.plate).padStart(2, "0"),
											" — ",
											c.name
										]
									}, c.slug))
								}), /* @__PURE__ */ jsxs("a", {
									href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
									target: "_blank",
									rel: "noopener noreferrer",
									className: "inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#158058] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#199969] sm:w-auto",
									children: [/* @__PURE__ */ jsx(Smartphone, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", { children: "Google Play’den İndir" })]
								})]
							})
						]
					}), /* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-[#E5C158]/35 bg-[#0D1B15] p-5 sm:p-6 lg:col-span-4",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "text-xs font-semibold uppercase tracking-wider text-[#E5C158]",
								children: [
									"Sıradaki Vakit: ",
									countdown.nextLabel,
									" (",
									countdown.nextTime,
									")"
								]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-2 font-mono text-3xl font-extrabold tabular-nums text-white sm:text-4xl",
								children: countdown.remainingFormatted
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-2 text-xs text-[#8CA297]",
								children: [city.name, " saatine göre canlı geri sayım"]
							})
						]
					})]
				})]
			})
		}), /* @__PURE__ */ jsx("section", {
			className: "py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl space-y-8 px-4 sm:space-y-10 sm:px-6",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6",
						children: PRAYER_LABELS.map((item) => {
							const isNext = item.key === countdown.nextKey;
							return /* @__PURE__ */ jsxs("div", {
								className: `rounded-2xl border p-4 text-center ${isNext ? "border-[#E5C158] bg-[#E5C158]/10" : "border-white/[0.08] bg-[#0D1B15]"}`,
								children: [/* @__PURE__ */ jsx("div", {
									className: `text-xs font-semibold ${isNext ? "text-[#E5C158]" : "text-[#8CA297]"}`,
									children: item.label
								}), /* @__PURE__ */ jsx("div", {
									className: "mt-1.5 text-2xl font-extrabold tabular-nums text-white",
									children: todayTimes[item.key]
								})]
							}, item.key);
						})
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-3",
							children: [/* @__PURE__ */ jsx(Compass, { className: "h-5 w-5 shrink-0 text-[#E5C158]" }), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h2", {
								className: "text-base font-bold text-white",
								children: [city.name, " Kıble Bilgisi"]
							}), /* @__PURE__ */ jsx("p", {
								className: "text-xs text-[#8CA297]",
								children: "Bulunduğunuz ilden Kâbe’ye doğru yön ve mesafe"
							})] })]
						}), /* @__PURE__ */ jsxs("div", {
							className: "flex flex-wrap gap-2 text-xs",
							children: [
								/* @__PURE__ */ jsxs("span", {
									className: "rounded-full border border-white/10 bg-[#12241C] px-3.5 py-1.5 text-[#B6C7BE]",
									children: ["Kıble Açısı: ", /* @__PURE__ */ jsx("strong", {
										className: "text-[#E5C158]",
										children: qibla.trueLabel
									})]
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "rounded-full border border-white/10 bg-[#12241C] px-3.5 py-1.5 text-[#B6C7BE]",
									children: ["Pusula: ", /* @__PURE__ */ jsx("strong", {
										className: "text-[#E5C158]",
										children: qibla.magLabel
									})]
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "rounded-full border border-white/10 bg-[#12241C] px-3.5 py-1.5 text-[#B6C7BE]",
									children: ["Yön: ", /* @__PURE__ */ jsx("strong", {
										className: "text-white",
										children: qibla.dir
									})]
								}),
								/* @__PURE__ */ jsxs("span", {
									className: "rounded-full border border-white/10 bg-[#12241C] px-3.5 py-1.5 text-[#B6C7BE]",
									children: ["Kâbe Mesafesi: ", /* @__PURE__ */ jsxs("strong", {
										className: "text-white",
										children: [qibla.kmLabel, " km"]
									})]
								})
							]
						})]
					}),
					/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
						className: "mb-3 flex flex-wrap items-center justify-between gap-2",
						children: [/* @__PURE__ */ jsxs("h2", {
							className: "text-xl font-bold text-white",
							children: [city.name, " 30 Günlük Namaz Vakitleri ve İmsakiye"]
						}), /* @__PURE__ */ jsx("span", {
							className: "text-xs text-[#8CA297] md:hidden",
							children: "Tabloyu yana kaydırabilirsiniz →"
						})]
					}), /* @__PURE__ */ jsx("div", {
						className: "overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0D1B15]",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full text-left text-xs sm:text-sm",
							children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
								className: "border-b border-white/[0.08] bg-[#12241C] text-[11px] uppercase tracking-wider text-[#E5C158] sm:text-xs",
								children: [
									/* @__PURE__ */ jsx("th", {
										className: "sticky left-0 bg-[#12241C] px-3 py-3 sm:px-4 sm:py-3.5",
										children: "Tarih"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-2.5 py-3 sm:px-4 sm:py-3.5",
										children: "Gün"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-2.5 py-3 sm:px-4 sm:py-3.5",
										children: "İmsak"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-2.5 py-3 sm:px-4 sm:py-3.5",
										children: "Güneş"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-2.5 py-3 sm:px-4 sm:py-3.5",
										children: "Öğle"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-2.5 py-3 sm:px-4 sm:py-3.5",
										children: "İkindi"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-2.5 py-3 sm:px-4 sm:py-3.5",
										children: "Akşam"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-2.5 py-3 sm:px-4 sm:py-3.5",
										children: "Yatsı"
									})
								]
							}) }), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-white/[0.06] tabular-nums",
								children: rows30.map((row) => /* @__PURE__ */ jsxs("tr", {
									className: row.isToday ? "bg-[#158058]/20 font-semibold text-white" : "text-[#B6C7BE] hover:bg-white/[0.02]",
									children: [
										/* @__PURE__ */ jsxs("td", {
											className: `sticky left-0 whitespace-nowrap px-3 py-2.5 sm:px-4 sm:py-3 ${row.isToday ? "bg-[#10261D]" : "bg-[#0D1B15]"}`,
											children: [row.dateLabel, row.isToday && /* @__PURE__ */ jsx("span", {
												className: "ml-1.5 rounded-full bg-[#E5C158] px-1.5 py-0.5 text-[10px] font-bold text-[#070E0B] sm:ml-2 sm:px-2",
												children: "Bugün"
											})]
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-2.5 py-2.5 sm:px-4 sm:py-3",
											children: row.dayName
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-2.5 py-2.5 sm:px-4 sm:py-3",
											children: row.times.imsak
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-2.5 py-2.5 sm:px-4 sm:py-3",
											children: row.times.gunes
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-2.5 py-2.5 sm:px-4 sm:py-3",
											children: row.times.ogle
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-2.5 py-2.5 sm:px-4 sm:py-3",
											children: row.times.ikindi
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-2.5 py-2.5 font-semibold text-[#E5C158] sm:px-4 sm:py-3",
											children: row.times.aksam
										}),
										/* @__PURE__ */ jsx("td", {
											className: "px-2.5 py-2.5 sm:px-4 sm:py-3",
											children: row.times.yatsi
										})
									]
								}, `${row.year}-${row.month}-${row.day}`))
							})]
						})
					})] }),
					/* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5",
						children: [/* @__PURE__ */ jsx("h3", {
							className: "mb-3 text-sm font-semibold text-white",
							children: "Yakın İllerin Namaz Vakitleri"
						}), /* @__PURE__ */ jsx("div", {
							className: "flex flex-wrap gap-2",
							children: nearbyCities.map((nb) => /* @__PURE__ */ jsxs(Link, {
								href: `/namaz-vakitleri/${nb.slug}`,
								className: "rounded-full border border-white/10 bg-[#12241C] px-3.5 py-2 text-xs font-medium text-[#C5D5CD] transition hover:border-[#E5C158]/45 hover:text-white sm:py-1.5",
								children: [nb.name, " Vakitleri"]
							}, nb.slug))
						})]
					})
				]
			})
		})]
	});
}
//#endregion
//#region web-src/pages/ZikirmatikPage.tsx
var PRESETS = [
	{
		id: "subhanallah",
		title: "Sübhanallah",
		arabic: "سُبْحَانَ اللّٰهِ",
		meaning: "Allah her türlü noksan sıfattan münezzehtir.",
		defaultTarget: 33
	},
	{
		id: "elhamdulillah",
		title: "Elhamdülillah",
		arabic: "اَلْحَمْدُ لِلّٰهِ",
		meaning: "Bütün hamd ve şükür yalnızca Allah’a mahsustur.",
		defaultTarget: 33
	},
	{
		id: "allahuekber",
		title: "Allahu Ekber",
		arabic: "اَللّٰهُ اَكْبَرُ",
		meaning: "Allah en büyüktür.",
		defaultTarget: 33
	},
	{
		id: "tevhid",
		title: "Lâ ilâhe illallah",
		arabic: "لَا إِلٰهَ إِلَّا اللّٰهُ",
		meaning: "Allah’tan başka ilâh yoktur.",
		defaultTarget: 99
	},
	{
		id: "salavat",
		title: "Salavat-ı Şerife",
		arabic: "اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ",
		meaning: "Allah’ım! Efendimiz Muhammed’e salât ve selâm eyle.",
		defaultTarget: 100
	},
	{
		id: "istigfar",
		title: "Estağfirullah el-Azîm",
		arabic: "أَسْتَغْفِرُ اللّٰهَ الْعَظِيمَ",
		meaning: "Azîm olan Allah’tan bağışlanma dilerim.",
		defaultTarget: 100
	}
];
var TARGET_OPTIONS = [
	33,
	99,
	100,
	1e3
];
function ZikirmatikPage() {
	const [presetId, setPresetId] = useState("subhanallah");
	const [count, setCount] = useState(0);
	const [total, setTotal] = useState(0);
	const [rounds, setRounds] = useState(0);
	const [target, setTarget] = useState(33);
	const [vibrateOn, setVibrateOn] = useState(true);
	const [hydrated, setHydrated] = useState(false);
	useEffect(() => {
		try {
			const raw = window.localStorage.getItem("mp_zikir_v4");
			if (raw) {
				const parsed = JSON.parse(raw);
				if (typeof parsed.presetId === "string") setPresetId(parsed.presetId);
				if (typeof parsed.count === "number") setCount(parsed.count);
				if (typeof parsed.total === "number") setTotal(parsed.total);
				if (typeof parsed.rounds === "number") setRounds(parsed.rounds);
				if (typeof parsed.target === "number") setTarget(parsed.target);
				if (typeof parsed.vibrateOn === "boolean") setVibrateOn(parsed.vibrateOn);
			}
		} catch (_) {}
		setHydrated(true);
	}, []);
	useEffect(() => {
		if (!hydrated) return;
		try {
			window.localStorage.setItem("mp_zikir_v4", JSON.stringify({
				presetId,
				count,
				total,
				rounds,
				target,
				vibrateOn
			}));
		} catch (_) {}
	}, [
		hydrated,
		presetId,
		count,
		total,
		rounds,
		target,
		vibrateOn
	]);
	const currentPreset = PRESETS.find((p) => p.id === presetId) || PRESETS[0];
	const handleTap = () => {
		const nextTotal = total + 1;
		let nextCount = count + 1;
		let nextRounds = rounds;
		let completed = false;
		if (nextCount >= target) {
			nextCount = 0;
			nextRounds += 1;
			completed = true;
		}
		setCount(nextCount);
		setTotal(nextTotal);
		setRounds(nextRounds);
		if (vibrateOn && typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(completed ? [
			40,
			40,
			60
		] : 18);
	};
	const handleResetCurrent = () => {
		setCount(0);
	};
	const handleResetAll = () => {
		setCount(0);
		setTotal(0);
		setRounds(0);
	};
	const progressPct = Math.min(100, Math.round(count / target * 100));
	return /* @__PURE__ */ jsxs("main", {
		id: "main-content",
		children: [/* @__PURE__ */ jsx("section", {
			className: "border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-14",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("nav", {
						"aria-label": "İçerik Haritası",
						className: "mb-4 flex items-center gap-2 text-xs text-[#8CA297]",
						children: [
							/* @__PURE__ */ jsx(Link, {
								href: "/",
								className: "text-[#E5C158] hover:underline",
								children: "Ana Sayfa"
							}),
							/* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
							/* @__PURE__ */ jsx("span", {
								"aria-current": "page",
								children: "Online Zikirmatik"
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "text-2xl font-extrabold tracking-tight text-white sm:text-4xl",
						children: "Online Zikirmatik ve Tesbih Sayacı"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-2.5 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base",
						children: "33, 99, 100 ve 1000 hedefleriyle tarayıcınızda çalışan tesbih sayacı. Tüm sayımlarınız otomatik olarak cihaz hafızasında kalır."
					})
				]
			})
		}), /* @__PURE__ */ jsx("section", {
			className: "py-8 sm:py-14",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto grid max-w-6xl gap-6 px-4 sm:gap-8 sm:px-6 lg:grid-cols-12",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "rounded-3xl border border-[#E5C158]/25 bg-[#0D1B15] p-5 text-center shadow-xl sm:p-8 lg:col-span-7",
					children: [
						/* @__PURE__ */ jsx("div", {
							className: "font-arabic text-3xl leading-relaxed text-[#E5C158] sm:text-4xl",
							children: currentPreset.arabic
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-1 text-lg font-bold text-white",
							children: currentPreset.title
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-1 text-xs text-[#8CA297]",
							children: currentPreset.meaning
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mx-auto mt-5 max-w-md rounded-2xl border border-white/10 bg-[#070E0B] p-4 sm:mt-6 sm:p-5",
							children: [
								/* @__PURE__ */ jsx("div", {
									className: "font-mono text-5xl font-extrabold tabular-nums text-white sm:text-7xl",
									children: count
								}),
								/* @__PURE__ */ jsx("div", {
									className: "mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#12241C]",
									children: /* @__PURE__ */ jsx("div", {
										className: "h-full rounded-full bg-[#E5C158] transition-all duration-150",
										style: { width: `${progressPct}%` }
									})
								}),
								/* @__PURE__ */ jsxs("div", {
									className: "mt-3 flex items-center justify-center gap-4 text-xs text-[#8CA297] tabular-nums sm:gap-6",
									children: [
										/* @__PURE__ */ jsxs("span", { children: ["Hedef: ", /* @__PURE__ */ jsx("strong", {
											className: "text-[#E5C158]",
											children: target
										})] }),
										/* @__PURE__ */ jsxs("span", { children: ["Tur: ", /* @__PURE__ */ jsx("strong", {
											className: "text-white",
											children: rounds
										})] }),
										/* @__PURE__ */ jsxs("span", { children: ["Toplam: ", /* @__PURE__ */ jsx("strong", {
											className: "text-white",
											children: total
										})] })
									]
								})
							]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "my-6 flex justify-center sm:my-7",
							children: /* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: handleTap,
								className: "flex h-40 w-40 touch-manipulation select-none flex-col items-center justify-center rounded-full border-2 border-[#E5C158] bg-gradient-to-b from-[#199969] to-[#116445] text-white shadow-2xl shadow-emerald-950/60 transition active:scale-95 sm:h-44 sm:w-44",
								children: [/* @__PURE__ */ jsx("span", {
									className: "text-lg font-extrabold tracking-wide",
									children: "ZİKİR ÇEK"
								}), /* @__PURE__ */ jsx("span", {
									className: "mt-1 text-xs text-emerald-100/80",
									children: "+1 Dokun"
								})]
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "flex flex-wrap items-center justify-center gap-2",
							children: TARGET_OPTIONS.map((opt) => /* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: () => setTarget(opt),
								className: `rounded-full border px-3.5 py-2 text-xs font-semibold tabular-nums transition sm:py-1.5 ${target === opt ? "border-[#E5C158] bg-[#E5C158] text-[#070E0B]" : "border-white/10 bg-[#12241C] text-[#B6C7BE] hover:border-white/25"}`,
								children: ["Hedef ", opt]
							}, opt))
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-4 flex flex-wrap items-center justify-center gap-2",
							children: [
								/* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => setVibrateOn((v) => !v),
									className: `inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition sm:py-2 ${vibrateOn ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300" : "border-white/10 bg-[#12241C] text-[#8CA297]"}`,
									children: [/* @__PURE__ */ jsx(Vibrate, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ jsxs("span", { children: ["Titreşim: ", vibrateOn ? "Açık" : "Kapalı"] })]
								}),
								/* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: handleResetCurrent,
									className: "inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#12241C] px-3.5 py-2.5 text-xs font-semibold text-[#B6C7BE] transition hover:text-white sm:py-2",
									children: [/* @__PURE__ */ jsx(RotateCcw, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ jsx("span", { children: "Turu Sıfırla" })]
								}),
								/* @__PURE__ */ jsx("button", {
									type: "button",
									onClick: handleResetAll,
									className: "inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#12241C] px-3.5 py-2.5 text-xs font-semibold text-[#94A89E] transition hover:border-red-400/40 hover:text-red-300 sm:py-2",
									children: /* @__PURE__ */ jsx("span", { children: "Tümünü Sıfırla" })
								})
							]
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "space-y-4 lg:col-span-5",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "text-base font-bold text-white",
							children: "Hazır Zikirler"
						}),
						/* @__PURE__ */ jsx("div", {
							className: "space-y-2.5",
							children: PRESETS.map((p) => {
								const active = p.id === presetId;
								return /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => {
										setPresetId(p.id);
										setTarget(p.defaultTarget);
										setCount(0);
									},
									className: `flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition ${active ? "border-[#E5C158] bg-[#12241C]" : "border-white/[0.08] bg-[#0D1B15] hover:border-white/25"}`,
									children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
										className: "text-sm font-bold text-white",
										children: p.title
									}), /* @__PURE__ */ jsx("div", {
										className: "mt-0.5 text-xs text-[#8CA297]",
										children: p.meaning
									})] }), /* @__PURE__ */ jsx("div", {
										className: "font-arabic shrink-0 text-xl text-[#E5C158]",
										children: p.arabic
									})]
								}, p.id);
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "rounded-2xl border border-[#E5C158]/25 bg-[#0D1B15] p-5",
							children: /* @__PURE__ */ jsxs("div", {
								className: "flex items-start gap-3",
								children: [/* @__PURE__ */ jsx(Smartphone, { className: "mt-0.5 h-5 w-5 shrink-0 text-[#E5C158]" }), /* @__PURE__ */ jsxs("div", { children: [
									/* @__PURE__ */ jsx("h3", {
										className: "text-sm font-bold text-white",
										children: "Ana Ekran Zikir Kartı"
									}),
									/* @__PURE__ */ jsx("p", {
										className: "mt-1 text-xs leading-relaxed text-[#9AB0A6]",
										children: "Telefonunuzu açmadan doğrudan ana ekrandan zikir saymak için Mümin Pusulası uygulamasının Zikirmatik kartını kullanabilirsiniz."
									}),
									/* @__PURE__ */ jsx(Link, {
										href: "/android-namaz-widgetlari",
										className: "mt-2.5 inline-block text-xs font-semibold text-[#E5C158] hover:underline",
										children: "Kartları incele →"
									})
								] })]
							})
						})
					]
				})]
			})
		})]
	});
}
//#endregion
//#region web-src/data/religiousDays.ts
var RELIGIOUS_DAYS = [
	{
		"iso": "2026-01-15",
		"shortName": "Miraç Kandili",
		"label": "15 Ocak 2026 Perşembe",
		"title": "Miraç Kandili",
		"dateDisplay": "15 Ocak 2026",
		"dayDisplay": "Perşembe",
		"year": 2026
	},
	{
		"iso": "2026-02-02",
		"shortName": "Berat Kandili",
		"label": "2 Şubat 2026 Pazartesi",
		"title": "Berat Kandili",
		"dateDisplay": "2 Şubat 2026",
		"dayDisplay": "Pazartesi",
		"year": 2026
	},
	{
		"iso": "2026-02-19",
		"shortName": "Ramazan Başlangıcı",
		"label": "19 Şubat 2026 Perşembe",
		"title": "Ramazan Başlangıcı (İlk Oruç)",
		"dateDisplay": "19 Şubat 2026",
		"dayDisplay": "Perşembe",
		"year": 2026
	},
	{
		"iso": "2026-03-16",
		"shortName": "Kadir Gecesi",
		"label": "16 Mart 2026 Pazartesi",
		"title": "Kadir Gecesi",
		"dateDisplay": "16 Mart 2026",
		"dayDisplay": "Pazartesi",
		"year": 2026
	},
	{
		"iso": "2026-03-19",
		"shortName": "Ramazan Bayramı Arefesi",
		"label": "19 Mart 2026 Perşembe",
		"title": "Ramazan Bayramı Arefesi",
		"dateDisplay": "19 Mart 2026",
		"dayDisplay": "Perşembe",
		"year": 2026
	},
	{
		"iso": "2026-03-20",
		"shortName": "Ramazan Bayramı 1. Gün",
		"label": "20 Mart 2026 Cuma",
		"title": "Ramazan Bayramı (1–3. Günler)",
		"dateDisplay": "20–22 Mart 2026",
		"dayDisplay": "Cuma – Pazar",
		"year": 2026
	},
	{
		"iso": "2026-05-26",
		"shortName": "Kurban Bayramı Arefesi",
		"label": "26 Mayıs 2026 Salı",
		"title": "Kurban Bayramı Arefesi",
		"dateDisplay": "26 Mayıs 2026",
		"dayDisplay": "Salı",
		"year": 2026
	},
	{
		"iso": "2026-05-27",
		"shortName": "Kurban Bayramı 1. Gün",
		"label": "27 Mayıs 2026 Çarşamba",
		"title": "Kurban Bayramı (1–4. Günler)",
		"dateDisplay": "27–30 Mayıs 2026",
		"dayDisplay": "Çarşamba – Cumartesi",
		"year": 2026
	},
	{
		"iso": "2026-06-16",
		"shortName": "Hicri Yılbaşı (1448)",
		"label": "16 Haziran 2026 Salı",
		"title": "Hicri Yılbaşı (1 Muharrem 1448)",
		"dateDisplay": "16 Haziran 2026",
		"dayDisplay": "Salı",
		"year": 2026
	},
	{
		"iso": "2026-06-25",
		"shortName": "Aşure Günü",
		"label": "25 Haziran 2026 Perşembe",
		"title": "Aşure Günü (10 Muharrem)",
		"dateDisplay": "25 Haziran 2026",
		"dayDisplay": "Perşembe",
		"year": 2026
	},
	{
		"iso": "2026-08-24",
		"shortName": "Mevlid Kandili",
		"label": "24 Ağustos 2026 Pazartesi",
		"title": "Mevlid Kandili",
		"dateDisplay": "24 Ağustos 2026",
		"dayDisplay": "Pazartesi",
		"year": 2026
	},
	{
		"iso": "2026-12-10",
		"shortName": "Regaip Kandili & Üç Aylar",
		"label": "10 Aralık 2026 Perşembe",
		"title": "Üç Ayların Başlangıcı ve Regaip Kandili",
		"dateDisplay": "10 Aralık 2026",
		"dayDisplay": "Perşembe",
		"year": 2026
	},
	{
		"iso": "2027-01-04",
		"shortName": "Miraç Kandili",
		"label": "4 Ocak 2027 Pazartesi",
		"title": "Miraç Kandili",
		"dateDisplay": "4 Ocak 2027",
		"dayDisplay": "Pazartesi",
		"year": 2027
	},
	{
		"iso": "2027-01-22",
		"shortName": "Berat Kandili",
		"label": "22 Ocak 2027 Cuma",
		"title": "Berat Kandili",
		"dateDisplay": "22 Ocak 2027",
		"dayDisplay": "Cuma",
		"year": 2027
	},
	{
		"iso": "2027-02-08",
		"shortName": "Ramazan Başlangıcı",
		"label": "8 Şubat 2027 Pazartesi",
		"title": "Ramazan Başlangıcı (İlk Oruç)",
		"dateDisplay": "8 Şubat 2027",
		"dayDisplay": "Pazartesi",
		"year": 2027
	},
	{
		"iso": "2027-03-05",
		"shortName": "Kadir Gecesi",
		"label": "5 Mart 2027 Cuma",
		"title": "Kadir Gecesi",
		"dateDisplay": "5 Mart 2027",
		"dayDisplay": "Cuma",
		"year": 2027
	},
	{
		"iso": "2027-03-08",
		"shortName": "Ramazan Bayramı Arefesi",
		"label": "8 Mart 2027 Pazartesi",
		"title": "Ramazan Bayramı Arefesi",
		"dateDisplay": "8 Mart 2027",
		"dayDisplay": "Pazartesi",
		"year": 2027
	},
	{
		"iso": "2027-03-09",
		"shortName": "Ramazan Bayramı 1. Gün",
		"label": "9 Mart 2027 Salı",
		"title": "Ramazan Bayramı (1–3. Günler)",
		"dateDisplay": "9–11 Mart 2027",
		"dayDisplay": "Salı – Perşembe",
		"year": 2027
	},
	{
		"iso": "2027-05-15",
		"shortName": "Kurban Bayramı Arefesi",
		"label": "15 Mayıs 2027 Cumartesi",
		"title": "Kurban Bayramı Arefesi",
		"dateDisplay": "15 Mayıs 2027",
		"dayDisplay": "Cumartesi",
		"year": 2027
	},
	{
		"iso": "2027-05-16",
		"shortName": "Kurban Bayramı 1. Gün",
		"label": "16 Mayıs 2027 Pazar",
		"title": "Kurban Bayramı (1–4. Günler)",
		"dateDisplay": "16–19 Mayıs 2027",
		"dayDisplay": "Pazar – Çarşamba",
		"year": 2027
	},
	{
		"iso": "2027-06-06",
		"shortName": "Hicri Yılbaşı (1449)",
		"label": "6 Haziran 2027 Pazar",
		"title": "Hicri Yılbaşı (1 Muharrem 1449)",
		"dateDisplay": "6 Haziran 2027",
		"dayDisplay": "Pazar",
		"year": 2027
	},
	{
		"iso": "2027-06-15",
		"shortName": "Aşure Günü",
		"label": "15 Haziran 2027 Salı",
		"title": "Aşure Günü (10 Muharrem)",
		"dateDisplay": "15 Haziran 2027",
		"dayDisplay": "Salı",
		"year": 2027
	},
	{
		"iso": "2027-08-13",
		"shortName": "Mevlid Kandili",
		"label": "13 Ağustos 2027 Cuma",
		"title": "Mevlid Kandili",
		"dateDisplay": "13 Ağustos 2027",
		"dayDisplay": "Cuma",
		"year": 2027
	},
	{
		"iso": "2027-11-29",
		"shortName": "Üç Ayların Başlangıcı",
		"label": "29 Kasım 2027 Pazartesi",
		"title": "Üç Ayların Başlangıcı",
		"dateDisplay": "29 Kasım 2027",
		"dayDisplay": "Pazartesi",
		"year": 2027
	},
	{
		"iso": "2027-12-02",
		"shortName": "Regaip Kandili",
		"label": "2 Aralık 2027 Perşembe",
		"title": "Regaip Kandili",
		"dateDisplay": "2 Aralık 2027",
		"dayDisplay": "Perşembe",
		"year": 2027
	},
	{
		"iso": "2027-12-24",
		"shortName": "Miraç Kandili",
		"label": "24 Aralık 2027 Cuma",
		"title": "Miraç Kandili (Yılın 2. Miraç Kandili)",
		"dateDisplay": "24 Aralık 2027",
		"dayDisplay": "Cuma",
		"year": 2027
	}
];
//#endregion
//#region web-src/pages/DiniGunlerPage.tsx
function DiniGunlerPage() {
	const todayIso = getTurkeyTodayParts().iso;
	const { nextDay, diffDays } = useMemo(() => {
		const todayDate = (/* @__PURE__ */ new Date(`${todayIso}T00:00:00Z`)).getTime();
		for (const item of RELIGIOUS_DAYS) {
			const targetMs = (/* @__PURE__ */ new Date(`${item.iso}T00:00:00Z`)).getTime();
			if (targetMs >= todayDate) return {
				nextDay: item,
				diffDays: Math.round((targetMs - todayDate) / 864e5)
			};
		}
		return {
			nextDay: RELIGIOUS_DAYS[RELIGIOUS_DAYS.length - 1],
			diffDays: 0
		};
	}, [todayIso]);
	const list2026 = RELIGIOUS_DAYS.filter((d) => d.year === 2026);
	const list2027 = RELIGIOUS_DAYS.filter((d) => d.year === 2027);
	return /* @__PURE__ */ jsxs("main", {
		id: "main-content",
		children: [/* @__PURE__ */ jsx("section", {
			className: "border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [/* @__PURE__ */ jsxs("nav", {
					"aria-label": "İçerik Haritası",
					className: "mb-4 flex items-center gap-2 text-xs text-[#8CA297]",
					children: [
						/* @__PURE__ */ jsx(Link, {
							href: "/",
							className: "text-[#E5C158] hover:underline",
							children: "Ana Sayfa"
						}),
						/* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
						/* @__PURE__ */ jsx("span", {
							"aria-current": "page",
							children: "2026–2027 Dini Günler"
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "grid items-center gap-6 lg:grid-cols-12",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "lg:col-span-8",
						children: [/* @__PURE__ */ jsx("h1", {
							className: "text-2xl font-extrabold tracking-tight text-white sm:text-4xl",
							children: "2026 ve 2027 Dini Günler Takvimi"
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base",
							children: "Üç Aylar, Regaip, Miraç, Berat, Kadir Gecesi, Ramazan Başlangıcı, Ramazan Bayramı, Kurban Bayramı, Hicri Yılbaşı ve Aşure Günü tarihleri."
						})]
					}), /* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-[#E5C158]/35 bg-[#0D1B15] p-5 sm:p-6 lg:col-span-4",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E5C158]",
								children: [/* @__PURE__ */ jsx(CalendarDays, { className: "h-4 w-4 shrink-0" }), /* @__PURE__ */ jsxs("span", { children: ["Sıradaki Dini Gün: ", nextDay.shortName] })]
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-2 text-3xl font-extrabold tabular-nums text-white",
								children: diffDays === 0 ? "Bugün" : `${diffDays} gün kaldı`
							}),
							/* @__PURE__ */ jsx("div", {
								className: "mt-1.5 text-xs text-[#9AB0A6]",
								children: nextDay.label
							})
						]
					})]
				})]
			})
		}), /* @__PURE__ */ jsx("section", {
			className: "py-10 sm:py-16",
			children: /* @__PURE__ */ jsx("div", {
				className: "mx-auto max-w-5xl space-y-10 px-4 sm:px-6",
				children: [{
					year: 2026,
					rows: list2026
				}, {
					year: 2027,
					rows: list2027
				}].map((block) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("h2", {
					className: "mb-4 text-xl font-bold text-white",
					children: [block.year, " Dini Günler ve Kandiller"]
				}), /* @__PURE__ */ jsx("div", {
					className: "overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0D1B15]",
					children: /* @__PURE__ */ jsxs("table", {
						className: "w-full text-left text-xs sm:text-sm",
						children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
							className: "border-b border-white/[0.08] bg-[#12241C] text-[11px] uppercase tracking-wider text-[#E5C158] sm:text-xs",
							children: [
								/* @__PURE__ */ jsx("th", {
									className: "px-3.5 py-3 sm:px-5 sm:py-3.5",
									children: "Dini Gün / Gece"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "px-3.5 py-3 sm:px-5 sm:py-3.5",
									children: "Tarih"
								}),
								/* @__PURE__ */ jsx("th", {
									className: "px-3.5 py-3 sm:px-5 sm:py-3.5",
									children: "Gün"
								})
							]
						}) }), /* @__PURE__ */ jsx("tbody", {
							className: "divide-y divide-white/[0.06]",
							children: block.rows.map((r) => {
								const isNext = r.iso === nextDay.iso;
								const isPast = r.iso < todayIso;
								return /* @__PURE__ */ jsxs("tr", {
									className: isNext ? "bg-[#158058]/20 font-semibold text-white" : isPast ? "text-[#6B8076]" : "text-[#C5D5CD]",
									children: [
										/* @__PURE__ */ jsxs("td", {
											className: "px-3.5 py-3 sm:px-5 sm:py-3.5",
											children: [/* @__PURE__ */ jsx("span", { children: r.title }), isNext && /* @__PURE__ */ jsx("span", {
												className: "ml-2 inline-block rounded-full bg-[#E5C158] px-2 py-0.5 text-[10px] font-bold text-[#070E0B]",
												children: "Sıradaki"
											})]
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-3.5 py-3 tabular-nums sm:px-5 sm:py-3.5",
											children: r.dateDisplay
										}),
										/* @__PURE__ */ jsx("td", {
											className: "whitespace-nowrap px-3.5 py-3 sm:px-5 sm:py-3.5",
											children: r.dayDisplay
										})
									]
								}, `${r.iso}-${r.title}`);
							})
						})]
					})
				})] }, block.year))
			})
		})]
	});
}
//#endregion
//#region web-src/data/esma.ts
var ESMAUL_HUSNA = [
	{
		"num": "01",
		"arabic": "اَللّٰهُ",
		"name": "Allah",
		"meaning": "Bütün kemal sıfatları kendinde toplayan tek ilâhın özel ismi."
	},
	{
		"num": "02",
		"arabic": "اَلرَّحْمٰنُ",
		"name": "Er-Rahmân",
		"meaning": "Dünyada bütün mahlûkata ayrım gözetmeksizin merhamet eden."
	},
	{
		"num": "03",
		"arabic": "اَلرَّحِيمُ",
		"name": "Er-Rahîm",
		"meaning": "Ahirette yalnızca müminlere sonsuz ikram ve rahmet eden."
	},
	{
		"num": "04",
		"arabic": "اَلْمَلِكُ",
		"name": "El-Melik",
		"meaning": "Bütün kâinatın mutlak sahibi ve hükümdarı."
	},
	{
		"num": "05",
		"arabic": "اَلْقُدُّوسُ",
		"name": "El-Kuddûs",
		"meaning": "Her türlü eksiklik ve kusurdan tamamen uzak, tertemiz."
	},
	{
		"num": "06",
		"arabic": "اَلسَّلَامُ",
		"name": "Es-Selâm",
		"meaning": "Her çeşit tehlikeden esenliğe çıkaran, barış ve selamet kaynağı."
	},
	{
		"num": "07",
		"arabic": "اَلْمُؤْمِنُ",
		"name": "El-Mü'min",
		"meaning": "Kalplere iman ve güven veren, vaadine sadık."
	},
	{
		"num": "08",
		"arabic": "اَلْمُهَيْمِنُ",
		"name": "El-Müheymin",
		"meaning": "Her şeyi gözetip koruyan ve hükmü altında tutan."
	},
	{
		"num": "09",
		"arabic": "اَلْعَزِيزُ",
		"name": "El-Azîz",
		"meaning": "İzzet ve güç sahibi, mağlup edilmesi imkânsız."
	},
	{
		"num": "10",
		"arabic": "اَلْجَبَّارُ",
		"name": "El-Cebbâr",
		"meaning": "Kırılanları onaran, dilediğini mutlak surette yürüten."
	},
	{
		"num": "11",
		"arabic": "اَلْمُتَكَبِّرُ",
		"name": "El-Mütekebbir",
		"meaning": "Büyüklük ve azameti her şeyin üstünde olan."
	},
	{
		"num": "12",
		"arabic": "اَلْخَالِقُ",
		"name": "El-Hâlık",
		"meaning": "Her şeyi yoktan ölçülü biçimde var eden."
	},
	{
		"num": "13",
		"arabic": "اَلْبَارِئُ",
		"name": "El-Bâri",
		"meaning": "Her şeyi birbiriyle uyumlu ve kusursuz yaratan."
	},
	{
		"num": "14",
		"arabic": "اَلْمُصَوِّرُ",
		"name": "El-Musavvir",
		"meaning": "Varlıklara en güzel şekil ve sûreti veren."
	},
	{
		"num": "15",
		"arabic": "اَلْغَفَّارُ",
		"name": "El-Gaffâr",
		"meaning": "Günahları örten ve tekrar tekrar bağışlayan."
	},
	{
		"num": "16",
		"arabic": "اَلْقَهَّارُ",
		"name": "El-Kahhâr",
		"meaning": "Her şeye mutlak galip gelen ve boyun eğdiren."
	},
	{
		"num": "17",
		"arabic": "اَلْوَهَّابُ",
		"name": "El-Vehhâb",
		"meaning": "Karşılıksız olarak bol bol ihsan ve hibe eden."
	},
	{
		"num": "18",
		"arabic": "اَلرَّزَّاقُ",
		"name": "Er-Rezzâk",
		"meaning": "Bütün canlıların rızkını yaratıp ulaştıran."
	},
	{
		"num": "19",
		"arabic": "اَلْفَتَّاحُ",
		"name": "El-Fettâh",
		"meaning": "Her türlü müşkülü açan ve kolaylaştıran."
	},
	{
		"num": "20",
		"arabic": "اَلْعَلِيمُ",
		"name": "El-Alîm",
		"meaning": "Gizli açık her şeyi eksiksiz bilen."
	},
	{
		"num": "21",
		"arabic": "اَلْقَابِضُ",
		"name": "El-Kâbıd",
		"meaning": "Dilediğinde rızkı ve imkânı hikmetle daraltan."
	},
	{
		"num": "22",
		"arabic": "اَلْبَاسِطُ",
		"name": "El-Bâsıt",
		"meaning": "Dilediğine rızkı, huzuru ve imkânı genişleten."
	},
	{
		"num": "23",
		"arabic": "اَلْخَافِضُ",
		"name": "El-Hâfıd",
		"meaning": "Kibirlenenleri alçaltan."
	},
	{
		"num": "24",
		"arabic": "اَلرَّافِعُ",
		"name": "Er-Râfi'",
		"meaning": "Müminlerin derecesini ve şerefini yükselten."
	},
	{
		"num": "25",
		"arabic": "اَلْمُعِزُّ",
		"name": "El-Mu'izz",
		"meaning": "Dilediğine izzet, şeref ve değer veren."
	},
	{
		"num": "26",
		"arabic": "اَلْمُذِلُّ",
		"name": "El-Müzill",
		"meaning": "Hak edeni zelil kılan."
	},
	{
		"num": "27",
		"arabic": "اَلسَّمِيعُ",
		"name": "Es-Semî'",
		"meaning": "Her sesi ve her duayı eksiksiz işiten."
	},
	{
		"num": "28",
		"arabic": "اَلْبَصِيرُ",
		"name": "El-Basîr",
		"meaning": "Her şeyi açıkça gören."
	},
	{
		"num": "29",
		"arabic": "اَلْحَكَمُ",
		"name": "El-Hakem",
		"meaning": "Hükmü kesin ve adil son söz sahibi."
	},
	{
		"num": "30",
		"arabic": "اَلْعَدْلُ",
		"name": "El-Adl",
		"meaning": "Mutlak adalet sahibi, zulmetmeyen."
	},
	{
		"num": "31",
		"arabic": "اَللَّطِيفُ",
		"name": "El-Latîf",
		"meaning": "En ince ayrıntıları bilen, kullarına lütufkâr davranan."
	},
	{
		"num": "32",
		"arabic": "اَلْخَبِيرُ",
		"name": "El-Habîr",
		"meaning": "Her şeyin iç yüzünden haberdar olan."
	},
	{
		"num": "33",
		"arabic": "اَلْحَلِيمُ",
		"name": "El-Halîm",
		"meaning": "Cezalandırmada acele etmeyen, yumuşak muamele eden."
	},
	{
		"num": "34",
		"arabic": "اَلْعَظِيمُ",
		"name": "El-Azîm",
		"meaning": "Zatı ve sıfatları pek yüce ve ulu olan."
	},
	{
		"num": "35",
		"arabic": "اَلْغَفُورُ",
		"name": "El-Gafûr",
		"meaning": "Mağfireti ve affı sınırsız olan."
	},
	{
		"num": "36",
		"arabic": "اَلشَّكُورُ",
		"name": "Eş-Şekûr",
		"meaning": "Az iyiliğe bile kat kat karşılık veren."
	},
	{
		"num": "37",
		"arabic": "اَلْعَلِيُّ",
		"name": "El-Aliyy",
		"meaning": "Yücelikte sınırı olmayan."
	},
	{
		"num": "38",
		"arabic": "اَلْكَبِيرُ",
		"name": "El-Kebîr",
		"meaning": "Büyüklüğüne erişilemeyen."
	},
	{
		"num": "39",
		"arabic": "اَلْحَفِيظُ",
		"name": "El-Hafîz",
		"meaning": "Her şeyi muhafaza eden ve koruyan."
	},
	{
		"num": "40",
		"arabic": "اَلْمُقِيتُ",
		"name": "El-Mukît",
		"meaning": "Her yaratılmışın azığını ve kuvvetini veren."
	},
	{
		"num": "41",
		"arabic": "اَلْحَسِيبُ",
		"name": "El-Hasîb",
		"meaning": "Kullarına yeten ve her şeyin hesabını gören."
	},
	{
		"num": "42",
		"arabic": "اَلْجَلِيلُ",
		"name": "El-Celîl",
		"meaning": "Celâl, azamet ve haşmet sahibi."
	},
	{
		"num": "43",
		"arabic": "اَلْكَرِيمُ",
		"name": "El-Kerîm",
		"meaning": "Cömertliği ve ikramı sonsuz olan."
	},
	{
		"num": "44",
		"arabic": "اَلرَّقِيبُ",
		"name": "Er-Rakîb",
		"meaning": "Her an bütün varlıkları gözetleyen."
	},
	{
		"num": "45",
		"arabic": "اَلْمُجِيبُ",
		"name": "El-Mücîb",
		"meaning": "Dualara ve yakarışlara icabet eden."
	},
	{
		"num": "46",
		"arabic": "اَلْوَاسِعُ",
		"name": "El-Vâsi'",
		"meaning": "İlmi, rahmeti ve kudreti her şeyi kuşatan."
	},
	{
		"num": "47",
		"arabic": "اَلْحَكِيمُ",
		"name": "El-Hakîm",
		"meaning": "Her işi ve emri hikmetli olan."
	},
	{
		"num": "48",
		"arabic": "اَلْوَدُودُ",
		"name": "El-Vedûd",
		"meaning": "Kullarını seven ve sevilmeye en lâyık olan."
	},
	{
		"num": "49",
		"arabic": "اَلْمَجِيدُ",
		"name": "El-Mecîd",
		"meaning": "Şanı yüce ve keremi pek bol olan."
	},
	{
		"num": "50",
		"arabic": "اَلْبَاعِثُ",
		"name": "El-Bâis",
		"meaning": "Ölüleri dirilten ve peygamberler gönderen."
	},
	{
		"num": "51",
		"arabic": "اَلشَّهِيدُ",
		"name": "Eş-Şehîd",
		"meaning": "Her yerde hazır, her şeye şahit olan."
	},
	{
		"num": "52",
		"arabic": "اَلْحَقُّ",
		"name": "El-Hakk",
		"meaning": "Varlığı hiç değişmeden daima gerçek olan."
	},
	{
		"num": "53",
		"arabic": "اَلْوَكِيلُ",
		"name": "El-Vekîl",
		"meaning": "Kendisine güvenenlerin işini en güzel sonuçlandıran."
	},
	{
		"num": "54",
		"arabic": "اَلْقَوِيُّ",
		"name": "El-Kaviyy",
		"meaning": "Güç ve kuvveti sınırsız olan."
	},
	{
		"num": "55",
		"arabic": "اَلْمَتِينُ",
		"name": "El-Metîn",
		"meaning": "Sarsılmaz kudret ve sağlamlık sahibi."
	},
	{
		"num": "56",
		"arabic": "اَلْوَلِيُّ",
		"name": "El-Veliyy",
		"meaning": "İnananların dostu ve yardımcısı."
	},
	{
		"num": "57",
		"arabic": "اَلْحَمِيدُ",
		"name": "El-Hamîd",
		"meaning": "Övgüye en lâyık, bütün hamdlerin sahibi."
	},
	{
		"num": "58",
		"arabic": "اَلْمُحْصِي",
		"name": "El-Muhsî",
		"meaning": "Her şeyin sayısını eksiksiz bilen."
	},
	{
		"num": "59",
		"arabic": "اَلْمُبْدِئُ",
		"name": "El-Mübdi'",
		"meaning": "Maddesiz ve örneksiz ilk defa yaratan."
	},
	{
		"num": "60",
		"arabic": "اَلْمُعِيدُ",
		"name": "El-Muîd",
		"meaning": "Öldükten sonra tekrar yaratan."
	},
	{
		"num": "61",
		"arabic": "اَلْمُحْيِي",
		"name": "El-Muhyî",
		"meaning": "Can veren ve kalplere hayat bahşeden."
	},
	{
		"num": "62",
		"arabic": "اَلْمُمِيتُ",
		"name": "El-Mümît",
		"meaning": "Ölümü yaratan ve canları alan."
	},
	{
		"num": "63",
		"arabic": "اَلْحَيُّ",
		"name": "El-Hayy",
		"meaning": "Ezeli ve ebedi diri olan."
	},
	{
		"num": "64",
		"arabic": "اَلْقَيُّومُ",
		"name": "El-Kayyûm",
		"meaning": "Her şeyi ayakta tutan, kendi kendine kaim olan."
	},
	{
		"num": "65",
		"arabic": "اَلْوَاجِدُ",
		"name": "El-Vâcid",
		"meaning": "İstediğini anında bulan, hiçbir şeye muhtaç olmayan."
	},
	{
		"num": "66",
		"arabic": "اَلْمَاجِدُ",
		"name": "El-Mâcid",
		"meaning": "Kadri ve şanı yüce, keremi bol."
	},
	{
		"num": "67",
		"arabic": "اَلْوَاحِدُ",
		"name": "El-Vâhid",
		"meaning": "Zatında, sıfatlarında ve işlerinde tek olan."
	},
	{
		"num": "68",
		"arabic": "اَلصَّمَدُ",
		"name": "Es-Samed",
		"meaning": "Her şeyin kendisine muhtaç olduğu, kimseye muhtaç olmayan."
	},
	{
		"num": "69",
		"arabic": "اَلْقَادِرُ",
		"name": "El-Kâdir",
		"meaning": "İstediğini yapmaya gücü yeten."
	},
	{
		"num": "70",
		"arabic": "اَلْمُقْتَدِرُ",
		"name": "El-Muktedir",
		"meaning": "Mutlak kudret ve tasarruf sahibi."
	},
	{
		"num": "71",
		"arabic": "اَلْمُقَدِّمُ",
		"name": "El-Mukaddim",
		"meaning": "Dilediğini öne geçiren ve yücelten."
	},
	{
		"num": "72",
		"arabic": "اَلْمُؤَخِّرُ",
		"name": "El-Muahhir",
		"meaning": "Dilediğini geriye bırakan."
	},
	{
		"num": "73",
		"arabic": "اَلْأَوَّلُ",
		"name": "El-Evvel",
		"meaning": "Başlangıcı olmayan, her şeyden önce var olan."
	},
	{
		"num": "74",
		"arabic": "اَلْآخِرُ",
		"name": "El-Âhir",
		"meaning": "Sonu olmayan, her şeyden sonra baki kalan."
	},
	{
		"num": "75",
		"arabic": "اَلظَّاهِرُ",
		"name": "Ez-Zâhir",
		"meaning": "Varlığı bütün delillerle açıkça bilinen."
	},
	{
		"num": "76",
		"arabic": "اَلْبَاطِنُ",
		"name": "El-Bâtın",
		"meaning": "Mahiyeti duyularla kavranamayan, her gizliyi bilen."
	},
	{
		"num": "77",
		"arabic": "اَلْوَالِي",
		"name": "El-Vâlî",
		"meaning": "Kâinatı tek başına idare eden."
	},
	{
		"num": "78",
		"arabic": "اَلْمُتَعَالِي",
		"name": "El-Müteâlî",
		"meaning": "Yaratılmışların sıfatlarından yüce olan."
	},
	{
		"num": "79",
		"arabic": "اَلْبَرُّ",
		"name": "El-Berr",
		"meaning": "Kullarına karşı iyilik ve ihsanı çok olan."
	},
	{
		"num": "80",
		"arabic": "اَلتَّوَّابُ",
		"name": "Et-Tevvâb",
		"meaning": "Tevbeleri kabul eden ve tevbeye yönelten."
	},
	{
		"num": "81",
		"arabic": "اَلْمُنْتَقِمُ",
		"name": "El-Müntekım",
		"meaning": "Zalimlere adaletiyle hak ettikleri karşılığı veren."
	},
	{
		"num": "82",
		"arabic": "اَلْعَفُوُّ",
		"name": "El-Afüvv",
		"meaning": "Günahları kökünden silip affeden."
	},
	{
		"num": "83",
		"arabic": "اَلرَّؤُوفُ",
		"name": "Er-Raûf",
		"meaning": "Çok şefkatli ve pek merhametli olan."
	},
	{
		"num": "84",
		"arabic": "مَالِكُ الْمُلْكِ",
		"name": "Mâlikü'l-Mülk",
		"meaning": "Bütün mülkün ebedi sahibi."
	},
	{
		"num": "85",
		"arabic": "ذُو الْجَلَالِ وَالْإِكْرَامِ",
		"name": "Zü'l-Celâli ve'l-İkrâm",
		"meaning": "Hem büyüklük hem sınırsız ikram sahibi."
	},
	{
		"num": "86",
		"arabic": "اَلْمُقْسِطُ",
		"name": "El-Muksit",
		"meaning": "Her işinde tam denge ve adalet gözeten."
	},
	{
		"num": "87",
		"arabic": "اَلْجَامِعُ",
		"name": "El-Câmi'",
		"meaning": "İstediğini dilediği yerde toplayan."
	},
	{
		"num": "88",
		"arabic": "اَلْغَنِيُّ",
		"name": "El-Ganiyy",
		"meaning": "Mutlak zengin, hiçbir şeye muhtaç olmayan."
	},
	{
		"num": "89",
		"arabic": "اَلْمُغْنِي",
		"name": "El-Mugnî",
		"meaning": "Dilediğini zengin kılan ve ihtiyacını gideren."
	},
	{
		"num": "90",
		"arabic": "اَلْمَانِعُ",
		"name": "El-Mâni'",
		"meaning": "Zararı engelleyen, istemediğinin gerçekleşmesine izin vermeyen."
	},
	{
		"num": "91",
		"arabic": "اَلضَّارُّ",
		"name": "Ed-Dârr",
		"meaning": "Hikmeti gereği imtihan ve zarar verici şeyleri yaratan."
	},
	{
		"num": "92",
		"arabic": "اَلنَّافِعُ",
		"name": "En-Nâfi'",
		"meaning": "Fayda ve hayır yaratan."
	},
	{
		"num": "93",
		"arabic": "اَلنُّورُ",
		"name": "En-Nûr",
		"meaning": "Âlemleri ve kalpleri aydınlatan."
	},
	{
		"num": "94",
		"arabic": "اَلْهَادِي",
		"name": "El-Hâdî",
		"meaning": "Doğru yolu gösteren ve hidayet veren."
	},
	{
		"num": "95",
		"arabic": "اَلْبَدِيعُ",
		"name": "El-Bedî'",
		"meaning": "Eşsiz ve benzersiz güzellikte yaratan."
	},
	{
		"num": "96",
		"arabic": "اَلْبَاقِي",
		"name": "El-Bâkî",
		"meaning": "Varlığı ebedi olan, yok olmayan."
	},
	{
		"num": "97",
		"arabic": "اَلْوَارِثُ",
		"name": "El-Vâris",
		"meaning": "Bütün mülkün gerçek ve son sahibi."
	},
	{
		"num": "98",
		"arabic": "اَلرَّشِيدُ",
		"name": "Er-Reşîd",
		"meaning": "Bütün işleri en doğru hedefe ulaştıran."
	},
	{
		"num": "99",
		"arabic": "اَلصَّبُورُ",
		"name": "Es-Sabûr",
		"meaning": "Sabır ve hilmi sonsuz olan, acele etmeyen."
	}
];
//#endregion
//#region web-src/pages/EsmaulHusnaPage.tsx
function EsmaulHusnaPage() {
	const [query, setQuery] = useState("");
	const filtered = useMemo(() => {
		const q = query.trim().toLocaleLowerCase("tr");
		if (!q) return ESMAUL_HUSNA;
		return ESMAUL_HUSNA.filter((item) => item.name.toLocaleLowerCase("tr").includes(q) || item.meaning.toLocaleLowerCase("tr").includes(q) || item.arabic.includes(q) || item.num.includes(q));
	}, [query]);
	return /* @__PURE__ */ jsxs("main", {
		id: "main-content",
		children: [/* @__PURE__ */ jsx("section", {
			className: "border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("nav", {
						"aria-label": "İçerik Haritası",
						className: "mb-4 flex items-center gap-2 text-xs text-[#8CA297]",
						children: [
							/* @__PURE__ */ jsx(Link, {
								href: "/",
								className: "text-[#E5C158] hover:underline",
								children: "Ana Sayfa"
							}),
							/* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
							/* @__PURE__ */ jsx("span", {
								"aria-current": "page",
								children: "Esmâü’l-Hüsnâ (99 İsim)"
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "text-2xl font-extrabold tracking-tight text-white sm:text-4xl",
						children: "Esmâü’l-Hüsnâ — Allah’ın 99 İsmi"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base",
						children: "1’den 99’a kadar tüm Esmâü’l-Hüsnâ isimleri; Arapça yazılışı, Türkçe okunuşu ve anlamlarıyla hızlı arama rehberi."
					})
				]
			})
		}), /* @__PURE__ */ jsx("section", {
			className: "py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "mb-6 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-4 sm:p-5",
					children: [
						/* @__PURE__ */ jsx("label", {
							htmlFor: "esma-search-input",
							className: "mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E5C158]",
							children: "İsim veya Anlam Ara"
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "relative",
							children: [/* @__PURE__ */ jsx(Search, { className: "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E948A]" }), /* @__PURE__ */ jsx("input", {
								id: "esma-search-input",
								type: "search",
								value: query,
								onChange: (e) => setQuery(e.target.value),
								placeholder: "Örn: Er-Rahmân, şifa, rızık, Rezzâk...",
								className: "min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] py-2.5 pl-10 pr-4 text-base text-white placeholder-[#6D847A] outline-none transition focus:border-[#E5C158] sm:text-sm"
							})]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "mt-2 text-xs text-[#8CA297]",
							children: [filtered.length, " Esmâ listeleniyor"]
						})
					]
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: filtered.map((item) => /* @__PURE__ */ jsx("article", {
						className: "esma-card flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 transition hover:border-[#E5C158]/35 hover:bg-[#12241C]",
						children: /* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsxs("div", {
								className: "mb-3 flex items-center justify-between gap-2",
								children: [/* @__PURE__ */ jsx("span", {
									className: "rounded-full border border-[#158058]/40 bg-[#158058]/15 px-2.5 py-0.5 text-xs font-bold tabular-nums text-[#E5C158]",
									children: item.num
								}), /* @__PURE__ */ jsx("span", {
									className: "font-arabic text-2xl text-[#E5C158]",
									children: item.arabic
								})]
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "text-base font-bold text-white",
								children: item.name
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-1.5 text-sm leading-relaxed text-[#9AB0A6]",
								children: item.meaning
							})
						] })
					}, item.num))
				})]
			})
		})]
	});
}
//#endregion
//#region web-src/pages/KibleAcilariPage.tsx
function KibleAcilariPage() {
	const [query, setQuery] = useState("");
	const [selectedPlate, setSelectedPlate] = useState(34);
	const enriched = useMemo(() => ALL_81_CITIES.map((city) => ({
		city,
		qibla: calculateQiblaInfo(city)
	})), []);
	const filtered = useMemo(() => {
		const q = query.trim().toLocaleLowerCase("tr");
		if (!q) return enriched;
		return enriched.filter(({ city }) => city.name.toLocaleLowerCase("tr").includes(q) || city.slug.includes(q) || String(city.plate).padStart(2, "0").includes(q));
	}, [query, enriched]);
	const activeEntry = enriched.find((e) => e.city.plate === selectedPlate) || enriched[33];
	return /* @__PURE__ */ jsxs("main", {
		id: "main-content",
		children: [/* @__PURE__ */ jsx("section", {
			className: "border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("nav", {
						"aria-label": "İçerik Haritası",
						className: "mb-4 flex items-center gap-2 text-xs text-[#8CA297]",
						children: [
							/* @__PURE__ */ jsx(Link, {
								href: "/",
								className: "text-[#E5C158] hover:underline",
								children: "Ana Sayfa"
							}),
							/* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
							/* @__PURE__ */ jsx("span", {
								"aria-current": "page",
								children: "81 İl Kıble Açıları"
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "text-2xl font-extrabold tracking-tight text-white sm:text-4xl",
						children: "Türkiye 81 İl Kıble Açıları ve Pusula Yönü"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base",
						children: "81 il merkezi için kıble açısı, pusula yönü ve Kâbe mesafesi. Aşağıdan bir il seçerek canlı pusulayı döndürebilirsiniz."
					})
				]
			})
		}), /* @__PURE__ */ jsx("section", {
			className: "py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl space-y-6 px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "grid items-center gap-6 rounded-3xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6 md:grid-cols-[1fr_280px]",
						children: [/* @__PURE__ */ jsxs("div", { children: [
							/* @__PURE__ */ jsx("label", {
								htmlFor: "qibla-search-input",
								className: "mb-2 block text-xs font-semibold uppercase tracking-wider text-[#E5C158]",
								children: "Plaka veya İl Adı ile Filtrele"
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "relative",
								children: [/* @__PURE__ */ jsx(Search, { className: "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7E948A]" }), /* @__PURE__ */ jsx("input", {
									id: "qibla-search-input",
									type: "search",
									value: query,
									onChange: (e) => setQuery(e.target.value),
									placeholder: "Örn: Ankara, İzmir, Ordu, 34...",
									className: "min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] py-2.5 pl-10 pr-4 text-base text-white placeholder-[#6D847A] outline-none transition focus:border-[#E5C158] sm:text-sm"
								})]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-2 text-xs text-[#8CA297]",
								children: [filtered.length, " il listeleniyor"]
							}),
							/* @__PURE__ */ jsxs("div", {
								className: "mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4",
								children: [
									/* @__PURE__ */ jsxs("div", {
										className: "rounded-xl border border-white/[0.07] bg-[#12241C] p-3",
										children: [/* @__PURE__ */ jsx("div", {
											className: "text-[11px] text-[#8CA297]",
											children: "Seçili İl"
										}), /* @__PURE__ */ jsx("div", {
											className: "mt-0.5 text-sm font-bold text-white",
											children: activeEntry.city.name
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "rounded-xl border border-white/[0.07] bg-[#12241C] p-3",
										children: [/* @__PURE__ */ jsx("div", {
											className: "text-[11px] text-[#8CA297]",
											children: "Kıble Açısı"
										}), /* @__PURE__ */ jsx("div", {
											className: "mt-0.5 text-sm font-bold tabular-nums text-[#E5C158]",
											children: activeEntry.qibla.trueLabel
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "rounded-xl border border-white/[0.07] bg-[#12241C] p-3",
										children: [/* @__PURE__ */ jsx("div", {
											className: "text-[11px] text-[#8CA297]",
											children: "Pusula Açısı"
										}), /* @__PURE__ */ jsx("div", {
											className: "mt-0.5 text-sm font-bold tabular-nums text-white",
											children: activeEntry.qibla.magLabel
										})]
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "rounded-xl border border-white/[0.07] bg-[#12241C] p-3",
										children: [/* @__PURE__ */ jsx("div", {
											className: "text-[11px] text-[#8CA297]",
											children: "Kâbe Mesafesi"
										}), /* @__PURE__ */ jsxs("div", {
											className: "mt-0.5 text-sm font-bold tabular-nums text-white",
											children: [activeEntry.qibla.kmLabel, " km"]
										})]
									})
								]
							})
						] }), /* @__PURE__ */ jsxs("div", {
							className: "flex flex-col items-center rounded-2xl border border-[#E5C158]/30 bg-[#070E0B] p-5",
							children: [/* @__PURE__ */ jsxs("svg", {
								viewBox: "0 0 100 100",
								className: "h-36 w-36 sm:h-40 sm:w-40",
								children: [
									/* @__PURE__ */ jsx("circle", {
										cx: "50",
										cy: "50",
										r: "46",
										fill: "#06110D",
										stroke: "rgba(229,193,88,0.4)",
										strokeWidth: "2"
									}),
									/* @__PURE__ */ jsx("text", {
										x: "50",
										y: "13",
										textAnchor: "middle",
										fill: "#E5C158",
										fontSize: "8",
										fontWeight: "700",
										children: "K"
									}),
									/* @__PURE__ */ jsx("text", {
										x: "89",
										y: "53",
										textAnchor: "middle",
										fill: "#7E948A",
										fontSize: "8",
										children: "D"
									}),
									/* @__PURE__ */ jsx("text", {
										x: "50",
										y: "93",
										textAnchor: "middle",
										fill: "#7E948A",
										fontSize: "8",
										children: "G"
									}),
									/* @__PURE__ */ jsx("text", {
										x: "11",
										y: "53",
										textAnchor: "middle",
										fill: "#7E948A",
										fontSize: "8",
										children: "B"
									}),
									/* @__PURE__ */ jsxs("g", {
										style: {
											transform: `rotate(${activeEntry.qibla.trueDeg}deg)`,
											transformOrigin: "50px 50px",
											transition: "transform 350ms cubic-bezier(0.22, 1, 0.36, 1)"
										},
										children: [
											/* @__PURE__ */ jsx("polygon", {
												points: "50,15 54,50 50,56 46,50",
												fill: "#E5C158"
											}),
											/* @__PURE__ */ jsx("polygon", {
												points: "50,85 54,50 46,50",
												fill: "#2A4639"
											}),
											/* @__PURE__ */ jsx("circle", {
												cx: "50",
												cy: "50",
												r: "4",
												fill: "#F4F6F5"
											})
										]
									})
								]
							}), /* @__PURE__ */ jsxs("div", {
								className: "mt-2 text-center",
								children: [/* @__PURE__ */ jsx("div", {
									className: "text-lg font-extrabold tabular-nums text-[#E5C158]",
									children: activeEntry.qibla.trueLabel
								}), /* @__PURE__ */ jsx("div", {
									className: "text-xs text-[#8CA297]",
									children: activeEntry.qibla.dir
								})]
							})]
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "grid gap-3 md:hidden",
						children: filtered.map(({ city, qibla }) => {
							const selected = city.plate === selectedPlate;
							return /* @__PURE__ */ jsx("div", {
								onClick: () => setSelectedPlate(city.plate),
								className: `cursor-pointer rounded-2xl border p-4 transition ${selected ? "border-[#E5C158] bg-[#12241C]" : "border-white/[0.08] bg-[#0D1B15]"}`,
								children: /* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ jsxs("div", {
										className: "flex items-center gap-2.5",
										children: [/* @__PURE__ */ jsx("span", {
											className: "inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-[#070E0B] text-xs font-bold tabular-nums text-[#E5C158]",
											children: String(city.plate).padStart(2, "0")
										}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
											className: "text-sm font-bold text-white",
											children: city.name
										}), /* @__PURE__ */ jsxs("div", {
											className: "text-xs text-[#8CA297]",
											children: [
												qibla.dir,
												" • ",
												qibla.kmLabel,
												" km"
											]
										})] })]
									}), /* @__PURE__ */ jsxs("div", {
										className: "text-right",
										children: [/* @__PURE__ */ jsx("div", {
											className: "text-sm font-extrabold tabular-nums text-[#E5C158]",
											children: qibla.trueLabel
										}), /* @__PURE__ */ jsx(Link, {
											href: `/namaz-vakitleri/${city.slug}`,
											onClick: (e) => e.stopPropagation(),
											className: "text-xs font-semibold text-[#C5D5CD] hover:text-[#E5C158]",
											children: "Vakitler →"
										})]
									})]
								})
							}, city.slug);
						})
					}),
					/* @__PURE__ */ jsx("div", {
						className: "hidden overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0D1B15] md:block",
						children: /* @__PURE__ */ jsxs("table", {
							className: "w-full text-left text-sm",
							children: [/* @__PURE__ */ jsx("thead", { children: /* @__PURE__ */ jsxs("tr", {
								className: "border-b border-white/[0.08] bg-[#12241C] text-xs uppercase tracking-wider text-[#E5C158]",
								children: [
									/* @__PURE__ */ jsx("th", {
										className: "px-4 py-3.5",
										children: "Plaka & İl"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-4 py-3.5",
										children: "Kıble Açısı"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-4 py-3.5",
										children: "Pusula Açısı"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-4 py-3.5",
										children: "Yön"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-4 py-3.5",
										children: "Kâbe Mesafesi"
									}),
									/* @__PURE__ */ jsx("th", {
										className: "px-4 py-3.5",
										children: "Namaz Vakitleri"
									})
								]
							}) }), /* @__PURE__ */ jsx("tbody", {
								className: "divide-y divide-white/[0.06] tabular-nums",
								children: filtered.map(({ city, qibla }) => {
									const selected = city.plate === selectedPlate;
									return /* @__PURE__ */ jsxs("tr", {
										"data-plate": city.plate,
										onClick: () => setSelectedPlate(city.plate),
										className: `cursor-pointer transition ${selected ? "bg-[#E5C158]/10 font-semibold text-white" : "text-[#B6C7BE] hover:bg-white/[0.03]"}`,
										children: [
											/* @__PURE__ */ jsxs("td", {
												className: "px-4 py-3",
												children: [/* @__PURE__ */ jsx("span", {
													className: "mr-2 inline-flex min-w-[28px] justify-center rounded border border-white/10 bg-[#12241C] px-1.5 py-0.5 text-xs font-bold text-[#E5C158]",
													children: String(city.plate).padStart(2, "0")
												}), /* @__PURE__ */ jsx("span", {
													className: "text-white",
													children: city.name
												})]
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-4 py-3 text-[#E5C158]",
												children: qibla.trueLabel
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-4 py-3",
												children: qibla.magLabel
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-4 py-3",
												children: qibla.dir
											}),
											/* @__PURE__ */ jsxs("td", {
												className: "px-4 py-3",
												children: [qibla.kmLabel, " km"]
											}),
											/* @__PURE__ */ jsx("td", {
												className: "px-4 py-3",
												onClick: (e) => e.stopPropagation(),
												children: /* @__PURE__ */ jsx(Link, {
													href: `/namaz-vakitleri/${city.slug}`,
													className: "text-xs font-semibold text-[#E5C158] hover:underline",
													children: "Vakitleri Gör →"
												})
											})
										]
									}, city.slug);
								})
							})]
						})
					})
				]
			})
		})]
	});
}
//#endregion
//#region web-src/pages/KazaHesaplamaPage.tsx
var PRAYER_UNITS = [
	{
		key: "sabah",
		label: "Sabah (Farz)",
		rekat: 2
	},
	{
		key: "ogle",
		label: "Öğle (Farz)",
		rekat: 4
	},
	{
		key: "ikindi",
		label: "İkindi (Farz)",
		rekat: 4
	},
	{
		key: "aksam",
		label: "Akşam (Farz)",
		rekat: 3
	},
	{
		key: "yatsi",
		label: "Yatsı (Farz)",
		rekat: 4
	},
	{
		key: "vitir",
		label: "Vitir (Vacip)",
		rekat: 3
	}
];
function KazaHesaplamaPage() {
	const [years, setYears] = useState(2);
	const [months, setMonths] = useState(0);
	const [days, setDays] = useState(0);
	const [pace, setPace] = useState(1);
	const result = useMemo(() => {
		const safeY = Math.max(0, Number.isFinite(years) ? years : 0);
		const safeM = Math.max(0, Number.isFinite(months) ? months : 0);
		const safeD = Math.max(0, Number.isFinite(days) ? days : 0);
		const totalDays = Math.round(safeY * 365 + safeM * 30 + safeD);
		return {
			totalDays,
			totalVakit: totalDays * 6,
			totalRekat: totalDays * 20,
			estDaysToFinish: pace > 0 ? Math.ceil(totalDays / pace) : 0
		};
	}, [
		years,
		months,
		days,
		pace
	]);
	const fmt = (n) => new Intl.NumberFormat("tr-TR").format(n);
	return /* @__PURE__ */ jsxs("main", {
		id: "main-content",
		children: [/* @__PURE__ */ jsx("section", {
			className: "border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("nav", {
						"aria-label": "İçerik Haritası",
						className: "mb-4 flex items-center gap-2 text-xs text-[#8CA297]",
						children: [
							/* @__PURE__ */ jsx(Link, {
								href: "/",
								className: "text-[#E5C158] hover:underline",
								children: "Ana Sayfa"
							}),
							/* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
							/* @__PURE__ */ jsx("span", {
								"aria-current": "page",
								children: "Kaza Namazı Hesaplama"
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "text-2xl font-extrabold tracking-tight text-white sm:text-4xl",
						children: "Kaza Namazı Hesaplama Aracı"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base",
						children: "Buluğ çağından sonra kılınamamış namaz borcunuzu yıl, ay ve gün olarak girin; 5 farz ve Vitir vakitlerini toplam rekât ve günlük ödeme planıyla hesaplayın."
					})
				]
			})
		}), /* @__PURE__ */ jsx("section", {
			className: "py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-5xl space-y-6 px-4 sm:space-y-8 sm:px-6",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "rounded-3xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-8",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-4",
							children: [
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "kaza-years",
									className: "mb-1.5 block text-xs font-semibold text-[#B6C7BE]",
									children: "Yıl"
								}), /* @__PURE__ */ jsx("input", {
									id: "kaza-years",
									type: "number",
									min: 0,
									max: 90,
									value: years,
									onChange: (e) => setYears(Number(e.target.value) || 0),
									className: "min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] px-4 py-2.5 text-base font-semibold tabular-nums text-white outline-none focus:border-[#E5C158] sm:text-sm"
								})] }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "kaza-months",
									className: "mb-1.5 block text-xs font-semibold text-[#B6C7BE]",
									children: "Ay"
								}), /* @__PURE__ */ jsx("input", {
									id: "kaza-months",
									type: "number",
									min: 0,
									max: 11,
									value: months,
									onChange: (e) => setMonths(Number(e.target.value) || 0),
									className: "min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] px-4 py-2.5 text-base font-semibold tabular-nums text-white outline-none focus:border-[#E5C158] sm:text-sm"
								})] }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "kaza-days",
									className: "mb-1.5 block text-xs font-semibold text-[#B6C7BE]",
									children: "Gün"
								}), /* @__PURE__ */ jsx("input", {
									id: "kaza-days",
									type: "number",
									min: 0,
									max: 364,
									value: days,
									onChange: (e) => setDays(Number(e.target.value) || 0),
									className: "min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] px-4 py-2.5 text-base font-semibold tabular-nums text-white outline-none focus:border-[#E5C158] sm:text-sm"
								})] }),
								/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("label", {
									htmlFor: "kaza-daily-pace",
									className: "mb-1.5 block text-xs font-semibold text-[#B6C7BE]",
									children: "Günlük Kaza Hedefi"
								}), /* @__PURE__ */ jsxs("select", {
									id: "kaza-daily-pace",
									value: pace,
									onChange: (e) => setPace(Number(e.target.value)),
									className: "min-h-[44px] w-full rounded-xl border border-white/10 bg-[#070E0B] px-3.5 py-2.5 text-base font-semibold text-white outline-none focus:border-[#E5C158] sm:text-sm",
									children: [
										/* @__PURE__ */ jsx("option", {
											value: 1,
											children: "Günde 1 günlük kaza"
										}),
										/* @__PURE__ */ jsx("option", {
											value: 2,
											children: "Günde 2 günlük kaza"
										}),
										/* @__PURE__ */ jsx("option", {
											value: 3,
											children: "Günde 3 günlük kaza"
										}),
										/* @__PURE__ */ jsx("option", {
											value: 5,
											children: "Günde 5 günlük kaza"
										})
									]
								})] })
							]
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-6 rounded-2xl border border-[#E5C158]/35 bg-[#12241C] p-5 sm:p-6",
							children: /* @__PURE__ */ jsxs("div", {
								className: "grid gap-4 sm:grid-cols-3",
								children: [
									/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
										className: "text-xs text-[#9AB0A6]",
										children: "Toplam Süre"
									}), /* @__PURE__ */ jsxs("div", {
										className: "mt-1 text-2xl font-extrabold tabular-nums text-white",
										children: [fmt(result.totalDays), " gün"]
									})] }),
									/* @__PURE__ */ jsxs("div", { children: [
										/* @__PURE__ */ jsx("div", {
											className: "text-xs text-[#9AB0A6]",
											children: "Toplam Kaza Namazı"
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "mt-1 text-2xl font-extrabold tabular-nums text-[#E5C158]",
											children: [fmt(result.totalVakit), " vakit"]
										}),
										/* @__PURE__ */ jsxs("div", {
											className: "text-xs text-[#8CA297]",
											children: [
												"(",
												fmt(result.totalRekat),
												" rekât)"
											]
										})
									] }),
									/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("div", {
										className: "text-xs text-[#9AB0A6]",
										children: "Tahmini Bitiş Süresi"
									}), /* @__PURE__ */ jsxs("div", {
										className: "mt-1 text-2xl font-extrabold tabular-nums text-emerald-400",
										children: [fmt(result.estDaysToFinish), " gün"]
									})] })
								]
							})
						}),
						/* @__PURE__ */ jsx("div", {
							className: "mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6",
							children: PRAYER_UNITS.map((u) => /* @__PURE__ */ jsxs("div", {
								className: "rounded-2xl border border-white/[0.07] bg-[#070E0B] p-4 text-center",
								children: [
									/* @__PURE__ */ jsx("div", {
										className: "text-xs font-medium text-[#8CA297]",
										children: u.label
									}),
									/* @__PURE__ */ jsx("div", {
										className: "mt-1.5 text-xl font-extrabold tabular-nums text-[#E5C158]",
										children: fmt(result.totalDays)
									}),
									/* @__PURE__ */ jsxs("div", {
										className: "mt-0.5 text-[11px] text-[#6E8278]",
										children: [fmt(result.totalDays * u.rekat), " rekât"]
									})
								]
							}, u.key))
						})
					]
				}), /* @__PURE__ */ jsxs("div", {
					className: "rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 text-sm leading-relaxed text-[#A5B8AE] sm:p-6",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "mb-2 text-lg font-bold text-white",
						children: "Fıkhî Not ve Günlük Uygulama"
					}), /* @__PURE__ */ jsxs("p", { children: [
						"Hanefî mezhebine göre kaza yalnızca farz namazlar (Sabah 2, Öğle 4, İkindi 4, Akşam 3, Yatsı 4) ile Vitir vacip namazı (3 rekât) için kılınır; sünnetlerin kazası yoktur. Mümin Pusulası uygulamasındaki ",
						/* @__PURE__ */ jsx("strong", {
							className: "text-white",
							children: "Kaza Takibi"
						}),
						" ve ",
						/* @__PURE__ */ jsx("strong", {
							className: "text-white",
							children: "Ana Ekran Kartı"
						}),
						" ile kıldığınız her vakti tek dokunuşla düşebilirsiniz."
					] })]
				})]
			})
		})]
	});
}
//#endregion
//#region web-src/pages/DozeModePage.tsx
var BRAND_GUIDES = [
	{
		brand: "Samsung Telefonlar",
		steps: [
			"Ayarlar → Uygulamalar → Mümin Pusulası → Pil bölümüne girin ve “Kısıtlanmamış” seçeneğini işaretleyin.",
			"Ayarlar → Pil → Arka plan kullanım sınırları → “Asla uyutulmayan uygulamalar” listesine Mümin Pusulası’nı ekleyin.",
			"Uyarlamalı pil veya uyutulan uygulamalar altında uygulamanın devre dışı bırakılmadığından emin olun."
		]
	},
	{
		brand: "Xiaomi / Redmi / POCO",
		steps: [
			"Ayarlar → Uygulamalar → Mümin Pusulası → “Otomatik başlatma” anahtarını açın.",
			"Aynı ekranda Pil tasarrufu bölümünü “Kısıtlama yok” olarak seçin.",
			"Son kullanılan uygulamalar ekranında Mümin Pusulası’nın üzerine basılı tutup kilit simgesine dokunun."
		]
	},
	{
		brand: "Huawei / Honor",
		steps: ["Ayarlar → Pil → Uygulama başlatma → Mümin Pusulası için “Otomatik yönet” anahtarını kapatın.", "Açılan pencerede “Otomatik başlat”, “İkincil başlat” ve “Arka planda çalıştır” seçeneklerinin üçünü de açık bırakın."]
	},
	{
		brand: "Oppo / Realme / OnePlus",
		steps: ["Uygulama bilgileri → Pil kullanımı → “Arka plan etkinliğine izin ver” ve “Otomatik başlatmaya izin ver” ayarlarını açın.", "Bildirimler bölümünden Ezan Alarmı bildirimlerinin sesli ve açık olduğunu kontrol edin."]
	}
];
function DozeModePage() {
	return /* @__PURE__ */ jsxs("main", {
		id: "main-content",
		children: [/* @__PURE__ */ jsx("section", {
			className: "border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("nav", {
						"aria-label": "İçerik Haritası",
						className: "mb-4 flex items-center gap-2 text-xs text-[#8CA297]",
						children: [
							/* @__PURE__ */ jsx(Link, {
								href: "/",
								className: "text-[#E5C158] hover:underline",
								children: "Ana Sayfa"
							}),
							/* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
							/* @__PURE__ */ jsx("span", {
								"aria-current": "page",
								children: "Sabah Ezanı Alarm Ayarları"
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "text-2xl font-extrabold tracking-tight text-white sm:text-4xl",
						children: "Sabah Ezanı Alarmı Çalmıyor mu? Telefon Pil Ayarı Rehberi"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 max-w-3xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base",
						children: "Akıllı telefonlar gece boyunca ekran kapalı kaldığında pil tasarrufu için bazı uygulamaları uyku moduna alabilir. Sabah ezanının tam dakikasında çalması için telefon markanıza uygun adımları uygulayın."
					})
				]
			})
		}), /* @__PURE__ */ jsx("section", {
			className: "py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-4xl space-y-6 px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-[#E5C158]/35 bg-[#12241C] p-5 sm:p-6",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C158]",
							children: [/* @__PURE__ */ jsx(BellRing, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", { children: "Önemli İlk Kontrol" })]
						}), /* @__PURE__ */ jsxs("p", {
							className: "text-sm leading-relaxed text-[#D8E3DD]",
							children: [
								"Uygulamayı ilk kez kurduğunuzda ekranda beliren ",
								/* @__PURE__ */ jsx("strong", {
									className: "text-white",
									children: "Alarm ve Hatırlatıcı İzni"
								}),
								" ile ",
								/* @__PURE__ */ jsx("strong", {
									className: "text-white",
									children: "Bildirim İzni"
								}),
								" seçeneklerine onay verdiğinizden emin olun. Pil tasarrufu açık telefonlarda aşağıdaki marka adımlarını eklemek sorunu tamamen çözer."
							]
						})]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "space-y-4",
						children: BRAND_GUIDES.map((g) => /* @__PURE__ */ jsxs("section", {
							className: "rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "mb-3 flex items-center gap-2.5",
								children: [/* @__PURE__ */ jsx(BatteryCharging, { className: "h-5 w-5 text-[#E5C158]" }), /* @__PURE__ */ jsx("h2", {
									className: "text-lg font-bold text-white",
									children: g.brand
								})]
							}), /* @__PURE__ */ jsx("ol", {
								className: "list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#A5B8AE]",
								children: g.steps.map((s) => /* @__PURE__ */ jsx("li", { children: s }, s))
							})]
						}, g.brand))
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col items-start justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:flex-row sm:items-center sm:p-6",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
							className: "text-base font-bold text-white",
							children: "En Güncel Sürümü Kullanın"
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 text-xs text-[#8CA297]",
							children: "Uygulamanın son sürümü pil tasarrufu iyileştirmelerini ve güncellenen alarm hatırlatıcılarını içerir."
						})] }), /* @__PURE__ */ jsxs("a", {
							href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
							target: "_blank",
							rel: "noopener noreferrer",
							className: "inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#158058] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#199969] sm:w-auto sm:py-2.5",
							children: [/* @__PURE__ */ jsx(Smartphone, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", { children: "Google Play’den Güncelle" })]
						})]
					})
				]
			})
		})]
	});
}
//#endregion
//#region web-src/pages/WidgetsPage.tsx
function WidgetsPage() {
	return /* @__PURE__ */ jsxs("main", {
		id: "main-content",
		children: [/* @__PURE__ */ jsx("section", {
			className: "border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("nav", {
						"aria-label": "İçerik Haritası",
						className: "mb-4 flex items-center gap-2 text-xs text-[#8CA297]",
						children: [
							/* @__PURE__ */ jsx(Link, {
								href: "/",
								className: "text-[#E5C158] hover:underline",
								children: "Ana Sayfa"
							}),
							/* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
							/* @__PURE__ */ jsx("span", {
								"aria-current": "page",
								children: "8 Ana Ekran Kartı (Widget)"
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "text-2xl font-extrabold tracking-tight text-white sm:text-4xl",
						children: "8 Pratik Namaz Vakti ve Zikirmatik Ana Ekran Kartı"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 max-w-2xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base",
						children: "Mümin Pusulası telefon ana ekranınız için hafif ve pil dostu 8 farklı kart (widget) ile gelir. Tüm boyutları ve canlı görünümleri aşağıdan inceleyin."
					})
				]
			})
		}), /* @__PURE__ */ jsx("section", {
			className: "py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl space-y-8 px-4 sm:space-y-10 sm:px-6",
				children: [/* @__PURE__ */ jsx("div", {
					className: "grid gap-5 sm:grid-cols-2",
					children: ANDROID_WIDGETS.map((w) => /* @__PURE__ */ jsxs("article", {
						className: "flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6",
						children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
							className: "mb-4 flex items-center justify-between gap-2",
							children: [/* @__PURE__ */ jsx("h2", {
								className: "text-lg font-bold text-white",
								children: w.name
							}), /* @__PURE__ */ jsx("span", {
								className: "shrink-0 rounded-full border border-[#E5C158]/35 bg-[#12241C] px-3 py-1 text-xs font-bold text-[#E5C158]",
								children: w.size
							})]
						}), /* @__PURE__ */ jsx("div", {
							className: "mb-4 flex min-h-[150px] items-center justify-center rounded-2xl border border-white/[0.06] bg-[#070E0B] p-4",
							children: /* @__PURE__ */ jsx(WidgetVectorPreview, {
								widgetId: w.id,
								interactive: true
							})
						})] }), /* @__PURE__ */ jsx("p", {
							className: "text-sm leading-relaxed text-[#9AB0A6]",
							children: w.detailDesc
						})]
					}, w.id))
				}), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E5C158]/25 bg-[#0D1B15] p-5 sm:flex-row sm:items-center sm:p-6",
					children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
						className: "text-base font-bold text-white",
						children: "Ana Ekrana Nasıl Eklenir?"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-1 text-sm text-[#A5B8AE]",
						children: "Telefon ana ekranında boş bir alana basılı tutun → Widget’lar → Mümin Pusulası başlığını seçip istediğiniz kartı ana ekrana sürükleyin."
					})] }), /* @__PURE__ */ jsxs("a", {
						href: "https://play.google.com/store/apps/details?id=com.muminpusulasi.app",
						target: "_blank",
						rel: "noopener noreferrer",
						className: "inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#158058] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#199969] sm:w-auto",
						children: [/* @__PURE__ */ jsx(Smartphone, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", { children: "Google Play’den İndir" })]
					})]
				})]
			})
		})]
	});
}
//#endregion
//#region web-src/pages/PrivacyPage.tsx
var PRIVACY_EFFECTIVE_DATE = "1 Aralık 2026";
var CONTACT_EMAIL$1 = "destek@muminpusulasi.com";
function Section$1({ id, title, children }) {
	return /* @__PURE__ */ jsxs("section", {
		id,
		className: "scroll-mt-24 space-y-3 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 text-sm leading-relaxed text-[#A5B8AE] sm:p-6",
		children: [/* @__PURE__ */ jsx("h2", {
			className: "text-lg font-bold text-white",
			children: title
		}), children]
	});
}
function Sub({ children }) {
	return /* @__PURE__ */ jsx("h3", {
		className: "pt-1 text-sm font-bold text-[#E5C158]",
		children
	});
}
function Ext$1({ href, children }) {
	return /* @__PURE__ */ jsx("a", {
		href,
		target: "_blank",
		rel: "noopener noreferrer",
		className: "text-[#E5C158] underline-offset-2 hover:underline",
		children
	});
}
var DATA_ROWS = [
	[
		"Google hesap bilgileri",
		"Google ile giriş yaptığınızda e-posta adresiniz, adınız, profil fotoğrafı bağlantınız ve Google hesap kimliğiniz.",
		"Hesabınızı oluşturmak, oturum açmanızı sağlamak ve hoş geldin e-postası göndermek."
	],
	[
		"Teknik hesap bilgileri",
		"Uygulama sürümü, cihaz modeli, uygulama dili, ülke kodu (bağlantınızdan tahmin edilir, IP adresiniz saklanmaz), ilk/son giriş tarihi ve giriş sayısı.",
		"Uyumluluk sorunlarını gidermek, uygulamayı doğru dilde sunmak ve hizmeti iyileştirmek."
	],
	[
		"Anonim kullanım olayları",
		"Rastgele üretilmiş bir kurulum kimliği, açılan ekran/olay adı, uygulama sürümü ve giriş yapılıp yapılmadığı bilgisi. Ad, e-posta veya konum içermez.",
		"Hangi ekranların kullanıldığını ve hataların nerede oluştuğunu anlamak."
	],
	[
		"Yalnızca cihazınızda kalan veriler",
		"Konum, kıble yönü, kaza namazı çetelesi, zikirmatik sayaçları ve uygulama tercihleri.",
		"Namaz vakitlerini, kıbleyi ve ibadet takibini göstermek. Bu veriler sunucularımıza gönderilmez."
	],
	[
		"Reklam verileri",
		"Google AdMob, reklam göstermek için cihazınızın reklam kimliğini ve teknik bilgileri işleyebilir.",
		"Uygulamanın ücretsiz kalmasını sağlayan reklamları göstermek (Google’ın politikalarına tabidir)."
	]
];
function PrivacyPage() {
	return /* @__PURE__ */ jsxs("main", {
		id: "main-content",
		children: [/* @__PURE__ */ jsx("section", {
			className: "border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("nav", {
						"aria-label": "İçerik Haritası",
						className: "mb-4 flex items-center gap-2 text-xs text-[#8CA297]",
						children: [
							/* @__PURE__ */ jsx(Link, {
								href: "/",
								className: "text-[#E5C158] hover:underline",
								children: "Ana Sayfa"
							}),
							/* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
							/* @__PURE__ */ jsx("span", {
								"aria-current": "page",
								children: "Gizlilik Politikası"
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "text-2xl font-extrabold tracking-tight text-white sm:text-4xl",
						children: "Gizlilik Politikası ve Veri Güvenliği"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 max-w-3xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base",
						children: "Mümin Pusulası (keskindev.com) olarak kullanıcılarımızın gizliliğine önem veriyoruz. Bu politika, Uygulamanın hangi bilgileri topladığını, bunları neden ve nasıl kullandığını, nasıl koruduğunu ve haklarınızı açıklar."
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "mt-3 text-xs font-semibold text-[#E5C158]",
						children: ["Yürürlük ve son güncelleme tarihi: ", PRIVACY_EFFECTIVE_DATE]
					})
				]
			})
		}), /* @__PURE__ */ jsx("section", {
			className: "py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("article", {
				className: "mx-auto max-w-4xl space-y-6 px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-[#E5C158]/30 bg-[#12241C] p-5 sm:p-6",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C158]",
							children: [/* @__PURE__ */ jsx(ShieldCheck, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", { children: "Temel İlke" })]
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm leading-relaxed text-white",
							children: "Yalnızca hizmeti sunmak için gereken en az veri toplanır. Konumunuz, kaza çeteleniz ve zikir sayaçlarınız yalnızca kendi cihazınızda saklanır. Verileriniz satılmaz ve reklam profili oluşturmak için kullanılmaz."
						})]
					}),
					/* @__PURE__ */ jsxs(Section$1, {
						title: "1. Kapsam ve Quran Foundation API Kullanımı",
						children: [
							/* @__PURE__ */ jsxs("p", { children: [
								"Mümin Pusulası, Mümin Pusulası Ekibi (keskindev.com) tarafından geliştirilen bağımsız bir uygulamadır (\"biz\"). Uygulama; Kuran-ı Kerim metni, mealler ve tilavet (ses) kayıtları için ",
								/* @__PURE__ */ jsx("strong", {
									className: "text-white",
									children: "Quran Foundation API’lerini"
								}),
								" kullanır. Bu içerikler Quran Foundation’ın",
								" ",
								/* @__PURE__ */ jsx(Ext$1, {
									href: "https://quran.com",
									children: "Quran.com"
								}),
								" ve ",
								/* @__PURE__ */ jsx(Ext$1, {
									href: "https://quranreflect.com",
									children: "QuranReflect"
								}),
								" ",
								"ekosisteminden, Quran Foundation’ın geliştirici şartlarına uygun olarak sağlanır."
							] }),
							/* @__PURE__ */ jsx("p", { children: "Mümin Pusulası, Quran Foundation’ın resmi bir uygulaması değildir. Kuran metni ve ilgili bilgiler, kullanıcılardan hiçbir kişisel veri toplanmadan ve Quran Foundation’a kişisel veri gönderilmeden alınır. Tilavetler dinlenirken ses, doğrudan Quran Foundation ses sunucularından akış olarak oynatılır. Bu bağlantı sırasında, her internet bağlantısında olduğu gibi IP adresiniz ilgili sunucuya teknik olarak iletilir." }),
							/* @__PURE__ */ jsx("p", { children: "Uygulama şu anda Quran ID (Quran Foundation hesabı) ile giriş, yer imi, not veya okuma geçmişi gibi Quran Foundation kullanıcı verilerini kullanmamaktadır. Bu özellikler ileride eklenirse bu politika güncellenecek ve sizden ayrıca izin istenecektir." })
						]
					}),
					/* @__PURE__ */ jsxs(Section$1, {
						title: "2. Toplanan Bilgiler ve Amaçları",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "overflow-x-auto rounded-xl border border-white/[0.08]",
								children: /* @__PURE__ */ jsxs("table", {
									className: "w-full min-w-[560px] text-left text-xs sm:text-sm",
									children: [/* @__PURE__ */ jsx("thead", {
										className: "bg-[#12241C] text-white",
										children: /* @__PURE__ */ jsxs("tr", { children: [
											/* @__PURE__ */ jsx("th", {
												className: "p-3 font-semibold",
												children: "Veri türü"
											}),
											/* @__PURE__ */ jsx("th", {
												className: "p-3 font-semibold",
												children: "Ne toplanır"
											}),
											/* @__PURE__ */ jsx("th", {
												className: "p-3 font-semibold",
												children: "Amaç"
											})
										] })
									}), /* @__PURE__ */ jsx("tbody", { children: DATA_ROWS.map(([type, what, why]) => /* @__PURE__ */ jsxs("tr", {
										className: "border-t border-white/[0.06] align-top",
										children: [
											/* @__PURE__ */ jsx("td", {
												className: "p-3 font-semibold text-white",
												children: type
											}),
											/* @__PURE__ */ jsx("td", {
												className: "p-3",
												children: what
											}),
											/* @__PURE__ */ jsx("td", {
												className: "p-3",
												children: why
											})
										]
									}, type)) })]
								})
							}),
							/* @__PURE__ */ jsx("p", { children: "Hukuki dayanak: Hesap bilgileri sözleşmenin ifası (hizmetin sunulması); teknik ve anonim kullanım verileri hizmetin güvenliği ve iyileştirilmesi kapsamındaki meşru menfaat; reklam verileri ise cihazınızdaki tercihlere ve ilgili mevzuata (KVKK, GDPR) uygun olarak işlenir." }),
							/* @__PURE__ */ jsx(Sub, { children: "Yasak kullanımlar ve taahhütler" }),
							/* @__PURE__ */ jsxs("ul", {
								className: "list-disc space-y-1.5 pl-5",
								children: [
									/* @__PURE__ */ jsx("li", { children: "Hiçbir kullanıcı verisi reklam profili oluşturmak için kullanılmaz." }),
									/* @__PURE__ */ jsx("li", { children: "Kullanıcı verileri ve Quran Foundation’dan gelen veriler satılmaz, veri madenciliğine konu edilmez ve burada belirtilen özellikler dışında bir amaçla kullanılmaz." }),
									/* @__PURE__ */ jsx("li", { children: "Kullanıcıların oluşturduğu içerikler (ör. notlar, düşünceler), kullanıcının önceden verdiği açık ve özel izin olmadan yapay zekâ modellerinin eğitiminde kullanılmaz. Quran Foundation içeriği hiçbir şekilde yapay zekâ modeli eğitimi için kullanılmaz." })
								]
							}),
							/* @__PURE__ */ jsx(Sub, { children: "Hassas veriler (dini inanca ilişkin bilgiler)" }),
							/* @__PURE__ */ jsx("p", { children: "Dini inanca ilişkin veriler KVKK ve GDPR başta olmak üzere birçok mevzuatta \"özel nitelikli / hassas kişisel veri\" sayılır ve daha güçlü korumaya tabidir. Kaza namazı çetelesi, zikir sayaçları gibi ibadetle ilgili kayıtlarınız yalnızca cihazınızda tutulur ve sunucularımıza aktarılmaz. İleride bu tür bir veriyi sunucuda işlememiz gerekirse, kullanım şartlarından ayrı olarak, işaretlenmemiş bir onay kutusu gibi açık ve belirli bir eyleminizle alınan açık rızanız olmadan işlemeyeceğiz." })
						]
					}),
					/* @__PURE__ */ jsxs(Section$1, {
						title: "3. Uygulama İzinlerinin Amacı",
						children: [/* @__PURE__ */ jsxs("ul", {
							className: "list-disc space-y-1.5 pl-5",
							children: [
								/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("strong", {
									className: "text-white",
									children: "Konum İzni:"
								}), " Namaz vakitlerini ve kıble yönünü bulunduğunuz yere göre hesaplamak için cihaz içinde kullanılır, dışarıya aktarılmaz. İzin vermeden şehrinizi elle seçebilirsiniz."] }),
								/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("strong", {
									className: "text-white",
									children: "Bildirim İzni:"
								}), " Ezan vakitlerinde ve vakit öncesi hatırlatmalarda uyarı göstermek için."] }),
								/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("strong", {
									className: "text-white",
									children: "Zamanında Alarm İzni:"
								}), " Telefon kilitliyken dahi ezan alarmlarının tam dakikasında çalması için."] }),
								/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("strong", {
									className: "text-white",
									children: "Titreşim İzni:"
								}), " Ezan uyarısı, kıble hizası ve zikir çekiminde hafif titreşim için."] }),
								/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("strong", {
									className: "text-white",
									children: "Sessiz Mod İzni (Akıllı Cami Modu):"
								}), " Yalnızca siz açtığınızda namaz süresince telefonu sessize alıp sonra eski hâline döndürmek için."] }),
								/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("strong", {
									className: "text-white",
									children: "İnternet:"
								}), " Hesap girişi, içerik güncellemeleri, Kuran metni/meal ve çevrimiçi tilavet dinleme için."] })
							]
						}), /* @__PURE__ */ jsx("p", { children: "Uygulama mikrofon, kamera, rehber, SMS veya fotoğraf galerisi gibi ilgisiz izinleri istemez." })]
					}),
					/* @__PURE__ */ jsxs(Section$1, {
						title: "4. Veri Paylaşımı ve Hizmet Sağlayıcılar",
						children: [
							/* @__PURE__ */ jsx("p", { children: "Verileriniz yalnızca hizmetin sunulması için aşağıdaki hizmet sağlayıcılar (alt işleyenler) tarafından işlenir:" }),
							/* @__PURE__ */ jsxs("ul", {
								className: "list-disc space-y-1.5 pl-5",
								children: [
									/* @__PURE__ */ jsxs("li", { children: [
										/* @__PURE__ */ jsx("strong", {
											className: "text-white",
											children: "Cloudflare, Inc."
										}),
										": Barındırma, sunucu ve veritabanı (hesap bilgileri).",
										" ",
										/* @__PURE__ */ jsx(Ext$1, {
											href: "https://www.cloudflare.com/privacypolicy/",
											children: "Gizlilik politikası"
										})
									] }),
									/* @__PURE__ */ jsxs("li", { children: [
										/* @__PURE__ */ jsx("strong", {
											className: "text-white",
											children: "Google LLC"
										}),
										": Google ile giriş, Google Play ve AdMob reklamları.",
										" ",
										/* @__PURE__ */ jsx(Ext$1, {
											href: "https://policies.google.com/privacy",
											children: "Gizlilik politikası"
										})
									] }),
									/* @__PURE__ */ jsxs("li", { children: [
										/* @__PURE__ */ jsx("strong", {
											className: "text-white",
											children: "Resend"
										}),
										": Hoş geldin e-postalarının gönderimi (e-posta adresi ve ad).",
										" ",
										/* @__PURE__ */ jsx(Ext$1, {
											href: "https://resend.com/legal/privacy-policy",
											children: "Gizlilik politikası"
										})
									] }),
									/* @__PURE__ */ jsxs("li", { children: [
										/* @__PURE__ */ jsx("strong", {
											className: "text-white",
											children: "Quran Foundation"
										}),
										": Kuran metni, meal ve tilavet içeriklerinin sağlanması (kişisel veri gönderilmez).",
										" ",
										/* @__PURE__ */ jsx(Ext$1, {
											href: "https://quran.foundation/privacy",
											children: "Gizlilik politikası"
										})
									] })
								]
							}),
							/* @__PURE__ */ jsx("p", { children: "Bu hizmet sağlayıcıların her biriyle, verilerinizi korumalarını zorunlu kılan veri işleme şartları (DPA) kapsamında çalışılmaktadır. Üçüncü tarafların İslami içerik ilkelerine saygı göstermesi gerekir; Kuran ve Kuran metninin kötüye kullanılması, değiştirilmesi veya yanlış temsil edilmesi yasaktır. Verileriniz yasal zorunluluk olmadıkça başka hiçbir üçüncü kişiyle paylaşılmaz." })
						]
					}),
					/* @__PURE__ */ jsxs(Section$1, {
						title: "5. Veri Güvenliği",
						children: [/* @__PURE__ */ jsxs("ul", {
							className: "list-disc space-y-1.5 pl-5",
							children: [
								/* @__PURE__ */ jsx("li", { children: "Uygulama ile sunucularımız arasındaki tüm iletişim TLS 1.2+ ile şifrelenir." }),
								/* @__PURE__ */ jsx("li", { children: "Sunucudaki veriler, barındırma sağlayıcımızın altyapısında bekleme hâlinde şifrelenmiş olarak saklanır (encryption-at-rest)." }),
								/* @__PURE__ */ jsx("li", { children: "Verilere erişim, en az yetki ilkesine göre yalnızca yetkili ekibimizle sınırlıdır." }),
								/* @__PURE__ */ jsx("li", { children: "API anahtarları ve gizli anahtarlar uygulamanın içine gömülmez, yalnızca sunucuda saklanır; yılda en az bir kez ve herhangi bir sızıntı şüphesinde yenilenir." }),
								/* @__PURE__ */ jsx("li", { children: "Bir güvenlik ihlali veya yetkisiz erişim öğrenildiği andan itibaren 24 saat içinde müdahale ve bildirim süreci başlatılır; durum Quran Foundation verileriyle ilgiliyse Quran Foundation’a 24 saat içinde bildirilir." })
							]
						}), /* @__PURE__ */ jsx("p", { children: "Bu uygulama, Quran Foundation geliştirici politikalarındaki Güvenlik Kuralı 6.9 (Security Rule 6.9) gerekliliklerine uyar." })]
					}),
					/* @__PURE__ */ jsxs(Section$1, {
						id: "veri-silme",
						title: "6. Haklarınız ve Verilerinizin Silinmesi",
						children: [
							/* @__PURE__ */ jsx("p", { children: "KVKK’nın 11. maddesi ve GDPR kapsamında şu haklara sahipsiniz:" }),
							/* @__PURE__ */ jsxs("ul", {
								className: "list-disc space-y-1.5 pl-5",
								children: [
									/* @__PURE__ */ jsx("li", { children: "Hakkınızda veri işlenip işlenmediğini öğrenme ve verilerinizin bir kopyasını isteme," }),
									/* @__PURE__ */ jsx("li", { children: "Yanlış veya eksik verilerin düzeltilmesini isteme," }),
									/* @__PURE__ */ jsx("li", { children: "Verilerinizin ve hesabınızın silinmesini isteme," }),
									/* @__PURE__ */ jsx("li", { children: "İşlemeye itiraz etme ve verdiğiniz izinleri geri alma." })
								]
							}),
							/* @__PURE__ */ jsx(Sub, { children: "Hesabımı ve verilerimi sil" }),
							/* @__PURE__ */ jsxs("p", { children: [
								"Hesabınızın ve sunucumuzdaki tüm verilerinizin silinmesi için, giriş yaptığınız Google e-posta adresinden",
								" ",
								/* @__PURE__ */ jsx("a", {
									href: `mailto:${CONTACT_EMAIL$1}?subject=Hesap%20ve%20Veri%20Silme%20Talebi`,
									className: "text-[#E5C158] hover:underline",
									children: CONTACT_EMAIL$1
								}),
								" ",
								"adresine \"Hesap ve Veri Silme Talebi\" konulu bir e-posta göndermeniz yeterlidir. Cihazınızdaki veriler uygulamayı kaldırdığınızda veya uygulama verilerini temizlediğinizde silinir."
							] }),
							/* @__PURE__ */ jsx(Sub, { children: "Erişim izinlerini geri alma" }),
							/* @__PURE__ */ jsxs("p", { children: [
								"Google hesabınızın Uygulamaya verdiği erişimi",
								" ",
								/* @__PURE__ */ jsx(Ext$1, {
									href: "https://myaccount.google.com/connections",
									children: "Google hesap bağlantıları"
								}),
								" sayfasından kaldırabilirsiniz. Uygulamaya ileride Quran ID ile giriş eklenirse, verdiğiniz yetkiyi uygulama içinden çıkış yaparak veya Quran Foundation OAuth iptal uç noktası (",
								/* @__PURE__ */ jsx(Ext$1, {
									href: "https://oauth2.quran.foundation/oauth2/revoke",
									children: "https://oauth2.quran.foundation/oauth2/revoke"
								}),
								") üzerinden iptal edebilirsiniz."
							] })
						]
					}),
					/* @__PURE__ */ jsx(Section$1, {
						title: "7. Saklama Süresi",
						children: /* @__PURE__ */ jsxs("ul", {
							className: "list-disc space-y-1.5 pl-5",
							children: [
								/* @__PURE__ */ jsx("li", { children: "Hesap bilgileriniz yalnızca hesabınız aktif olduğu sürece saklanır." }),
								/* @__PURE__ */ jsx("li", { children: "Silme talebinizden itibaren en geç 30 gün içinde verileriniz kalıcı olarak silinir." }),
								/* @__PURE__ */ jsx("li", { children: "Yedeklerde bulunan kopyalar en geç 90 gün içinde temizlenir." }),
								/* @__PURE__ */ jsx("li", { children: "Quran Foundation hesabınızı silerseniz, Uygulamada o hesaba bağlı tüm veriler (ör. notlar, yer imleri) de silinir." }),
								/* @__PURE__ */ jsx("li", { children: "Anonim kullanım olayları kişiyle ilişkilendirilemez ve istatistik amacıyla saklanır." })
							]
						})
					}),
					/* @__PURE__ */ jsx(Section$1, {
						title: "8. Çocukların Gizliliği",
						children: /* @__PURE__ */ jsx("p", { children: "Uygulamanın hesap özellikleri 13 yaşın altındaki çocuklara yönelik değildir. 13 yaşından küçük olduğu tespit edilen kullanıcıların kaydı engellenir ve bu kullanıcılara ait veriler silinir. Ebeveynlerin, çocuklarının uygulamayı kullanımını gözetmeleri önerilir; çocuğunuzun veri paylaştığını düşünüyorsanız aşağıdaki e-posta adresinden iletişime geçebilirsiniz." })
					}),
					/* @__PURE__ */ jsx(Section$1, {
						title: "9. Yurt Dışına Veri Aktarımı",
						children: /* @__PURE__ */ jsx("p", { children: "Hizmet sağlayıcılarımız (Cloudflare, Google, Resend) verileri bulunduğunuz ülke dışındaki sunucularda işleyebilir. Bu aktarımlar için AB Standart Sözleşme Maddeleri (SCC) veya eşdeğer yasal güvenceler kullanılır ve veriler GDPR standartlarında korunur. Kullanıcılarımızın bulunduğu ülkelerdeki veri koruma ve aktarım mevzuatına (Türkiye’de KVKK m. 9 dahil) uymak bizim sorumluluğumuzdadır." })
					}),
					/* @__PURE__ */ jsxs(Section$1, {
						title: "10. Reklam Şeffaflığı ve Bağımsızlık Bildirimi",
						children: [/* @__PURE__ */ jsx("p", { children: "Mümin Pusulası ücretsiz bir uygulamadır; geliştirme giderlerini karşılamak için Google Play standartlarına uygun reklamlar gösterebilir." }), /* @__PURE__ */ jsx("p", { children: "Mümin Pusulası bağımsız bir çalışmadır; T.C. Diyanet İşleri Başkanlığı, Quran Foundation veya herhangi bir resmi kurumla kurumsal bağı bulunmaz." })]
					}),
					/* @__PURE__ */ jsx(Section$1, {
						title: "11. Politika Değişiklikleri",
						children: /* @__PURE__ */ jsx("p", { children: "Bu politika zaman zaman güncellenebilir. Önemli değişiklikler uygulama içi bildirim veya banner ile ve gerektiğinde e-posta ile duyurulur. Her güncellemede sayfanın üstündeki yürürlük tarihi yenilenir." })
					}),
					/* @__PURE__ */ jsxs("section", {
						className: "rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6",
						children: [
							/* @__PURE__ */ jsx("h2", {
								className: "text-lg font-bold text-white",
								children: "12. İletişim"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 text-sm text-[#A5B8AE]",
								children: "Gizlilikle ilgili soru ve talepleriniz için ekibimize e-posta gönderebilirsiniz. Tüm başvurulara en geç 30 gün içinde yanıt veririz. Veri sorumlusu: Mümin Pusulası Ekibi (keskindev.com)."
							}),
							/* @__PURE__ */ jsxs("a", {
								href: `mailto:${CONTACT_EMAIL$1}`,
								className: "mt-4 inline-flex items-center gap-2 rounded-xl border border-[#E5C158]/40 bg-[#12241C] px-4 py-2.5 text-sm font-semibold text-[#E5C158] transition hover:border-[#E5C158]",
								children: [/* @__PURE__ */ jsx(Mail, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", { children: CONTACT_EMAIL$1 })]
							}),
							/* @__PURE__ */ jsxs("p", {
								className: "mt-4 text-xs text-[#8CA297]",
								children: ["Ayrıca bkz. ", /* @__PURE__ */ jsx(Link, {
									href: "/kullanim-sartlari",
									className: "text-[#E5C158] hover:underline",
									children: "Kullanım Şartları"
								})]
							})
						]
					})
				]
			})
		})]
	});
}
//#endregion
//#region web-src/pages/TermsPage.tsx
var TERMS_EFFECTIVE_DATE = "1 Aralık 2026";
var CONTACT_EMAIL = "destek@muminpusulasi.com";
function Section({ title, children }) {
	return /* @__PURE__ */ jsxs("section", {
		className: "space-y-3 rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 text-sm leading-relaxed text-[#A5B8AE] sm:p-6",
		children: [/* @__PURE__ */ jsx("h2", {
			className: "text-lg font-bold text-white",
			children: title
		}), children]
	});
}
function Ext({ href, children }) {
	return /* @__PURE__ */ jsx("a", {
		href,
		target: "_blank",
		rel: "noopener noreferrer",
		className: "text-[#E5C158] underline-offset-2 hover:underline",
		children
	});
}
function TermsPage() {
	return /* @__PURE__ */ jsxs("main", {
		id: "main-content",
		children: [/* @__PURE__ */ jsx("section", {
			className: "border-b border-white/[0.08] bg-[#09140F] py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("div", {
				className: "mx-auto max-w-6xl px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("nav", {
						"aria-label": "İçerik Haritası",
						className: "mb-4 flex items-center gap-2 text-xs text-[#8CA297]",
						children: [
							/* @__PURE__ */ jsx(Link, {
								href: "/",
								className: "text-[#E5C158] hover:underline",
								children: "Ana Sayfa"
							}),
							/* @__PURE__ */ jsx(ChevronRight, { className: "h-3.5 w-3.5" }),
							/* @__PURE__ */ jsx("span", {
								"aria-current": "page",
								children: "Kullanım Şartları"
							})
						]
					}),
					/* @__PURE__ */ jsx("h1", {
						className: "text-2xl font-extrabold tracking-tight text-white sm:text-4xl",
						children: "Kullanım Şartları"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-3 max-w-3xl text-sm leading-relaxed text-[#A5B8AE] sm:text-base",
						children: "Bu şartlar, Mümin Pusulası mobil uygulamasını (\"Uygulama\") ve muminpusulasi.keskindev.com web sitesini kullanımınızı düzenler. Uygulamayı kullanarak bu şartları kabul etmiş olursunuz."
					}),
					/* @__PURE__ */ jsxs("p", {
						className: "mt-3 text-xs font-semibold text-[#E5C158]",
						children: ["Yürürlük ve son güncelleme tarihi: ", TERMS_EFFECTIVE_DATE]
					})
				]
			})
		}), /* @__PURE__ */ jsx("section", {
			className: "py-10 sm:py-16",
			children: /* @__PURE__ */ jsxs("article", {
				className: "mx-auto max-w-4xl space-y-6 px-4 sm:px-6",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "rounded-2xl border border-[#E5C158]/30 bg-[#12241C] p-5 sm:p-6",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "mb-1.5 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E5C158]",
							children: [/* @__PURE__ */ jsx(FileText, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", { children: "Özet" })]
						}), /* @__PURE__ */ jsx("p", {
							className: "text-sm leading-relaxed text-white",
							children: "Mümin Pusulası ücretsiz bir ibadet yardımcısıdır. Kuran içerikleri Quran Foundation’dan sağlanır ve değiştirilmeden sunulur. Uygulamayı kişisel ve hukuka uygun amaçlarla kullanabilirsiniz."
						})]
					}),
					/* @__PURE__ */ jsx(Section, {
						title: "1. Hizmetin Tanımı",
						children: /* @__PURE__ */ jsx("p", { children: "Mümin Pusulası; namaz vakitleri, ezan hatırlatmaları, kıble pusulası, zikirmatik, kaza namazı takibi, dini günler, Kuran-ı Kerim okuma ve çevrimiçi tilavet dinleme gibi özellikler sunan, Mümin Pusulası Ekibi (keskindev.com) tarafından geliştirilen bağımsız bir uygulamadır. Uygulama T.C. Diyanet İşleri Başkanlığı, Quran Foundation veya herhangi bir resmi kurumla kurumsal bağı olmayan, bağımsız bir çalışmadır." })
					}),
					/* @__PURE__ */ jsx(Section, {
						title: "2. Hesap",
						children: /* @__PURE__ */ jsxs("ul", {
							className: "list-disc space-y-1.5 pl-5",
							children: [
								/* @__PURE__ */ jsx("li", { children: "Bazı özellikler için Google hesabınızla giriş yapmanız gerekebilir. Hesabınızın güvenliğinden siz sorumlusunuz." }),
								/* @__PURE__ */ jsx("li", { children: "Hesap özellikleri 13 yaşın altındaki çocuklara yönelik değildir." }),
								/* @__PURE__ */ jsxs("li", { children: [
									"Hesabınızı ve verilerinizi dilediğiniz zaman silebilirsiniz; ayrıntılar için",
									" ",
									/* @__PURE__ */ jsx(Link, {
										href: "/privacy",
										className: "text-[#E5C158] hover:underline",
										children: "Gizlilik Politikası"
									}),
									"’na bakın."
								] })
							]
						})
					}),
					/* @__PURE__ */ jsxs(Section, {
						title: "3. Kuran İçeriği ve Kaynak Bilgisi",
						children: [/* @__PURE__ */ jsxs("p", { children: [
							"Kuran-ı Kerim metni, mealler ve tilavet kayıtları ",
							/* @__PURE__ */ jsx("strong", {
								className: "text-white",
								children: "Quran Foundation"
							}),
							" ",
							"(",
							/* @__PURE__ */ jsx(Ext, {
								href: "https://quran.com",
								children: "Quran.com"
							}),
							") API’leri aracılığıyla, Quran Foundation’ın",
							" ",
							/* @__PURE__ */ jsx(Ext, {
								href: "https://api-docs.quran.foundation/legal/developer-terms/",
								children: "geliştirici şartlarına"
							}),
							" uygun olarak sağlanır. Tilavetlerde kârilerin adları uygulama içinde belirtilir."
						] }), /* @__PURE__ */ jsxs("ul", {
							className: "list-disc space-y-1.5 pl-5",
							children: [
								/* @__PURE__ */ jsx("li", { children: "Kuran metni hiçbir şekilde değiştirilmeden, aslına uygun olarak sunulur." }),
								/* @__PURE__ */ jsx("li", { children: "Bu içerikler yalnızca Uygulama içinde kişisel kullanımınız içindir. İçeriklerin toplu olarak kopyalanması, veri seti hâline getirilmesi, satılması, yeniden dağıtılması veya yapay zekâ modeli eğitiminde kullanılması yasaktır." }),
								/* @__PURE__ */ jsx("li", { children: "Ayet görsellerini veya kısa bölümleri kendi sosyal medya hesaplarınızda, bağlamını ve anlamını koruyarak paylaşabilirsiniz." }),
								/* @__PURE__ */ jsx("li", { children: "Kuran içeriği nefret, aşırılık, yanlış bilgi veya uygunsuz içerikle birlikte ya da İslam’ı aşağılayan bir bağlamda kullanılamaz." })
							]
						})]
					}),
					/* @__PURE__ */ jsxs(Section, {
						title: "4. Kabul Edilebilir Kullanım",
						children: [/* @__PURE__ */ jsx("p", { children: "Uygulamayı kullanırken şunları yapmamayı kabul edersiniz:" }), /* @__PURE__ */ jsxs("ul", {
							className: "list-disc space-y-1.5 pl-5",
							children: [
								/* @__PURE__ */ jsx("li", { children: "Uygulamanın veya sunucularının güvenlik önlemlerini aşmaya, tersine mühendislik yapmaya veya içerik kazımaya çalışmak," }),
								/* @__PURE__ */ jsx("li", { children: "Hizmeti aşırı yükleyecek otomatik istekler göndermek," }),
								/* @__PURE__ */ jsx("li", { children: "Uygulamayı hukuka aykırı amaçlarla veya başkalarının haklarını ihlal edecek şekilde kullanmak." })
							]
						})]
					}),
					/* @__PURE__ */ jsxs(Section, {
						title: "5. Bilgilerin Doğruluğu ve Sorumluluk Reddi",
						children: [/* @__PURE__ */ jsx("p", { children: "Namaz vakitleri ve kıble yönü astronomik hesaplamalara ve cihazınızın sensörlerine dayanır; konum, cihaz ayarları ve hesaplama yöntemine göre küçük farklılıklar gösterebilir. Önemli durumlarda resmi kaynaklarla teyit edilmesi önerilir." }), /* @__PURE__ */ jsx("p", { children: "Uygulama ve içerikleri \"olduğu gibi\" sunulur. Hizmetin kesintisiz veya hatasız olacağı garanti edilmez. Yürürlükteki mevzuatın izin verdiği ölçüde, Uygulamanın kullanımından doğabilecek dolaylı zararlardan sorumlu değiliz. Quran Foundation, Uygulamadan ve içeriklerin son kullanıcılar tarafından yorumlanmasından sorumlu değildir." })]
					}),
					/* @__PURE__ */ jsx(Section, {
						title: "6. Reklamlar ve Üçüncü Taraf Hizmetleri",
						children: /* @__PURE__ */ jsx("p", { children: "Uygulama ücretsizdir ve Google AdMob üzerinden reklam gösterebilir. Uygulama; Google, Cloudflare ve Quran Foundation gibi üçüncü taraf hizmetleri kullanır. Bu hizmetlerin kullanımı ilgili tarafların kendi şartlarına da tabidir." })
					}),
					/* @__PURE__ */ jsx(Section, {
						title: "7. Fikri Mülkiyet",
						children: /* @__PURE__ */ jsx("p", { children: "Uygulamanın tasarımı, yazılımı, logosu ve özgün içerikleri Mümin Pusulası’na aittir. Kuran içerikleri üzerindeki haklar Quran Foundation’a ve ilgili hak sahiplerine (mütercimler, kâriler, kayıt sahipleri) aittir." })
					}),
					/* @__PURE__ */ jsx(Section, {
						title: "8. Değişiklikler ve Sona Erme",
						children: /* @__PURE__ */ jsx("p", { children: "Bu şartlar ve Uygulamanın özellikleri zaman zaman güncellenebilir. Önemli değişiklikler uygulama içinde veya bu sayfada duyurulur ve yürürlük tarihi güncellenir. Şartları ihlal eden kullanıcıların erişimi kısıtlanabilir. Uygulamayı kaldırarak ve hesabınızın silinmesini talep ederek kullanımı istediğiniz zaman sonlandırabilirsiniz." })
					}),
					/* @__PURE__ */ jsx(Section, {
						title: "9. Uygulanacak Hukuk",
						children: /* @__PURE__ */ jsx("p", { children: "Bu şartlar Türkiye Cumhuriyeti kanunlarına tabidir." })
					}),
					/* @__PURE__ */ jsxs("section", {
						className: "rounded-2xl border border-white/[0.08] bg-[#0D1B15] p-5 sm:p-6",
						children: [
							/* @__PURE__ */ jsx("h2", {
								className: "text-lg font-bold text-white",
								children: "10. İletişim"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2 text-sm text-[#A5B8AE]",
								children: "Kullanım şartlarıyla ilgili sorularınız için:"
							}),
							/* @__PURE__ */ jsxs("a", {
								href: `mailto:${CONTACT_EMAIL}`,
								className: "mt-4 inline-flex items-center gap-2 rounded-xl border border-[#E5C158]/40 bg-[#12241C] px-4 py-2.5 text-sm font-semibold text-[#E5C158] transition hover:border-[#E5C158]",
								children: [/* @__PURE__ */ jsx(Mail, { className: "h-4 w-4" }), /* @__PURE__ */ jsx("span", { children: CONTACT_EMAIL })]
							})
						]
					})
				]
			})
		})]
	});
}
//#endregion
//#region web-src/App.tsx
function RouteSwitch() {
	const { path } = useRoute();
	if (path === "/namaz-vakitleri") return /* @__PURE__ */ jsx(NamazVakitleriHubPage, {});
	if (path.startsWith("/namaz-vakitleri/")) {
		const slug = path.slice(17).replace(/\/+$/, "");
		return /* @__PURE__ */ jsx(CityPrayerPage, { slug });
	}
	if (path === "/zikirmatik") return /* @__PURE__ */ jsx(ZikirmatikPage, {});
	if (path === "/dini-gunler") return /* @__PURE__ */ jsx(DiniGunlerPage, {});
	if (path === "/esmaul-husna") return /* @__PURE__ */ jsx(EsmaulHusnaPage, {});
	if (path === "/kible-acilari") return /* @__PURE__ */ jsx(KibleAcilariPage, {});
	if (path === "/kaza-namazi-hesaplama") return /* @__PURE__ */ jsx(KazaHesaplamaPage, {});
	if (path === "/ezan-alarmi-doze-mode") return /* @__PURE__ */ jsx(DozeModePage, {});
	if (path === "/android-namaz-widgetlari") return /* @__PURE__ */ jsx(WidgetsPage, {});
	if (path === "/privacy") return /* @__PURE__ */ jsx(PrivacyPage, {});
	if (path === "/kullanim-sartlari") return /* @__PURE__ */ jsx(TermsPage, {});
	return /* @__PURE__ */ jsx(HomePage, {});
}
function App({ initialPath = "/" }) {
	return /* @__PURE__ */ jsx(RouterProvider, {
		initialPath,
		children: /* @__PURE__ */ jsx(Layout, { children: /* @__PURE__ */ jsx(RouteSwitch, {}) })
	});
}
//#endregion
//#region web-src/entry-server.tsx
function render(url) {
	return {
		html: renderToString(/* @__PURE__ */ jsx(StrictMode, { children: /* @__PURE__ */ jsx(App, { initialPath: url }) })),
		seo: getRouteSeo(url)
	};
}
//#endregion
export { render };
