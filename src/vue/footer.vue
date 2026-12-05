<template>
	<footer class="mb-4">
		<div class="row small">
			<div class="col flex-grow-1" style="flex-basis: max-content;">
				<i18n-t keypath="footer.info" scope="global">
					<template #readme>
						<a :href="getReadmeUrl(locale)" target="_blank">README</a>
					</template>
				</i18n-t>
			</div>
			<div class="col-auto text-end">Copyright © 2023-2026 Mu-Tsun Tsai</div>
		</div>
		<div class="text-center mt-3">
			<a href="https://www.buymeacoffee.com/mutsuntsai" target="_blank">
				<!-- crossorigin is required under COEP: require-corp -->
				<img
					crossorigin="anonymous"
					width="235"
					height="50"
					src="https://img.buymeacoffee.com/button-api/?text=Buy me a coffee&emoji=☕&slug=mutsuntsai&button_colour=6f431f&font_colour=ffffff&font_family=Lato&outline_colour=ffffff&coffee_colour=FFDD00"
				>
			</a>
		</div>
	</footer>
</template>

<script setup lang="ts">
	import { useI18n } from "vue-i18n";

	import { getReadmeUrl } from "app/i18n";

	const { locale } = useI18n();
</script>
