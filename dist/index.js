"use client";
import e, { createElement as t, forwardRef as n, useEffect as r, useId as i, useImperativeHandle as a, useLayoutEffect as o, useMemo as s, useRef as c, useState as l } from "react";
import { Alert as u, AlertTitle as d, Box as f, Button as p, Card as m, Checkbox as h, Chip as g, CircularProgress as _, CssBaseline as v, Dialog as y, DialogActions as b, DialogContent as x, DialogContentText as S, DialogTitle as C, Divider as w, Drawer as T, FormControl as E, FormControlLabel as D, FormHelperText as ee, IconButton as O, InputAdornment as te, InputLabel as k, Link as ne, Menu as re, MenuItem as ie, Paper as ae, Radio as oe, RadioGroup as se, Select as ce, Snackbar as le, Stack as A, Table as ue, TableBody as de, TableCell as fe, TableContainer as pe, TableHead as me, TableRow as he, TableSortLabel as ge, TextField as _e, ThemeProvider as ve, Tooltip as ye, Typography as j, createTheme as be } from "@mui/material";
import { decomposeColor as M, getContrastRatio as xe } from "@mui/material/styles";
import { Fragment as N, jsx as P, jsxs as F } from "react/jsx-runtime";
import Se from "@mui/icons-material/ExpandMore";
import { Combobox as Ce, ComboboxItem as we, ComboboxList as Te, ComboboxProvider as Ee } from "@ariakit/react";
import De from "@mui/material/FormHelperText";
import I from "classnames";
import { matchSorter as Oe } from "match-sorter";
import { visuallyHidden as L } from "@mui/utils";
import ke from "@mui/material/usePagination";
import Ae, { default as je } from "@mui/icons-material/Close";
import Me from "@mui/icons-material/Add";
import Ne from "@mui/icons-material/Clear";
import Pe from "@mui/icons-material/Delete";
import Fe from "@mui/icons-material/DeleteOutlineOutlined";
import Ie from "@mui/icons-material/Edit";
import Le from "@mui/icons-material/Menu";
import Re from "@mui/icons-material/MoreHoriz";
import ze from "@mui/icons-material/Search";
import Be from "@mui/icons-material/Send";
import Ve from "@mui/icons-material/SmartToy";
import { Controller as He, useController as R } from "react-hook-form";
import z from "@mui/utils/useForkRef";
//#region src/theme/defaultTheme.ts
var B = {
	palette: {
		primary: { main: "#006CB7" },
		error: { main: "#d32f2f" },
		success: { main: "#2e7d32" },
		warning: { main: "#ed6c02" },
		background: { default: "#ffffff" },
		common: {
			white: "#ffffff",
			black: "#000000"
		}
	},
	components: {
		MuiTypography: { styleOverrides: { root: {
			overflowWrap: "anywhere",
			minWidth: 0
		} } },
		MuiFormControl: { styleOverrides: { root: {
			minWidth: 0,
			maxWidth: "100%"
		} } },
		MuiFormControlLabel: { styleOverrides: {
			root: { minWidth: 0 },
			label: {
				minWidth: 0,
				overflowWrap: "anywhere"
			}
		} },
		MuiMenuItem: { styleOverrides: { root: {
			whiteSpace: "normal",
			overflowWrap: "anywhere"
		} } },
		MuiInputBase: { styleOverrides: {
			root: {
				minWidth: 0,
				maxWidth: "100%"
			},
			input: { "@media (max-width: 599.95px)": { fontSize: "16px" } }
		} },
		MuiCssBaseline: { styleOverrides: { ":root": {
			"--primary-main": "#016bb6",
			"--primary-text": "white",
			"--error-main": "#d32f2f",
			"--success-main": "#2e7d32",
			"--warning-main": "#ed6c02",
			"--common-white": "#ffffff",
			"--common-black": "#000000",
			"--gray-1": "#505050",
			"--gray-2": "#e8e8e8",
			"--gray-3": "#f0f0f0",
			"--gray-4": "#cacaca",
			"--gray-5": "#eaeaea",
			"--gray-6": "#f9f9f9"
		} } }
	},
	typography: { fontFamily: "\"Inter\", sans-serif" }
};
//#endregion
//#region src/theme/deepMerge.ts
function V(e, t) {
	let n = { ...e };
	for (let r in t) if (Object.prototype.hasOwnProperty.call(t, r)) {
		let i = e[r], a = t[r];
		n[r] = i && a && typeof i == "object" && typeof a == "object" && !Array.isArray(i) && !Array.isArray(a) ? V(i, a) : a;
	}
	return n;
}
//#endregion
//#region src/theme/focusRing.ts
var Ue = 3, We = .12, Ge = (e, t, n) => {
	let [r, i, a] = M(e).values, [o, s, c] = M(t).values, l = (e, t) => Math.round(t * n + e * (1 - n));
	return `rgb(${l(r, o)}, ${l(i, s)}, ${l(a, c)})`;
}, Ke = (e) => M(e).type.startsWith("rgb");
function qe(e) {
	let t = e["--primary-main"], n = e["--gray-6"], r = e["--gray-3"], i = e["--common-black"];
	if (!t || !n || !r) return i;
	try {
		return [
			t,
			n,
			r
		].every(Ke) && [
			n,
			r,
			Ge(n, t, We)
		].every((e) => xe(t, e) >= Ue) ? t : i;
	} catch {
		return i;
	}
}
function Je(e) {
	let t = e.components?.MuiCssBaseline?.styleOverrides?.[":root"];
	if (!t || t["--focus-ring"]) return e;
	let n = qe(t);
	return n ? V(e, { components: { MuiCssBaseline: { styleOverrides: { ":root": { "--focus-ring": n } } } } }) : e;
}
//#endregion
//#region src/theme/BoxBridgeThemeProvider.tsx
function Ye({ children: e, themeConfig: t }) {
	let n = s(() => {
		let e = t ? V(B, t) : B;
		return be(Je(e));
	}, [t]);
	return /* @__PURE__ */ F(ve, {
		theme: n,
		children: [/* @__PURE__ */ P(v, {}), e]
	});
}
var Xe = {
	default: B,
	dark: {
		palette: {
			primary: { main: "#90caf9" },
			error: { main: "#f44336" },
			success: { main: "#66bb6a" },
			warning: { main: "#ffa726" },
			background: { default: "#121212" },
			common: {
				white: "#ffffff",
				black: "#000000"
			}
		},
		components: { MuiCssBaseline: { styleOverrides: { ":root": {
			"--primary-main": "#90caf9",
			"--primary-text": "#121212",
			"--error-main": "#f44336",
			"--success-main": "#66bb6a",
			"--warning-main": "#ffa726",
			"--common-white": "#1e1e1e",
			"--common-black": "#ffffff",
			"--gray-1": "#b0b0b0",
			"--gray-2": "#333333",
			"--gray-3": "#2a2a2a",
			"--gray-4": "#555555",
			"--gray-5": "#444444",
			"--gray-6": "#1a1a1a"
		} } } },
		typography: { fontFamily: "\"Inter\", sans-serif" }
	},
	teal: {
		palette: {
			primary: { main: "#009688" },
			error: { main: "#d32f2f" },
			success: { main: "#2e7d32" },
			warning: { main: "#ed6c02" },
			background: { default: "#ffffff" },
			common: {
				white: "#ffffff",
				black: "#000000"
			}
		},
		components: { MuiCssBaseline: { styleOverrides: { ":root": {
			"--primary-main": "#009688",
			"--primary-text": "white",
			"--error-main": "#d32f2f",
			"--success-main": "#2e7d32",
			"--warning-main": "#ed6c02",
			"--common-white": "#ffffff",
			"--common-black": "#000000",
			"--gray-1": "#505050",
			"--gray-2": "#e8e8e8",
			"--gray-3": "#f0f0f0",
			"--gray-4": "#cacaca",
			"--gray-5": "#eaeaea",
			"--gray-6": "#f9f9f9"
		} } } },
		typography: { fontFamily: "\"Inter\", sans-serif" }
	},
	orange: {
		palette: {
			primary: { main: "#e65100" },
			error: { main: "#d32f2f" },
			success: { main: "#2e7d32" },
			warning: { main: "#ed6c02" },
			background: { default: "#fff8f0" },
			common: {
				white: "#ffffff",
				black: "#000000"
			}
		},
		components: { MuiCssBaseline: { styleOverrides: { ":root": {
			"--primary-main": "#e65100",
			"--primary-text": "white",
			"--error-main": "#d32f2f",
			"--success-main": "#2e7d32",
			"--warning-main": "#ed6c02",
			"--common-white": "#ffffff",
			"--common-black": "#000000",
			"--gray-1": "#505050",
			"--gray-2": "#e8e8e8",
			"--gray-3": "#f0f0f0",
			"--gray-4": "#cacaca",
			"--gray-5": "#eaeaea",
			"--gray-6": "#f9f9f9"
		} } } },
		typography: { fontFamily: "\"Inter\", sans-serif" }
	},
	navyEstate: {
		palette: {
			primary: { main: "#003e69" },
			error: { main: "#d32f2f" },
			success: { main: "#2e7d32" },
			warning: { main: "#ed6c02" },
			background: { default: "#ffffff" },
			common: {
				white: "#ffffff",
				black: "#000000"
			}
		},
		components: { MuiCssBaseline: { styleOverrides: { ":root": {
			"--primary-main": "#003e69",
			"--primary-text": "white",
			"--error-main": "#d32f2f",
			"--success-main": "#2e7d32",
			"--warning-main": "#ed6c02",
			"--common-white": "#ffffff",
			"--common-black": "#000000",
			"--gray-1": "#313131",
			"--gray-2": "#eeeeee",
			"--gray-3": "#f5f5f5",
			"--gray-4": "#cccccc",
			"--gray-5": "#e0e0e0",
			"--gray-6": "#fafafa"
		} } } },
		typography: { fontFamily: "\"Inter\", sans-serif" }
	},
	glacierTeal: {
		palette: {
			primary: { main: "#09779e" },
			error: { main: "#b0133a" },
			success: { main: "#077f4e" },
			warning: { main: "#c14701" },
			background: { default: "#ffffff" },
			common: {
				white: "#ffffff",
				black: "#000000"
			}
		},
		components: { MuiCssBaseline: { styleOverrides: { ":root": {
			"--primary-main": "#09779e",
			"--primary-text": "white",
			"--error-main": "#b0133a",
			"--success-main": "#077f4e",
			"--warning-main": "#c14701",
			"--common-white": "#ffffff",
			"--common-black": "#01151d",
			"--gray-1": "#56656b",
			"--gray-2": "#eaeff1",
			"--gray-3": "#f6f9fa",
			"--gray-4": "#ced5d8",
			"--gray-5": "#dfe5e8",
			"--gray-6": "#f6f9fa"
		} } } },
		typography: { fontFamily: "\"Inter\", sans-serif" }
	}
}, H = {
	accordionContainer: "_accordionContainer_1sy4c_1",
	accordionHeader: "_accordionHeader_1sy4c_5",
	accordionContent: "_accordionContent_1sy4c_10",
	chevronOpen: "_chevronOpen_1sy4c_14",
	chevronClosed: "_chevronClosed_1sy4c_19"
}, Ze = ({ title: t, children: n, defaultOpen: r = !0 }) => {
	let [i, a] = e.useState(r);
	return /* @__PURE__ */ F(f, {
		className: H.accordionContainer,
		children: [/* @__PURE__ */ F(A, {
			direction: "row",
			sx: {
				justifyContent: "space-between",
				alignItems: "center"
			},
			className: H.accordionHeader,
			onClick: () => a(!i),
			children: [/* @__PURE__ */ P(j, {
				variant: "body2",
				sx: { fontWeight: "medium" },
				children: t
			}), /* @__PURE__ */ P(Se, {
				className: i ? H.chevronOpen : H.chevronClosed,
				fontSize: "small"
			})]
		}), i && /* @__PURE__ */ P(f, {
			className: H.accordionContent,
			children: n
		})]
	});
};
//#endregion
//#region src/components/Autocomplete/icons/ChevronUpDownIcon.tsx
function Qe() {
	return /* @__PURE__ */ F("svg", {
		width: "16",
		height: "16",
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: "2",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		children: [/* @__PURE__ */ P("path", { d: "m7 15 5 5 5-5" }), /* @__PURE__ */ P("path", { d: "m7 9 5-5 5 5" })]
	});
}
//#endregion
//#region src/components/Autocomplete/icons/CheckIcon.tsx
function $e() {
	return /* @__PURE__ */ P("svg", {
		viewBox: "0 0 16 16",
		fill: "currentColor",
		width: "16",
		height: "16",
		children: /* @__PURE__ */ P("path", {
			fillRule: "evenodd",
			clipRule: "evenodd",
			d: "M12.416 3.376a.75.75 0 0 1 .208 1.04l-5 7.5a.75.75 0 0 1-1.154.114l-3-3a.75.75 0 0 1 1.06-1.06l2.353 2.353 4.493-6.74a.75.75 0 0 1 1.04-.207Z"
		})
	});
}
//#endregion
//#region src/components/Autocomplete/useAutoCompleteController.ts
var et = ({ options: e, value: t, ref: n }) => {
	let [r, i] = l(!1), [o, u] = l(""), d = c(null);
	a(n, () => ({ focus: () => d.current?.focus() }));
	let f = s(() => e.find((e) => String(e.value) === String(t))?.label, [t, e]);
	return {
		inputRef: d,
		matches: s(() => {
			if (!o) return e;
			let n = Oe(e, o, { keys: ["label", "value"] }), r = e.find((e) => e.value === t);
			return r && !n.includes(r) && n.push(r), n;
		}, [
			o,
			t,
			e
		]),
		open: r,
		setOpen: i,
		searchValue: o,
		setSearchValue: u,
		selectedLabel: f
	};
}, U = {
	wrapper: "_wrapper_59occ_1",
	label: "_label_59occ_11",
	"input-wrapper": "_input-wrapper_59occ_17",
	combobox: "_combobox_59occ_24",
	"toggle-button": "_toggle-button_59occ_55",
	listbox: "_listbox_59occ_72",
	item: "_item_59occ_91",
	"item-text": "_item-text_59occ_130",
	"item-indicator": "_item-indicator_59occ_134",
	"combobox-error": "_combobox-error_59occ_149"
}, tt = n(({ value: e, onChange: t, options: n, placeholder: a, label: o, id: s, required: l, disabled: u, error: d, helperText: f, onBlur: p, "aria-describedby": m, "data-testid": h }, g) => {
	let _ = i(), v = s ?? _, y = `${v}-helper-text`, { inputRef: b, matches: x, open: S, setOpen: C, searchValue: w, setSearchValue: T, selectedLabel: E } = et({
		options: n,
		value: e,
		ref: g
	}), D = c(null);
	return r(() => {
		if (!S) return;
		let e = (e) => {
			D.current?.contains(e.target) || C(!1);
		};
		return document.addEventListener("pointerdown", e), () => document.removeEventListener("pointerdown", e);
	}, [S, C]), /* @__PURE__ */ F("div", {
		ref: D,
		className: U.wrapper,
		children: [
			o && /* @__PURE__ */ P("label", {
				id: `${v}-label`,
				htmlFor: v,
				className: U.label,
				children: o
			}),
			/* @__PURE__ */ F(Ee, {
				open: S,
				setOpen: C,
				resetValueOnHide: !0,
				value: w,
				setValue: T,
				children: [/* @__PURE__ */ F("div", {
					className: U["input-wrapper"],
					children: [/* @__PURE__ */ P(Ce, {
						ref: b,
						id: v,
						placeholder: E || a || "Select...",
						className: I(U.combobox, { [U["combobox-error"]]: d }),
						autoSelect: !0,
						disabled: u,
						"aria-required": l || void 0,
						"aria-invalid": d ? !0 : void 0,
						"aria-describedby": [m, f ? y : void 0].filter(Boolean).join(" ") || void 0,
						"data-testid": h,
						onBlur: p,
						onKeyDown: (e) => {
							e.key === "Escape" && S && (e.preventDefault(), e.stopPropagation(), C(!1));
						}
					}), /* @__PURE__ */ P("button", {
						type: "button",
						className: U["toggle-button"],
						onClick: () => C(!S),
						tabIndex: -1,
						"aria-hidden": "true",
						disabled: u,
						children: /* @__PURE__ */ P(Qe, {})
					})]
				}), S && x.length > 0 && /* @__PURE__ */ P(Te, {
					className: U.listbox,
					"aria-labelledby": o ? `${v}-label` : void 0,
					children: x.map(({ label: n, value: r }) => /* @__PURE__ */ F(we, {
						className: U.item,
						onClick: () => {
							t(r), C(!1);
						},
						children: [/* @__PURE__ */ P("span", {
							className: U["item-text"],
							children: n
						}), String(r) === String(e) && /* @__PURE__ */ P("span", {
							className: U["item-indicator"],
							children: /* @__PURE__ */ P($e, {})
						})]
					}, r))
				})]
			}),
			f && /* @__PURE__ */ P(De, {
				id: y,
				error: d,
				sx: { mt: 0 },
				children: f
			})
		]
	});
});
tt.displayName = "Autocomplete";
//#endregion
//#region src/components/Box/Box.ts
var nt = f, rt = {
	breadcrumb: "_breadcrumb_1ge7e_1",
	"breadcrumb-item": "_breadcrumb-item_1ge7e_11"
}, it = ({ breadcrumbs: e, onBreadcrumbClick: t }) => /* @__PURE__ */ P(f, {
	className: rt.breadcrumb,
	children: e.map((n, r) => /* @__PURE__ */ F(f, {
		onClick: r < e.length - 1 ? () => t(n.id, r) : void 0,
		className: rt["breadcrumb-item"],
		children: [/* @__PURE__ */ P(j, {
			variant: "body2",
			children: n.name
		}), /* @__PURE__ */ P(f, { children: r < e.length - 1 && /* @__PURE__ */ P(j, {
			variant: "body2",
			children: "/"
		}) })]
	}, n.id ? `${n.name}-${n.id}` : `crumb-${r}`))
}), at = {
	button: "_button_9cnxv_1",
	"button-secondary": "_button-secondary_9cnxv_17",
	"button-outlined": "_button-outlined_9cnxv_22",
	"button-small": "_button-small_9cnxv_30",
	"button-medium": "_button-medium_9cnxv_35",
	"button-large": "_button-large_9cnxv_40",
	"button-text": "_button-text_9cnxv_45"
}, ot = /* @__PURE__ */ function(e) {
	return e.outlined = "outlined", e.primary = "primary", e.secondary = "secondary", e.text = "text", e;
}({}), W = /* @__PURE__ */ function(e) {
	return e.small = "small", e.medium = "medium", e.large = "large", e;
}({}), G = n(({ category: e = "primary", className: t, height: n = "large", ...r }, i) => {
	let a = "contained";
	return e === "outlined" && (a = "outlined"), e === "text" && (a = "text"), /* @__PURE__ */ P(p, {
		...r,
		variant: r.variant ?? a,
		disableRipple: r.disableRipple ?? e === "text",
		ref: i,
		className: I(at[`button-${e}`], at[`button-${n}`], at.button, t)
	});
});
G.displayName = "Button";
//#endregion
//#region src/components/Icon/Icon.tsx
var st = /* @__PURE__ */ function(e) {
	return e.THREE_D = "3d", e.AUDIO = "audio", e.BOX_CANVAS = "box-canvas", e.BOX_NOTE = "box-note", e.DOCUMENT = "document", e.DRAWING = "drawing", e.FILE = "file", e.FOLDER = "folder", e.IMAGE = "image", e.PDF = "pdf", e.PRESENTATION = "presentation", e.SPREADSHEET = "spreadsheet", e.VIDEO = "video", e;
}({}), ct = ({ iconKey: e, width: t = 24, height: n = 24, className: r, style: i, basePath: a = "/assets/icons/" }) => {
	let o = `${a}${e}.svg`;
	return /* @__PURE__ */ P("img", {
		src: o,
		alt: `${e} icon`,
		width: t,
		height: n,
		className: r,
		style: {
			width: t,
			height: n,
			...i
		}
	});
}, lt = {
	checkboxLabel: "_checkboxLabel_1cuf9_1",
	checkbox: "_checkbox_1cuf9_1"
}, ut = ({ label: e, checked: t, onChange: n, iconKey: r }) => /* @__PURE__ */ F("label", {
	className: lt.checkboxLabel,
	children: [
		/* @__PURE__ */ P(h, {
			size: "small",
			checked: t,
			className: lt.checkbox,
			onChange: (e) => n(e.target.checked)
		}),
		r && /* @__PURE__ */ P(ct, { iconKey: r }),
		/* @__PURE__ */ P(j, {
			variant: "body2",
			children: e
		})
	]
}), dt = A, ft = {
	typography: "_typography_b7f5k_1",
	bold: "_bold_b7f5k_4",
	error: "_error_b7f5k_7",
	success: "_success_b7f5k_10",
	warning: "_warning_b7f5k_13"
}, K = ({ variant: e = "body1", bold: t = !1, state: n, children: r, ...i }) => {
	let a = [
		ft.typography,
		t ? ft.bold : "",
		n ? ft[n] : "",
		i.className || ""
	].join(" ");
	return /* @__PURE__ */ P(j, {
		variant: e,
		...i,
		className: a,
		children: r
	});
}, pt = {
	label: "_label_1r3bj_1",
	input: "_input_1r3bj_5"
}, mt = n(({ id: e, label: t, value: n, className: r, ...a }, o) => {
	let s = i(), c = e ?? s;
	return /* @__PURE__ */ F(dt, {
		direction: "row",
		spacing: 2,
		useFlexGap: !0,
		sx: {
			alignItems: "center",
			flexWrap: "wrap"
		},
		children: [
			/* @__PURE__ */ P("label", {
				htmlFor: c,
				className: pt.label,
				children: /* @__PURE__ */ P(K, {
					component: "span",
					variant: "body1",
					children: t
				})
			}),
			/* @__PURE__ */ P("input", {
				...a,
				ref: o,
				id: c,
				type: "color",
				value: n,
				className: [pt.input, r].filter(Boolean).join(" ")
			}),
			/* @__PURE__ */ P(K, {
				variant: "body2",
				sx: { color: "text.secondary" },
				children: n
			})
		]
	});
});
mt.displayName = "ColorField";
//#endregion
//#region src/components/DataTable/DataTablePagination.tsx
var ht = ({ pageCount: e, selectedPage: t, onPageChange: n }) => {
	let { items: r } = ke({
		count: e,
		page: t + 1,
		onChange: (e, t) => n?.({ selected: t - 1 })
	});
	return /* @__PURE__ */ P("nav", {
		"aria-label": "Pagination",
		children: /* @__PURE__ */ P("ul", {
			className: "box-bridge-pagination",
			role: "list",
			children: r.map(({ type: e, page: t, selected: n, ...r }) => {
				let i = e === "start-ellipsis" || e === "end-ellipsis", a = e === "previous" ? "Previous page" : e === "next" ? "Next page" : `Page ${t}`;
				return /* @__PURE__ */ P("li", {
					className: I(e, {
						selected: n,
						disabled: r.disabled,
						break: i
					}),
					"aria-hidden": i ? !0 : void 0,
					children: i ? /* @__PURE__ */ P("span", { children: "…" }) : /* @__PURE__ */ P("button", {
						...r,
						type: "button",
						"aria-label": a,
						"aria-current": n ? "page" : void 0,
						children: e === "previous" ? "< previous" : e === "next" ? "next >" : t
					})
				}, `${e}-${t}`);
			})
		})
	});
}, gt = {
	skeleton: "_skeleton_1ioze_1",
	pulse: "_pulse_1ioze_1"
};
//#endregion
//#region src/components/LoadingContent/LoadingContent.tsx
function _t() {
	return /* @__PURE__ */ P(A, {
		direction: "column",
		spacing: 2,
		sx: {
			maxWidth: "100%",
			width: "100%",
			minWidth: 0
		},
		children: [...[
			,
			,
			,
			,
			,
		]].map((e, t) => /* @__PURE__ */ P(f, {
			className: gt.skeleton,
			sx: {
				height: "24px",
				bgcolor: "grey.300",
				borderRadius: 1
			}
		}, t))
	});
}
//#endregion
//#region src/components/EmptyContent/EmptyContent.tsx
function vt({ message: e, isVisible: t, style: n }) {
	return t ? /* @__PURE__ */ P(f, {
		sx: {
			textAlign: "center",
			minWidth: 0,
			maxWidth: "100%",
			boxSizing: "border-box",
			overflowWrap: "anywhere",
			fontSize: "21px",
			fontWeight: "bolder",
			border: "1px dashed var(--gray-1)",
			padding: "20px",
			borderRadius: "5px",
			backgroundColor: "var(--gray-2)",
			...n || {}
		},
		children: e
	}) : null;
}
var q = {
	container: "_container_4w464_1",
	"table-container": "_table-container_4w464_5",
	table: "_table_4w464_5",
	"table-row": "_table-row_4w464_22",
	"table-row-selected": "_table-row-selected_4w464_30",
	"table-row-current": "_table-row-current_4w464_34",
	title: "_title_4w464_50",
	"header-item": "_header-item_4w464_54",
	"body-item-default": "_body-item-default_4w464_64",
	"body-item-approved": "_body-item-approved_4w464_65",
	"body-item-declined": "_body-item-declined_4w464_66",
	"body-item-pending": "_body-item-pending_4w464_67",
	"header-cell": "_header-cell_4w464_88",
	"cell-content": "_cell-content_4w464_96",
	"sort-button": "_sort-button_4w464_131"
}, J = (...e) => (t) => e.forEach((e) => e?.(t)), yt = ({ activeRowIndex: e, "aria-label": n, columns: r, emptyTableMessage: i = "No data available", getRowId: a, getRowProps: s, isLoading: l = !1, onActiveRowChange: u, onPageChange: d, onRowHover: p, pageStatusLabel: m, pagination: h, selectedPage: g = 0, selectedRows: _, title: v }) => {
	let y = c(null), b = c(e), x = c(null), S = h?.entries || [], C = h?.limit ? Math.ceil(h.totalCount / h.limit) : 1, w = e !== void 0, T = n ?? v, E = e != null && e >= 0 && e < S.length ? e : 0, D = e == null ? void 0 : S[e], ee = D && e != null ? a?.(D, e) : void 0;
	o(() => {
		let t = b.current !== e;
		if (l || (b.current = e, e == null)) return;
		let n = y.current, r = n?.tBodies[0]?.rows[e];
		if (!n || !r) return;
		let i = document.activeElement, a = !i || i === document.body;
		(i && n.contains(i) && !r.contains(i) || a && t) && (r.focus({ preventScroll: !0 }), r.scrollIntoView({ block: "nearest" }));
	}, [
		e,
		ee,
		l
	]);
	let O = m !== void 0 && /* @__PURE__ */ P(f, {
		"aria-live": "polite",
		sx: L,
		"data-testid": "data-table-page-status",
		children: m
	});
	if (l) return /* @__PURE__ */ F(N, { children: [O, /* @__PURE__ */ P(_t, {})] });
	if (h?.totalCount === 0) return /* @__PURE__ */ F(N, { children: [O, /* @__PURE__ */ P(vt, {
		isVisible: !0,
		message: i
	})] });
	let te = (e, t) => e.render ? /* @__PURE__ */ P("div", {
		className: q["cell-content"],
		children: e.render(t[e.name], t)
	}) : /* @__PURE__ */ P(j, {
		variant: "body2",
		sx: { color: "text.secondary" },
		children: String(t[e.name])
	}), k = (e) => e === "end" ? "right" : e === "center" ? "center" : "left";
	return /* @__PURE__ */ F(N, { children: [O, /* @__PURE__ */ P(f, {
		className: q.container,
		children: /* @__PURE__ */ F(f, {
			className: q.table,
			children: [
				v && /* @__PURE__ */ P(j, {
					className: q.title,
					children: v
				}),
				/* @__PURE__ */ P(pe, {
					component: ae,
					elevation: 0,
					className: q["table-container"],
					tabIndex: w ? void 0 : 0,
					role: "region",
					"aria-label": T ? `${T} table` : "Data table",
					children: /* @__PURE__ */ F(ue, {
						ref: y,
						"aria-label": T ?? "data table",
						size: "medium",
						children: [/* @__PURE__ */ P(me, { children: /* @__PURE__ */ P(he, { children: r.map((e, t) => /* @__PURE__ */ P(fe, {
							align: k(e.justify),
							className: q["header-cell"],
							sortDirection: e.onSort ? e.sortDirection ?? !1 : !1,
							children: /* @__PURE__ */ P(f, {
								className: q["header-item"],
								children: e.onSort ? /* @__PURE__ */ P(ge, {
									component: "button",
									type: "button",
									active: !!e.sortDirection,
									direction: e.sortDirection ?? "asc",
									onClick: e.onSort,
									className: q["sort-button"],
									"data-testid": `data-table-sort-${String(e.name)}-button`,
									children: e.header
								}) : /* @__PURE__ */ F(N, { children: [e.header, e.icon] })
							})
						}, t)) }) }), /* @__PURE__ */ P(de, { children: S.map((n, i) => {
							let o = a?.(n, i), c = !!_?.includes(o ?? n.id), l = i === e, { className: d, onClick: m, onFocus: h, onMouseLeave: g, onMouseOver: v, onPointerDown: y, ...b } = s?.(n, i, {
								isActive: l,
								isSelected: c
							}) ?? {}, S = i === E, C = (e, t) => e === "status" && t.status?.toLowerCase() || "default";
							return /* @__PURE__ */ t(he, {
								...b,
								key: o ?? i,
								tabIndex: w ? S ? 0 : -1 : void 0,
								"aria-current": l ? "true" : void 0,
								onPointerDown: J(y, () => {
									x.current = null;
								}),
								onFocus: J(h, (e) => {
									e.target === e.currentTarget && (x.current = i, u?.(i));
								}),
								onClick: J(m, () => {
									let e = x.current === i;
									x.current = null, e || u?.(i);
								}),
								onMouseOver: J(v, () => p?.(n)),
								onMouseLeave: J(g, () => p?.(void 0)),
								className: I(q["table-row"], d, {
									[q["table-row-selected"]]: c,
									[q["table-row-current"]]: l
								})
							}, r.map((e, t) => /* @__PURE__ */ P(fe, {
								align: k(e.justify),
								children: /* @__PURE__ */ P(f, {
									className: q[`body-item-${C(e.name, n)}`],
									children: te(e, n)
								})
							}, t)));
						}) })]
					})
				}),
				C > 1 && /* @__PURE__ */ P(ht, {
					onPageChange: d,
					selectedPage: g,
					pageCount: C
				})
			]
		})
	})] });
}, Y = {
	drawer: "_drawer_jr4qi_1",
	drawerHeader: "_drawerHeader_jr4qi_18",
	title: "_title_jr4qi_24",
	closeButton: "_closeButton_jr4qi_29",
	drawerContent: "_drawerContent_jr4qi_34",
	drawerFooter: "_drawerFooter_jr4qi_40",
	drawerLayout: "_drawerLayout_jr4qi_55"
}, bt = ({ isOpen: e, headerTitle: t, onClose: n, onSave: r, saveLabel: i, children: a, onCancel: o, cancelLabel: s }) => /* @__PURE__ */ P(T, {
	anchor: "right",
	open: e,
	onClose: n,
	classes: { paper: Y.drawer },
	children: /* @__PURE__ */ F(A, {
		direction: "column",
		className: Y.drawerLayout,
		children: [
			/* @__PURE__ */ F(A, {
				direction: "row",
				sx: {
					justifyContent: "space-between",
					alignItems: "center"
				},
				className: Y.drawerHeader,
				children: [/* @__PURE__ */ P(j, {
					variant: "h6",
					className: Y.title,
					children: t
				}), /* @__PURE__ */ P(O, {
					size: "small",
					"aria-label": "Close drawer",
					onClick: n,
					className: Y.closeButton,
					children: /* @__PURE__ */ P(je, { fontSize: "small" })
				})]
			}),
			/* @__PURE__ */ P(f, {
				className: Y.drawerContent,
				children: a
			}),
			/* @__PURE__ */ F(A, {
				direction: {
					xs: "column",
					sm: "row"
				},
				spacing: 1,
				sx: { justifyContent: "flex-end" },
				className: Y.drawerFooter,
				children: [o && /* @__PURE__ */ P(G, {
					category: ot.outlined,
					height: W.small,
					onClick: o,
					children: s || "Cancel"
				}), /* @__PURE__ */ P(G, {
					height: W.small,
					onClick: r,
					children: i || "Save"
				})]
			})
		]
	})
});
//#endregion
//#region src/components/Form/Form.tsx
function xt({ children: e, customSaveButtonText: t, disabled: n, onCancel: r, onCancelText: i, onSave: a, submitOnModEnter: o = !0 }) {
	let s = c(null);
	return /* @__PURE__ */ P("form", {
		ref: s,
		onSubmit: (e) => {
			e.preventDefault(), a && a(e);
		},
		onKeyDown: (e) => {
			let t = s.current, r = e.key === "Enter" && (e.metaKey || e.ctrlKey), i = e.nativeEvent.isComposing || e.keyCode === 229;
			o && r && !i && !e.repeat && !n && a && t && e.target instanceof Node && t.contains(e.target) && (e.preventDefault(), e.stopPropagation(), t.requestSubmit());
		},
		style: {
			width: "100%",
			minWidth: 0
		},
		children: /* @__PURE__ */ F(f, { children: [/* @__PURE__ */ P(f, {
			sx: {
				width: "100%",
				minWidth: 0
			},
			children: e
		}), /* @__PURE__ */ P(A, {
			direction: "row",
			sx: {
				justifyContent: "flex-end",
				mt: "18px"
			},
			children: /* @__PURE__ */ F(A, {
				direction: {
					xs: "column",
					sm: "row"
				},
				spacing: 2,
				sx: {
					width: {
						xs: "100%",
						sm: "auto"
					},
					"& .MuiButton-root": { width: {
						xs: "100%",
						sm: "auto"
					} }
				},
				children: [r ? /* @__PURE__ */ P(G, {
					height: W.medium,
					category: ot.secondary,
					onClick: r,
					children: i || "Cancel"
				}) : null, /* @__PURE__ */ P(f, { children: /* @__PURE__ */ P(G, {
					type: "submit",
					height: W.medium,
					disabled: n,
					children: t ?? "Save"
				}) })]
			})
		})] })
	});
}
//#endregion
//#region src/components/IconButton/IconButton.ts
var St = O, Ct = te, X = {
	kbd: "_kbd_1o8yl_1",
	small: "_small_1o8yl_16",
	medium: "_medium_1o8yl_23",
	default: "_default_1o8yl_30",
	inverse: "_inverse_1o8yl_36",
	shortcut: "_shortcut_1o8yl_43",
	"combo-mac": "_combo-mac_1o8yl_49",
	separator: "_separator_1o8yl_54",
	"combo-separator": "_combo-separator_1o8yl_57",
	"alternative-separator": "_alternative-separator_1o8yl_57",
	"sequence-separator": "_sequence-separator_1o8yl_60"
}, wt = ({ children: e, size: t = "medium", tone: n = "default" }) => /* @__PURE__ */ P("kbd", {
	"aria-hidden": !0,
	className: I(X.kbd, X[t], X[n]),
	children: e
});
function Tt({ children: e, label: t, size: n = "medium", tone: r = "default", "data-testid": i, className: a }) {
	return /* @__PURE__ */ F("span", {
		className: a,
		"data-testid": i,
		children: [/* @__PURE__ */ P(wt, {
			size: n,
			tone: r,
			children: e
		}), /* @__PURE__ */ P("span", {
			style: L,
			children: t
		})]
	});
}
//#endregion
//#region src/components/Kbd/KbdShortcut.tsx
var Et = (e, t) => e.keys.map((e) => e.label).join(e.kind === "sequence" ? ` ${t} ` : " ");
function Dt({ shortcuts: t, isMac: n, thenLabel: r, orLabel: i, size: a = "medium", tone: o = "default", "data-testid": s }) {
	let c = (e, t) => /* @__PURE__ */ P(K, {
		component: "span",
		variant: "caption",
		className: I(X.separator, X[t]),
		sx: { color: o === "inverse" ? "rgba(255, 255, 255, 0.7)" : "text.secondary" },
		children: e
	}), l = (t) => {
		let i = t.keys.map((i, s) => /* @__PURE__ */ F(e.Fragment, { children: [
			s > 0 && t.kind === "sequence" && c(r, "sequence-separator"),
			s > 0 && t.kind === "combo" && !n && c("+", "combo-separator"),
			/* @__PURE__ */ P(wt, {
				size: a,
				tone: o,
				children: i.glyph
			})
		] }, s));
		return t.kind === "combo" && n ? /* @__PURE__ */ P("span", {
			className: X["combo-mac"],
			children: i
		}) : i;
	}, u = t.map((e) => Et(e, r)).join(` ${i} `);
	return /* @__PURE__ */ F("span", {
		className: X.shortcut,
		"data-testid": s,
		children: [/* @__PURE__ */ P("span", {
			"aria-hidden": !0,
			className: X.shortcut,
			children: t.map((t, n) => /* @__PURE__ */ F(e.Fragment, { children: [n > 0 && c("/", "alternative-separator"), l(t)] }, n))
		}), /* @__PURE__ */ P("span", {
			style: L,
			children: u
		})]
	});
}
//#endregion
//#region src/components/Link/Link.tsx
var Ot = ({ children: e, sx: t, ...n }) => /* @__PURE__ */ P(ne, {
	...n,
	sx: [{
		fontSize: "12px",
		overflowWrap: "anywhere"
	}, ...Array.isArray(t) ? t : [t]],
	underline: n.underline ?? "hover",
	color: n.color ?? "primary",
	children: e
}), kt = {
	menu: "_menu_k6frm_1",
	"menu-container": "_menu-container_k6frm_5",
	"menu-item": "_menu-item_k6frm_12"
}, At = ({ anchorEl: e, children: t, menuItems: n, onClose: r, ...i }) => /* @__PURE__ */ P(re, {
	...i,
	open: !!e,
	className: kt.menu,
	anchorEl: e,
	onClose: r,
	children: /* @__PURE__ */ F(f, {
		className: kt["menu-container"],
		children: [n?.map((e, t) => /* @__PURE__ */ P(ie, {
			className: kt["menu-item"],
			onClick: () => {
				e.onClick(), r();
			},
			children: /* @__PURE__ */ P(j, { children: e.label })
		}, t)), t]
	})
}), Z = {
	modal: "_modal_1lbj6_1",
	"modal-title": "_modal-title_1lbj6_5",
	"modal-content": "_modal-content_1lbj6_14",
	"modal-actions": "_modal-actions_1lbj6_21"
}, jt = { color: (e) => e.palette.mode === "dark" ? e.palette.text.primary : e.palette.common.black };
function Mt({ open: e, onClose: t, children: n, title: r, maxWidth: i = "420px", actions: a, "data-testid": o }) {
	let s = {
		sx: {
			maxWidth: i,
			width: "calc(100% - 32px)",
			m: "16px",
			maxHeight: "calc(100dvh - 32px)",
			boxSizing: "border-box",
			minWidth: 0
		},
		className: Z.modal,
		"data-testid": o
	};
	return /* @__PURE__ */ F(y, {
		open: e,
		onClose: t,
		slotProps: { paper: s },
		children: [
			/* @__PURE__ */ P(C, {
				className: Z["modal-title"],
				sx: jt,
				children: r
			}),
			/* @__PURE__ */ P(x, { children: /* @__PURE__ */ P(f, {
				className: Z["modal-content"],
				sx: jt,
				children: n
			}) }),
			a && /* @__PURE__ */ P(b, {
				className: Z["modal-actions"],
				children: a
			})
		]
	});
}
var Nt = {
	radioLabel: "_radioLabel_14kp5_1",
	radio: "_radio_14kp5_1"
}, Pt = ({ label: e, name: t, checked: n, onChange: r }) => /* @__PURE__ */ F("label", {
	className: Nt.radioLabel,
	children: [/* @__PURE__ */ P(oe, {
		name: t,
		size: "small",
		className: Nt.radio,
		checked: n,
		onChange: r
	}), /* @__PURE__ */ P(j, {
		variant: "body2",
		children: e
	})]
}), Q = {
	spinner: "_spinner_clksx_1",
	bounce: "_bounce_clksx_17",
	bounce1: "_bounce1_clksx_17",
	bounce2: "_bounce2_clksx_21",
	small: "_small_clksx_25",
	large: "_large_clksx_30"
}, Ft = ({ size: e = "medium" }) => /* @__PURE__ */ F("div", {
	className: `${Q.spinner} ${Q[e]}`,
	children: [
		/* @__PURE__ */ P("div", { className: Q.bounce1 }),
		/* @__PURE__ */ P("div", { className: Q.bounce2 }),
		/* @__PURE__ */ P("div", { className: Q.bounce3 })
	]
}), $ = {
	ToastViewport: "_ToastViewport_m2sj3_1",
	ToastRoot: "_ToastRoot_m2sj3_11",
	ToastTitle: "_ToastTitle_m2sj3_23",
	ToastDescription: "_ToastDescription_m2sj3_24",
	ToastClose: "_ToastClose_m2sj3_25"
};
//#endregion
//#region src/components/Toast/Toast.tsx
function It({ open: e, title: t, message: n, severity: r = "info", onClose: i, autoHideDuration: a = 3e3, "data-testid": o }) {
	return /* @__PURE__ */ P(le, {
		open: e,
		autoHideDuration: a,
		onClose: i,
		anchorOrigin: {
			vertical: "bottom",
			horizontal: "right"
		},
		className: $.ToastViewport,
		children: /* @__PURE__ */ F(u, {
			severity: r,
			className: $.ToastRoot,
			"data-testid": o,
			action: /* @__PURE__ */ P(O, {
				size: "small",
				"aria-label": "close",
				color: "inherit",
				onClick: i,
				className: $.ToastClose,
				children: /* @__PURE__ */ P(je, { fontSize: "small" })
			}),
			children: [t && /* @__PURE__ */ P(d, {
				className: $.ToastTitle,
				children: t
			}), n && /* @__PURE__ */ P("div", {
				className: $.ToastDescription,
				children: n
			})]
		})
	});
}
//#endregion
//#region src/components/Tooltip/Tooltip.ts
var Lt = ye, Rt = _e, zt = y, Bt = C, Vt = x, Ht = S, Ut = b, Wt = ie, Gt = w, Kt = u, qt = E, Jt = D, Yt = k, Xt = ae, Zt = g, Qt = m, $t = oe, en = se, tn = _, nn = h, rn = ce, an = ({ name: e, control: t, required: n, rules: r, options: i = [], withObjectValue: a = !0, label: o, fieldTitle: s, helperText: c, error: l, onBlur: u, ...d }) => {
	let { field: f, fieldState: { error: p } } = R({
		name: e,
		control: t,
		rules: {
			required: n && "This field is required",
			...r
		}
	});
	return /* @__PURE__ */ P(tt, {
		...d,
		ref: f.ref,
		label: o ?? s,
		options: i,
		required: n,
		error: !!p || l,
		helperText: p?.message ?? c,
		onChange: (e) => {
			let t = typeof e == "object", n = e;
			!a && t && (n = e.id), f.onChange(n);
		},
		onBlur: (e) => {
			f.onBlur(), u?.(e);
		},
		value: f.value || null
	});
}, on = ({ name: e, control: t, required: n, fieldTitle: r, existingFileName: a, rules: o, id: s, inputRef: c, onChange: l, onBlur: u, ...d }) => {
	let f = i(), p = s ?? f, { field: m, fieldState: { error: h } } = R({
		name: e,
		control: t,
		rules: {
			required: n && !a && "This field is required",
			...o
		}
	}), g = z(m.ref, c), _ = m.value?.name ?? a;
	return /* @__PURE__ */ F(A, {
		direction: "column",
		sx: {
			alignItems: "flex-start",
			width: "100%",
			minWidth: 0,
			overflowWrap: "anywhere"
		},
		children: [
			r && /* @__PURE__ */ P(j, {
				component: "label",
				htmlFor: p,
				sx: {
					color: "text.secondary",
					fontSize: "14px",
					fontWeight: 700,
					mb: "8px",
					mt: "4px"
				},
				children: r
			}),
			/* @__PURE__ */ P("input", {
				...d,
				id: p,
				type: "file",
				name: m.name,
				ref: g,
				required: n && !a,
				"aria-invalid": !!h || d["aria-invalid"],
				"aria-describedby": [
					d["aria-describedby"],
					_ ? `${p}-filename` : void 0,
					h ? `${p}-error` : void 0
				].filter(Boolean).join(" ") || void 0,
				onBlur: (e) => {
					m.onBlur(), u?.(e);
				},
				onChange: (e) => {
					m.onChange(e.target.files?.[0] ?? null), l?.(e);
				},
				style: {
					display: "block",
					boxSizing: "border-box",
					width: "100%",
					minWidth: 0,
					maxWidth: "100%",
					padding: "8px",
					border: "1px solid #ddd",
					borderRadius: "4px",
					background: "#f9f9f9",
					...d.style
				}
			}),
			_ && /* @__PURE__ */ F(j, {
				id: `${p}-filename`,
				sx: {
					color: "text.secondary",
					fontSize: "12px",
					mt: "4px"
				},
				children: ["Selected file: ", _]
			}),
			h && /* @__PURE__ */ P(j, {
				id: `${p}-error`,
				sx: {
					color: "error.main",
					fontSize: "12px",
					mt: "4px"
				},
				children: h.message
			})
		]
	});
}, sn = ({ name: e, control: t, fieldTitle: n, options: r, onValueChange: i }) => /* @__PURE__ */ P(He, {
	name: e,
	control: t,
	render: ({ field: { onChange: e, value: t } }) => /* @__PURE__ */ F(f, {
		sx: {
			display: "flex",
			justifyContent: "flex-start",
			alignItems: "flex-start",
			flexDirection: "column",
			width: "100%",
			minWidth: 0,
			overflowWrap: "anywhere"
		},
		children: [n && /* @__PURE__ */ P(j, {
			sx: {
				color: "text.secondary",
				fontSize: "14px",
				fontWeight: 700,
				marginBottom: "8px",
				marginTop: "4px"
			},
			children: n
		}), /* @__PURE__ */ P(E, {
			sx: { width: "100%" },
			children: /* @__PURE__ */ P(se, {
				value: t,
				onChange: (t) => {
					e(t.target.value), i?.(t.target.value);
				},
				children: r.map((e) => /* @__PURE__ */ P(D, {
					value: e.value,
					control: /* @__PURE__ */ P(oe, {}),
					label: e.label,
					sx: { marginBottom: "8px" }
				}, e.value))
			})
		})]
	})
}), cn = ({ control: e, name: t, fieldTitle: n, placeholder: r, required: a, options: o, helperText: s, rules: c, id: l, inputRef: u, onBlur: d, disabled: f, error: p, ...m }) => {
	let h = i(), g = l ?? h, _ = n ?? r, { field: v, fieldState: { error: y } } = R({
		name: t,
		control: e,
		rules: {
			required: a && "This field is required",
			...c
		}
	}), b = z(v.ref, u), x = y?.message ?? s;
	return /* @__PURE__ */ F(A, {
		direction: "column",
		sx: {
			width: "100%",
			minWidth: 0,
			overflowWrap: "anywhere"
		},
		children: [_ && /* @__PURE__ */ P(j, {
			component: "label",
			id: `${g}-label`,
			sx: {
				color: "text.secondary",
				fontSize: "14px",
				fontWeight: 700,
				mb: "8px",
				mt: "4px"
			},
			children: _
		}), /* @__PURE__ */ F(E, {
			fullWidth: !0,
			required: a,
			disabled: f,
			error: !!y || p,
			children: [/* @__PURE__ */ P(ce, {
				displayEmpty: !0,
				renderValue: v.value ? void 0 : () => r ?? "Select...",
				...m,
				id: g,
				labelId: _ ? `${g}-label` : void 0,
				name: v.name,
				inputRef: b,
				value: v.value ?? "",
				onChange: v.onChange,
				onBlur: (e) => {
					v.onBlur(), d?.(e);
				},
				"aria-describedby": [m["aria-describedby"], x ? `${g}-helper-text` : void 0].filter(Boolean).join(" ") || void 0,
				children: o.map((e) => /* @__PURE__ */ P(ie, {
					value: e.value,
					children: e.label
				}, e.value))
			}), x && /* @__PURE__ */ P(ee, {
				id: `${g}-helper-text`,
				children: x
			})]
		})]
	});
}, ln = {
	container: "_container_1x4tm_1",
	title: "_title_1x4tm_8"
}, un = ({ control: e, fieldTitle: t, name: n, required: r, rules: a, id: o, inputRef: s, onChange: c, onBlur: l, error: u, helperText: d, slotProps: p, ...m }) => {
	let h = i(), g = o ?? h, { field: _, fieldState: { error: v } } = R({
		name: n,
		control: e,
		rules: {
			required: r && "This field is required",
			...a
		}
	}), y = z(_.ref, s), b = v?.message ?? d;
	return /* @__PURE__ */ F(f, {
		className: ln.container,
		children: [t && /* @__PURE__ */ P(j, {
			component: "label",
			htmlFor: g,
			className: ln.title,
			variant: "body2",
			children: t
		}), /* @__PURE__ */ P(_e, {
			fullWidth: !0,
			variant: "outlined",
			size: "medium",
			...m,
			id: g,
			name: _.name,
			inputRef: y,
			value: _.value ?? "",
			required: r,
			error: !!v || u,
			helperText: b,
			onChange: (e) => {
				_.onChange(e), c?.(e);
			},
			onBlur: (e) => {
				_.onBlur(), l?.(e);
			},
			slotProps: {
				...p,
				htmlInput: (e) => {
					let t = typeof p?.htmlInput == "function" ? p.htmlInput(e) : p?.htmlInput;
					return {
						...t,
						"aria-describedby": [t?.["aria-describedby"], b ? `${g}-helper-text` : void 0].filter(Boolean).join(" ") || void 0
					};
				}
			}
		})]
	});
}, dn = (e) => /* @__PURE__ */ P(un, {
	multiline: !0,
	rows: 4,
	sx: { "& .MuiInputBase-root": { minHeight: "100px" } },
	...e
});
//#endregion
export { Ze as Accordion, Me as AddIcon, Kt as Alert, tt as Autocomplete, an as AutocompleteController, nt as Box, Ye as BoxBridgeThemeProvider, it as Breadcrumb, G as Button, ot as ButtonCategory, W as ButtonHeight, Qt as Card, ut as Checkbox, Zt as Chip, tn as CircularProgress, Ne as ClearIcon, Ae as CloseIcon, mt as ColorField, yt as DataTable, Pe as DeleteIcon, Fe as DeleteOutlineIcon, zt as Dialog, Ut as DialogActions, Vt as DialogContent, Ht as DialogContentText, Bt as DialogTitle, Gt as Divider, bt as Drawer, Ie as EditIcon, vt as EmptyContent, on as FileInputController, xt as Form, qt as FormControl, Jt as FormControlLabel, ct as Icon, St as IconButton, st as IconKey, Ct as InputAdornment, Yt as InputLabel, Tt as Kbd, Dt as KbdShortcut, Ot as Link, _t as LoadingContent, At as Menu, Le as MenuIcon, Wt as MenuItem, Mt as Modal, Re as MoreHorizIcon, nn as MuiCheckbox, Xt as Paper, $t as Radio, Pt as RadioButton, en as RadioGroup, sn as RadioGroupController, ze as SearchIcon, rn as Select, cn as SelectController, Be as SendIcon, Ve as SmartToyIcon, Ft as Spinner, dt as Stack, dn as TextAreaController, Rt as TextField, un as TextInputController, It as Toast, Lt as Tooltip, K as Typography, V as deepMerge, B as defaultTheme, Xe as themePresets };
