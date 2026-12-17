<template>
	<div class="nav-slider-component">
		<div class="nav-slider">
			<div class="nav-slider-wrapper" role="tablist" :aria-label="ariaLabel">
				<button
					v-for="(item, index) in navItems"
					:key="item.id"
					:ref="(el) => setTabRef(el, index)"
					type="button"
					role="tab"
					:id="`${prefix}tab-${item.id}`"
					:aria-selected="String(modelValue === item.id)"
					:aria-controls="`${prefix}panel-${item.id}`"
					:tabindex="modelValue === item.id || (!hasActiveMatch && index === 0) ? 0 : -1"
					:class="['nav-item', { active: modelValue === item.id }]"
					@click="selectTab(item.id)"
					@keydown="handleKeydown($event, index)"
				>
					{{ item.name }}
				</button>
			</div>
		</div>
	</div>
</template>

<script setup>
import { computed, nextTick, onBeforeUpdate, ref } from "vue";

const props = defineProps({
	modelValue: {
		type: String,
		required: true,
	},
	navItems: {
		type: Array,
		default: () => [],
	},
	ariaLabel: {
		type: String,
		default: "Sections",
	},
	idPrefix: {
		type: String,
		default: "",
	},
});

const emit = defineEmits(["update:modelValue"]);

const prefix = computed(() => (props.idPrefix ? `${props.idPrefix}-` : ""));

const hasActiveMatch = computed(() => props.navItems.some((item) => item.id === props.modelValue));

const tabRefs = ref([]);

onBeforeUpdate(() => {
	tabRefs.value = [];
});

const setTabRef = (el, index) => {
	if (el) {
		tabRefs.value[index] = el;
	}
};

const selectTab = (id) => {
	emit("update:modelValue", id);
};

const handleKeydown = async (event, currentIndex) => {
	const count = props.navItems.length;
	if (count === 0) return;

	let nextIndex = null;

	switch (event.key) {
		case "ArrowRight":
		case "ArrowDown":
			nextIndex = (currentIndex + 1) % count;
			break;
		case "ArrowLeft":
		case "ArrowUp":
			nextIndex = (currentIndex - 1 + count) % count;
			break;
		case "Home":
			nextIndex = 0;
			break;
		case "End":
			nextIndex = count - 1;
			break;
		default:
			return;
	}

	event.preventDefault();
	const nextItem = props.navItems[nextIndex];
	if (!nextItem) return;

	selectTab(nextItem.id);
	await nextTick();
	tabRefs.value[nextIndex]?.focus();
};
</script>

<style scoped>
.nav-slider {
	display: flex;
	flex-wrap: nowrap;
	overflow-x: auto;
	gap: 0.5rem;
	padding: 0.5rem;
	background-color: transparent;
	position: relative;
	z-index: 10;
	-webkit-overflow-scrolling: touch;
}
.nav-slider-wrapper {
	background-color: var(--text-lighter);
	border-radius: 9999px;
	display: flex;
	flex-direction: row;
	margin-inline: auto;
}
.nav-item {
	margin: 0.5rem 0.7rem;
	padding: 0.75rem 1.5rem;
	min-height: 44px;
	border-radius: 9999px;
	cursor: pointer;
	transition:
		background-color 0.3s ease,
		color 0.3s ease,
		box-shadow 0.3s ease;
	border: 0;
	color: var(--background-color);
	white-space: nowrap;
	background-color: var(--text-lighter);
	font-size: 1rem;
	font-weight: 600;
}
.nav-item:hover {
	background-color: var(--text-color);
}
.nav-item.active {
	background-color: var(--background-color);
	color: var(--text-color);
	box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
}

@media (max-width: 500px) {
	.nav-slider {
		padding: 0.75rem;
		background-color: var(--background-color);
	}
	.nav-slider-wrapper {
		flex-direction: column;
		border-radius: 1rem;
		padding: 0.5rem;
		width: 100%;
	}
	.nav-item {
		margin: 0.25rem 0;
		width: 100%;
		white-space: normal;
	}
}
</style>
