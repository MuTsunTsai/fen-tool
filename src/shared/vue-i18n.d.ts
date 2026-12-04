import type en from "../locale/en.json";

type Locale = typeof en;

declare module "vue-i18n" {
	// Type-check the message keys used in `$t` and `t`
	// against the English locale.
	export interface DefineLocaleMessage extends Locale {}
}
