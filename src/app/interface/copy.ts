import { env } from "app/meta/env";
import { alert } from "app/meta/dialogs";
import { t } from "app/i18n";

export async function copyImage(factory: () => Promise<Blob>): Promise<void> {
	if(env.canCopyImg) {
		const blob = await factory();
		return navigator.clipboard.write([
			// Directly using `Promise<Blob>` is supported only for Chrome 97+,
			// so we await for the blob first and then use it.
			new ClipboardItem({ "image/png": blob }),
		]);
	} else {
		alert(t("message.copyImageDisabled"));
		throw new Error();
	}
}

export async function readText(): Promise<string> {
	if(env.canPaste) {
		return await navigator.clipboard.readText();
	} else {
		alert(t("message.pasteDisabled"));
		throw new Error();
	}
}
