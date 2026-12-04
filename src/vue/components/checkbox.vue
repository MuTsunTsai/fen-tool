<template>
	<div class="form-check">
		<input
			:id="id"
			type="checkbox"
			class="form-check-input"
			:checked="modelValue"
			:disabled="disabled"
			@change="$emit('update:modelValue', !modelValue); $emit('change')"
		>
		<label class="form-check-label" :for="id">
			<slot/>
		</label>
	</div>
</template>

<script setup lang="ts">
	import { getCurrentInstance } from "vue";

	defineProps<{
		modelValue: boolean;
		disabled?: boolean;
	}>();
	defineEmits(["update:modelValue", "change"]);

	const id = "chk" + getCurrentInstance()!.uid;
</script>
