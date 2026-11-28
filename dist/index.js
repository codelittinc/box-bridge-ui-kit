"use client";
import e, { createElement as t, forwardRef as n, useId as r, useImperativeHandle as i, useLayoutEffect as a, useMemo as o, useRef as s, useState as c } from "react";
import { Alert as l, AlertTitle as u, Box as d, Button as f, Card as p, Checkbox as m, Chip as h, CircularProgress as g, CssBaseline as _, Dialog as v, DialogActions as y, DialogContent as b, DialogContentText as x, DialogTitle as S, Divider as C, Drawer as w, FormControl as T, FormControlLabel as ee, FormHelperText as E, IconButton as D, InputAdornment as O, InputLabel as te, Link as k, Menu as ne, MenuItem as re, Paper as ie, Radio as ae, RadioGroup as oe, Select as se, Snackbar as ce, Stack as A, Table as le, TableBody as ue, TableCell as de, TableContainer as fe, TableHead as pe, TableRow as me, TableSortLabel as he, TextField as ge, ThemeProvider as _e, Tooltip as ve, Typography as j, createTheme as ye } from "@mui/material";
import { decomposeColor as M, getContrastRatio as be } from "@mui/material/styles";
import { Fragment as N, jsx as P, jsxs as F } from "react/jsx-runtime";
import xe from "@mui/icons-material/ExpandMore";
import { Combobox as Se, ComboboxItem as Ce, ComboboxPopover as we, ComboboxProvider as Te } from "@ariakit/react";
import Ee from "@mui/material/FormHelperText";
import I from "classnames";
import { matchSorter as De } from "match-sorter";
import { visuallyHidden as Oe } from "@mui/utils";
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
import { Controller as He, useController as L } from "react-hook-form";
import Ue from "@mui/utils/useForkRef";
//#region src/theme/defaultTheme.ts
var R = {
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
function z(e, t) {
	let n = { ...e };
	for (let r in t) if (Object.prototype.hasOwnProperty.call(t, r)) {
		let i = e[r], a = t[r];
		n[r] = i && a && typeof i == "object" && typeof a == "object" && !Array.isArray(i) && !Array.isArray(a) ? z(i, a) : a;
	}
	return n;
}
//#endregion
//#region src/theme/focusRing.ts
var We = 3, Ge = .12, Ke = (e, t, n) => {
	let [r, i, a] = M(e).values, [o, s, c] = M(t).values, l = (e, t) => Math.round(t * n + e * (1 - n));
	return `rgb(${l(r, o)}, ${l(i, s)}, ${l(a, c)})`;
}, qe = (e) => M(e).type.startsWith("rgb");
function Je(e) {
	let t = e["--primary-main"], n = e["--gray-6"], r = e["--gray-3"], i = e["--common-black"];
	if (!t || !n || !r) return i;
	try {
		return [
			t,
			n,
			r
		].every(qe) && [
			n,
			r,
			Ke(n, t, Ge)
		].every((e) => be(t, e) >= We) ? t : i;
	} catch {
		return i;
	}
}
function Ye(e) {
	let t = e.components?.MuiCssBaseline?.styleOverrides?.[":root"];
	if (!t || t["--focus-ring"]) return e;
	let n = Je(t);
	return n ? z(e, { components: { MuiCssBaseline: { styleOverrides: { ":root": { "--focus-ring": n } } } } }) : e;
}
//#endregion
//#region src/theme/BoxBridgeThemeProvider.tsx
function Xe({ children: e, themeConfig: t }) {
	let n = o(() => {
		let e = t ? z(R, t) : R;
		return ye(Ye(e));
	}, [t]);
	return /* @__PURE__ */ F(_e, {
		theme: n,
		children: [/* @__PURE__ */ P(_, {}), e]
	});
}
var Ze = {
	default: R,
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
}, B = {
	accordionContainer: "_accordionContainer_1sy4c_1",
	accordionHeader: "_accordionHeader_1sy4c_5",
	accordionContent: "_accordionContent_1sy4c_10",
	chevronOpen: "_chevronOpen_1sy4c_14",
	chevronClosed: "_chevronClosed_1sy4c_19"
}, Qe = ({ title: t, children: n, defaultOpen: r = !0 }) => {
	let [i, a] = e.useState(r);
	return /* @__PURE__ */ F(d, {
		className: B.accordionContainer,
		children: [/* @__PURE__ */ F(A, {
			direction: "row",
			sx: {
				justifyContent: "space-between",
				alignItems: "center"
			},
			className: B.accordionHeader,
			onClick: () => a(!i),
			children: [/* @__PURE__ */ P(j, {
				variant: "body2",
				sx: { fontWeight: "medium" },
				children: t
			}), /* @__PURE__ */ P(xe, {
				className: i ? B.chevronOpen : B.chevronClosed,
				fontSize: "small"
			})]
		}), i && /* @__PURE__ */ P(d, {
			className: B.accordionContent,
			children: n
		})]
	});
};
//#endregion
//#region src/components/Autocomplete/icons/ChevronUpDownIcon.tsx
function $e() {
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
function et() {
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
var tt = ({ options: e, value: t, ref: n }) => {
	let [r, a] = c(!1), [l, u] = c(""), d = s(null);
	i(n, () => ({ focus: () => d.current?.focus() }));
	let f = o(() => e.find((e) => String(e.value) === String(t))?.label, [t, e]);
	return {
		inputRef: d,
		matches: o(() => {
			if (!l) return e;
			let n = De(e, l, { keys: ["label", "value"] }), r = e.find((e) => e.value === t);
			return r && !n.includes(r) && n.push(r), n;
		}, [
			l,
			t,
			e
		]),
		open: r,
		setOpen: a,
		searchValue: l,
		setSearchValue: u,
		selectedLabel: f
	};
}, V = {
	wrapper: "_wrapper_1rox1_1",
	label: "_label_1rox1_11",
	"input-wrapper": "_input-wrapper_1rox1_17",
	combobox: "_combobox_1rox1_24",
	"toggle-button": "_toggle-button_1rox1_55",
	listbox: "_listbox_1rox1_72",
	item: "_item_1rox1_88",
	"item-text": "_item-text_1rox1_127",
	"item-indicator": "_item-indicator_1rox1_131",
	"combobox-error": "_combobox-error_1rox1_146"
}, H = n(({ value: e, onChange: t, options: n, placeholder: i, label: a, id: o, required: s, disabled: c, error: l, helperText: u, onBlur: d, "aria-describedby": f, "data-testid": p }, m) => {
	let h = r(), g = o ?? h, _ = `${g}-helper-text`, { inputRef: v, matches: y, open: b, setOpen: x, searchValue: S, setSearchValue: C, selectedLabel: w } = tt({
		options: n,
		value: e,
		ref: m
	});
	return /* @__PURE__ */ F("div", {
		className: V.wrapper,
		children: [
			a && /* @__PURE__ */ P("label", {
				id: `${g}-label`,
				htmlFor: g,
				className: V.label,
				children: a
			}),
			/* @__PURE__ */ F(Te, {
				open: b,
				setOpen: x,
				resetValueOnHide: !0,
				value: S,
				setValue: C,
				children: [/* @__PURE__ */ F("div", {
					className: V["input-wrapper"],
					children: [/* @__PURE__ */ P(Se, {
						ref: v,
						id: g,
						placeholder: w || i || "Select...",
						className: I(V.combobox, { [V["combobox-error"]]: l }),
						autoSelect: !0,
						disabled: c,
						"aria-required": s || void 0,
						"aria-invalid": l ? !0 : void 0,
						"aria-describedby": [f, u ? _ : void 0].filter(Boolean).join(" ") || void 0,
						"data-testid": p,
						onBlur: d,
						onKeyDown: (e) => {
							e.key === "Escape" && b && (e.preventDefault(), e.stopPropagation(), x(!1));
						}
					}), /* @__PURE__ */ P("button", {
						type: "button",
						className: V["toggle-button"],
						onClick: () => x(!b),
						tabIndex: -1,
						"aria-hidden": "true",
						disabled: c,
						children: /* @__PURE__ */ P($e, {})
					})]
				}), y.length > 0 && /* @__PURE__ */ P(we, {
					className: V.listbox,
					"aria-labelledby": a ? `${g}-label` : void 0,
					portal: !1,
					fixed: !0,
					sameWidth: !0,
					gutter: 4,
					autoFocusOnShow: !1,
					children: y.map(({ label: n, value: r }) => /* @__PURE__ */ F(Ce, {
						className: V.item,
						onClick: () => {
							t(r), x(!1);
						},
						children: [/* @__PURE__ */ P("span", {
							className: V["item-text"],
							children: n
						}), String(r) === String(e) && /* @__PURE__ */ P("span", {
							className: V["item-indicator"],
							children: /* @__PURE__ */ P(et, {})
						})]
					}, r))
				})]
			}),
			u && /* @__PURE__ */ P(Ee, {
				id: _,
				error: l,
				sx: { mt: 0 },
				children: u
			})
		]
	});
});
H.displayName = "Autocomplete";
//#endregion
//#region src/components/Box/Box.ts
var nt = d, rt = {
	breadcrumb: "_breadcrumb_1ge7e_1",
	"breadcrumb-item": "_breadcrumb-item_1ge7e_11"
}, it = ({ breadcrumbs: e, onBreadcrumbClick: t }) => /* @__PURE__ */ P(d, {
	className: rt.breadcrumb,
	children: e.map((n, r) => /* @__PURE__ */ F(d, {
		onClick: r < e.length - 1 ? () => t(n.id, r) : void 0,
		className: rt["breadcrumb-item"],
		children: [/* @__PURE__ */ P(j, {
			variant: "body2",
			children: n.name
		}), /* @__PURE__ */ P(d, { children: r < e.length - 1 && /* @__PURE__ */ P(j, {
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
}({}), U = /* @__PURE__ */ function(e) {
	return e.small = "small", e.medium = "medium", e.large = "large", e;
}({}), W = n(({ category: e = "primary", className: t, height: n = "large", ...r }, i) => {
	let a = "contained";
	return e === "outlined" && (a = "outlined"), e === "text" && (a = "text"), /* @__PURE__ */ P(f, {
		...r,
		variant: r.variant ?? a,
		disableRipple: r.disableRipple ?? e === "text",
		ref: i,
		className: I(at[`button-${e}`], at[`button-${n}`], at.button, t)
	});
});
W.displayName = "Button";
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
		/* @__PURE__ */ P(m, {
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
}, G = ({ variant: e = "body1", bold: t = !1, state: n, children: r, ...i }) => {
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
}, mt = n(({ id: e, label: t, value: n, className: i, ...a }, o) => {
	let s = r(), c = e ?? s;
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
				children: /* @__PURE__ */ P(G, {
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
				className: [pt.input, i].filter(Boolean).join(" ")
			}),
			/* @__PURE__ */ P(G, {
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
		]].map((e, t) => /* @__PURE__ */ P(d, {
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
	return t ? /* @__PURE__ */ P(d, {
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
var K = {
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
}, q = (...e) => (t) => e.forEach((e) => e?.(t)), yt = ({ activeRowIndex: e, "aria-label": n, columns: r, emptyTableMessage: i = "No data available", getRowId: o, getRowProps: c, isLoading: l = !1, onActiveRowChange: u, onPageChange: f, onRowHover: p, pageStatusLabel: m, pagination: h, selectedPage: g = 0, selectedRows: _, title: v }) => {
	let y = s(null), b = s(e), x = s(null), S = h?.entries || [], C = h?.limit ? Math.ceil(h.totalCount / h.limit) : 1, w = e !== void 0, T = n ?? v, ee = e != null && e >= 0 && e < S.length ? e : 0, E = e == null ? void 0 : S[e], D = E && e != null ? o?.(E, e) : void 0;
	a(() => {
		let t = b.current !== e;
		if (l || (b.current = e, e == null)) return;
		let n = y.current, r = n?.tBodies[0]?.rows[e];
		if (!n || !r) return;
		let i = document.activeElement, a = !i || i === document.body;
		(i && n.contains(i) && !r.contains(i) || a && t) && (r.focus({ preventScroll: !0 }), r.scrollIntoView({ block: "nearest" }));
	}, [
		e,
		D,
		l
	]);
	let O = m !== void 0 && /* @__PURE__ */ P(d, {
		"aria-live": "polite",
		sx: Oe,
		"data-testid": "data-table-page-status",
		children: m
	});
	if (l) return /* @__PURE__ */ F(N, { children: [O, /* @__PURE__ */ P(_t, {})] });
	if (h?.totalCount === 0) return /* @__PURE__ */ F(N, { children: [O, /* @__PURE__ */ P(vt, {
		isVisible: !0,
		message: i
	})] });
	let te = (e, t) => e.render ? /* @__PURE__ */ P("div", {
		className: K["cell-content"],
		children: e.render(t[e.name], t)
	}) : /* @__PURE__ */ P(j, {
		variant: "body2",
		sx: { color: "text.secondary" },
		children: String(t[e.name])
	}), k = (e) => e === "end" ? "right" : e === "center" ? "center" : "left";
	return /* @__PURE__ */ F(N, { children: [O, /* @__PURE__ */ P(d, {
		className: K.container,
		children: /* @__PURE__ */ F(d, {
			className: K.table,
			children: [
				v && /* @__PURE__ */ P(j, {
					className: K.title,
					children: v
				}),
				/* @__PURE__ */ P(fe, {
					component: ie,
					elevation: 0,
					className: K["table-container"],
					tabIndex: w ? void 0 : 0,
					role: "region",
					"aria-label": T ? `${T} table` : "Data table",
					children: /* @__PURE__ */ F(le, {
						ref: y,
						"aria-label": T ?? "data table",
						size: "medium",
						children: [/* @__PURE__ */ P(pe, { children: /* @__PURE__ */ P(me, { children: r.map((e, t) => /* @__PURE__ */ P(de, {
							align: k(e.justify),
							className: K["header-cell"],
							sortDirection: e.onSort ? e.sortDirection ?? !1 : !1,
							children: /* @__PURE__ */ P(d, {
								className: K["header-item"],
								children: e.onSort ? /* @__PURE__ */ P(he, {
									component: "button",
									type: "button",
									active: !!e.sortDirection,
									direction: e.sortDirection ?? "asc",
									onClick: e.onSort,
									className: K["sort-button"],
									"data-testid": `data-table-sort-${String(e.name)}-button`,
									children: e.header
								}) : /* @__PURE__ */ F(N, { children: [e.header, e.icon] })
							})
						}, t)) }) }), /* @__PURE__ */ P(ue, { children: S.map((n, i) => {
							let a = o?.(n, i), s = !!_?.includes(a ?? n.id), l = i === e, { className: f, onClick: m, onFocus: h, onMouseLeave: g, onMouseOver: v, onPointerDown: y, ...b } = c?.(n, i, {
								isActive: l,
								isSelected: s
							}) ?? {}, S = i === ee, C = (e, t) => e === "status" && t.status?.toLowerCase() || "default";
							return /* @__PURE__ */ t(me, {
								...b,
								key: a ?? i,
								tabIndex: w ? S ? 0 : -1 : void 0,
								"aria-current": l ? "true" : void 0,
								onPointerDown: q(y, () => {
									x.current = null;
								}),
								onFocus: q(h, (e) => {
									e.target === e.currentTarget && (x.current = i, u?.(i));
								}),
								onClick: q(m, () => {
									let e = x.current === i;
									x.current = null, e || u?.(i);
								}),
								onMouseOver: q(v, () => p?.(n)),
								onMouseLeave: q(g, () => p?.(void 0)),
								className: I(K["table-row"], f, {
									[K["table-row-selected"]]: s,
									[K["table-row-current"]]: l
								})
							}, r.map((e, t) => /* @__PURE__ */ P(de, {
								align: k(e.justify),
								children: /* @__PURE__ */ P(d, {
									className: K[`body-item-${C(e.name, n)}`],
									children: te(e, n)
								})
							}, t)));
						}) })]
					})
				}),
				C > 1 && /* @__PURE__ */ P(ht, {
					onPageChange: f,
					selectedPage: g,
					pageCount: C
				})
			]
		})
	})] });
}, J = {
	drawer: "_drawer_jr4qi_1",
	drawerHeader: "_drawerHeader_jr4qi_18",
	title: "_title_jr4qi_24",
	closeButton: "_closeButton_jr4qi_29",
	drawerContent: "_drawerContent_jr4qi_34",
	drawerFooter: "_drawerFooter_jr4qi_40",
	drawerLayout: "_drawerLayout_jr4qi_55"
}, bt = ({ isOpen: e, headerTitle: t, onClose: n, onSave: r, saveLabel: i, children: a, onCancel: o, cancelLabel: s }) => /* @__PURE__ */ P(w, {
	anchor: "right",
	open: e,
	onClose: n,
	classes: { paper: J.drawer },
	children: /* @__PURE__ */ F(A, {
		direction: "column",
		className: J.drawerLayout,
		children: [
			/* @__PURE__ */ F(A, {
				direction: "row",
				sx: {
					justifyContent: "space-between",
					alignItems: "center"
				},
				className: J.drawerHeader,
				children: [/* @__PURE__ */ P(j, {
					variant: "h6",
					className: J.title,
					children: t
				}), /* @__PURE__ */ P(D, {
					size: "small",
					"aria-label": "Close drawer",
					onClick: n,
					className: J.closeButton,
					children: /* @__PURE__ */ P(je, { fontSize: "small" })
				})]
			}),
			/* @__PURE__ */ P(d, {
				className: J.drawerContent,
				children: a
			}),
			/* @__PURE__ */ F(A, {
				direction: {
					xs: "column",
					sm: "row"
				},
				spacing: 1,
				sx: { justifyContent: "flex-end" },
				className: J.drawerFooter,
				children: [o && /* @__PURE__ */ P(W, {
					category: ot.outlined,
					height: U.small,
					onClick: o,
					children: s || "Cancel"
				}), /* @__PURE__ */ P(W, {
					height: U.small,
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
	let c = s(null);
	return /* @__PURE__ */ P("form", {
		ref: c,
		onSubmit: (e) => {
			e.preventDefault(), a && a(e);
		},
		onKeyDown: (e) => {
			let t = c.current, r = e.key === "Enter" && (e.metaKey || e.ctrlKey), i = e.nativeEvent.isComposing || e.keyCode === 229;
			o && r && !i && !e.repeat && !n && a && t && e.target instanceof Node && t.contains(e.target) && (e.preventDefault(), e.stopPropagation(), t.requestSubmit());
		},
		style: {
			width: "100%",
			minWidth: 0
		},
		children: /* @__PURE__ */ F(d, { children: [/* @__PURE__ */ P(d, {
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
				children: [r ? /* @__PURE__ */ P(W, {
					height: U.medium,
					category: ot.secondary,
					onClick: r,
					children: i || "Cancel"
				}) : null, /* @__PURE__ */ P(d, { children: /* @__PURE__ */ P(W, {
					type: "submit",
					height: U.medium,
					disabled: n,
					children: t ?? "Save"
				}) })]
			})
		})] })
	});
}
//#endregion
//#region src/components/IconButton/IconButton.ts
var St = D, Ct = O, Y = {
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
	className: I(Y.kbd, Y[t], Y[n]),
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
			style: Oe,
			children: t
		})]
	});
}
//#endregion
//#region src/components/Kbd/KbdShortcut.tsx
var Et = (e, t) => e.keys.map((e) => e.label).join(e.kind === "sequence" ? ` ${t} ` : " ");
function Dt({ shortcuts: t, isMac: n, thenLabel: r, orLabel: i, size: a = "medium", tone: o = "default", "data-testid": s }) {
	let c = (e, t) => /* @__PURE__ */ P(G, {
		component: "span",
		variant: "caption",
		className: I(Y.separator, Y[t]),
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
			className: Y["combo-mac"],
			children: i
		}) : i;
	}, u = t.map((e) => Et(e, r)).join(` ${i} `);
	return /* @__PURE__ */ F("span", {
		className: Y.shortcut,
		"data-testid": s,
		children: [/* @__PURE__ */ P("span", {
			"aria-hidden": !0,
			className: Y.shortcut,
			children: t.map((t, n) => /* @__PURE__ */ F(e.Fragment, { children: [n > 0 && c("/", "alternative-separator"), l(t)] }, n))
		}), /* @__PURE__ */ P("span", {
			style: Oe,
			children: u
		})]
	});
}
//#endregion
//#region src/components/Link/Link.tsx
var Ot = ({ children: e, sx: t, ...n }) => /* @__PURE__ */ P(k, {
	...n,
	sx: [{
		fontSize: "12px",
		overflowWrap: "anywhere"
	}, ...Array.isArray(t) ? t : [t]],
	underline: n.underline ?? "hover",
	color: n.color ?? "primary",
	children: e
}), X = {
	menu: "_menu_k6frm_1",
	"menu-container": "_menu-container_k6frm_5",
	"menu-item": "_menu-item_k6frm_12"
}, kt = ({ anchorEl: e, children: t, menuItems: n, onClose: r, ...i }) => /* @__PURE__ */ P(ne, {
	...i,
	open: !!e,
	className: X.menu,
	anchorEl: e,
	onClose: r,
	children: /* @__PURE__ */ F(d, {
		className: X["menu-container"],
		children: [n?.map((e, t) => /* @__PURE__ */ P(re, {
			className: X["menu-item"],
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
}, At = { color: (e) => e.palette.mode === "dark" ? e.palette.text.primary : e.palette.common.black };
function jt({ open: e, onClose: t, children: n, title: r, maxWidth: i = "420px", actions: a, "data-testid": o }) {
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
	return /* @__PURE__ */ F(v, {
		open: e,
		onClose: t,
		slotProps: { paper: s },
		children: [
			/* @__PURE__ */ P(S, {
				className: Z["modal-title"],
				sx: At,
				children: r
			}),
			/* @__PURE__ */ P(b, { children: /* @__PURE__ */ P(d, {
				className: Z["modal-content"],
				sx: At,
				children: n
			}) }),
			a && /* @__PURE__ */ P(y, {
				className: Z["modal-actions"],
				children: a
			})
		]
	});
}
var Mt = {
	radioLabel: "_radioLabel_14kp5_1",
	radio: "_radio_14kp5_1"
}, Nt = ({ label: e, name: t, checked: n, onChange: r }) => /* @__PURE__ */ F("label", {
	className: Mt.radioLabel,
	children: [/* @__PURE__ */ P(ae, {
		name: t,
		size: "small",
		className: Mt.radio,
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
}, Pt = ({ size: e = "medium" }) => /* @__PURE__ */ F("div", {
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
function Ft({ open: e, title: t, message: n, severity: r = "info", onClose: i, autoHideDuration: a = 3e3, "data-testid": o }) {
	return /* @__PURE__ */ P(ce, {
		open: e,
		autoHideDuration: a,
		onClose: i,
		anchorOrigin: {
			vertical: "bottom",
			horizontal: "right"
		},
		className: $.ToastViewport,
		children: /* @__PURE__ */ F(l, {
			severity: r,
			className: $.ToastRoot,
			"data-testid": o,
			action: /* @__PURE__ */ P(D, {
				size: "small",
				"aria-label": "close",
				color: "inherit",
				onClick: i,
				className: $.ToastClose,
				children: /* @__PURE__ */ P(je, { fontSize: "small" })
			}),
			children: [t && /* @__PURE__ */ P(u, {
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
var It = ve, Lt = ge, Rt = v, zt = S, Bt = b, Vt = x, Ht = y, Ut = re, Wt = C, Gt = l, Kt = T, qt = ee, Jt = te, Yt = ie, Xt = h, Zt = p, Qt = ae, $t = oe, en = g, tn = m, nn = se, rn = ({ name: e, control: t, required: n, rules: r, options: i = [], withObjectValue: a = !0, label: o, fieldTitle: s, helperText: c, error: l, onBlur: u, ...d }) => {
	let { field: f, fieldState: { error: p } } = L({
		name: e,
		control: t,
		rules: {
			required: n && "This field is required",
			...r
		}
	});
	return /* @__PURE__ */ P(H, {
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
}, an = ({ name: e, control: t, required: n, fieldTitle: i, existingFileName: a, rules: o, id: s, inputRef: c, onChange: l, onBlur: u, ...d }) => {
	let f = r(), p = s ?? f, { field: m, fieldState: { error: h } } = L({
		name: e,
		control: t,
		rules: {
			required: n && !a && "This field is required",
			...o
		}
	}), g = Ue(m.ref, c), _ = m.value?.name ?? a;
	return /* @__PURE__ */ F(A, {
		direction: "column",
		sx: {
			alignItems: "flex-start",
			width: "100%",
			minWidth: 0,
			overflowWrap: "anywhere"
		},
		children: [
			i && /* @__PURE__ */ P(j, {
				component: "label",
				htmlFor: p,
				sx: {
					color: "text.secondary",
					fontSize: "14px",
					fontWeight: 700,
					mb: "8px",
					mt: "4px"
				},
				children: i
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
}, on = ({ name: e, control: t, fieldTitle: n, options: r, onValueChange: i }) => /* @__PURE__ */ P(He, {
	name: e,
	control: t,
	render: ({ field: { onChange: e, value: t } }) => /* @__PURE__ */ F(d, {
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
		}), /* @__PURE__ */ P(T, {
			sx: { width: "100%" },
			children: /* @__PURE__ */ P(oe, {
				value: t,
				onChange: (t) => {
					e(t.target.value), i?.(t.target.value);
				},
				children: r.map((e) => /* @__PURE__ */ P(ee, {
					value: e.value,
					control: /* @__PURE__ */ P(ae, {}),
					label: e.label,
					sx: { marginBottom: "8px" }
				}, e.value))
			})
		})]
	})
}), sn = ({ control: e, name: t, fieldTitle: n, placeholder: i, required: a, options: o, helperText: s, rules: c, id: l, inputRef: u, onBlur: d, disabled: f, error: p, ...m }) => {
	let h = r(), g = l ?? h, _ = n ?? i, { field: v, fieldState: { error: y } } = L({
		name: t,
		control: e,
		rules: {
			required: a && "This field is required",
			...c
		}
	}), b = Ue(v.ref, u), x = y?.message ?? s;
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
		}), /* @__PURE__ */ F(T, {
			fullWidth: !0,
			required: a,
			disabled: f,
			error: !!y || p,
			children: [/* @__PURE__ */ P(se, {
				displayEmpty: !0,
				renderValue: v.value ? void 0 : () => i ?? "Select...",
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
				children: o.map((e) => /* @__PURE__ */ P(re, {
					value: e.value,
					children: e.label
				}, e.value))
			}), x && /* @__PURE__ */ P(E, {
				id: `${g}-helper-text`,
				children: x
			})]
		})]
	});
}, cn = {
	container: "_container_1x4tm_1",
	title: "_title_1x4tm_8"
}, ln = ({ control: e, fieldTitle: t, name: n, required: i, rules: a, id: o, inputRef: s, onChange: c, onBlur: l, error: u, helperText: f, slotProps: p, ...m }) => {
	let h = r(), g = o ?? h, { field: _, fieldState: { error: v } } = L({
		name: n,
		control: e,
		rules: {
			required: i && "This field is required",
			...a
		}
	}), y = Ue(_.ref, s), b = v?.message ?? f;
	return /* @__PURE__ */ F(d, {
		className: cn.container,
		children: [t && /* @__PURE__ */ P(j, {
			component: "label",
			htmlFor: g,
			className: cn.title,
			variant: "body2",
			children: t
		}), /* @__PURE__ */ P(ge, {
			fullWidth: !0,
			variant: "outlined",
			size: "medium",
			...m,
			id: g,
			name: _.name,
			inputRef: y,
			value: _.value ?? "",
			required: i,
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
}, un = (e) => /* @__PURE__ */ P(ln, {
	multiline: !0,
	rows: 4,
	sx: { "& .MuiInputBase-root": { minHeight: "100px" } },
	...e
});
//#endregion
export { Qe as Accordion, Me as AddIcon, Gt as Alert, H as Autocomplete, rn as AutocompleteController, nt as Box, Xe as BoxBridgeThemeProvider, it as Breadcrumb, W as Button, ot as ButtonCategory, U as ButtonHeight, Zt as Card, ut as Checkbox, Xt as Chip, en as CircularProgress, Ne as ClearIcon, Ae as CloseIcon, mt as ColorField, yt as DataTable, Pe as DeleteIcon, Fe as DeleteOutlineIcon, Rt as Dialog, Ht as DialogActions, Bt as DialogContent, Vt as DialogContentText, zt as DialogTitle, Wt as Divider, bt as Drawer, Ie as EditIcon, vt as EmptyContent, an as FileInputController, xt as Form, Kt as FormControl, qt as FormControlLabel, ct as Icon, St as IconButton, st as IconKey, Ct as InputAdornment, Jt as InputLabel, Tt as Kbd, Dt as KbdShortcut, Ot as Link, _t as LoadingContent, kt as Menu, Le as MenuIcon, Ut as MenuItem, jt as Modal, Re as MoreHorizIcon, tn as MuiCheckbox, Yt as Paper, Qt as Radio, Nt as RadioButton, $t as RadioGroup, on as RadioGroupController, ze as SearchIcon, nn as Select, sn as SelectController, Be as SendIcon, Ve as SmartToyIcon, Pt as Spinner, dt as Stack, un as TextAreaController, Lt as TextField, ln as TextInputController, Ft as Toast, It as Tooltip, G as Typography, z as deepMerge, R as defaultTheme, Ze as themePresets };
