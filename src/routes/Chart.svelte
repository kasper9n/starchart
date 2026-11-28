<script lang="ts">
	import type { Chart } from './chart.svelte.ts'
	import Label from './Label.svelte'
	import { ColorType } from 'lightweight-charts'

	interface Props {
		chart: Chart
		screenshot_mode?: boolean
	}

	let { chart = $bindable(), screenshot_mode = false }: Props = $props()

	chart.instance.applyOptions({
		layout: {
			background: { type: ColorType.Solid, color: 'transparent' },
			textColor: '#FFFFFF',
		},
		grid: {
			vertLines: {
				visible: false,
			},
			horzLines: {
				visible: false,
			},
		},
		rightPriceScale: {
			scaleMargins: {
				top: 0.05,
				bottom: 0,
			},
		},
		handleScale: {
			mouseWheel: false,
			axisPressedMouseMove: {
				time: true,
				price: false,
			},
		},
		timeScale: {
			fixRightEdge: true,
			fixLeftEdge: true,
			shiftVisibleRangeOnNewBar: true,
		},
		crosshair: {
			mode: 1,
			horzLine: {
				visible: false,
				labelVisible: false,
			},
		},
		localization: {
			dateFormat: 'yyyy MMM dd',
		},
	})
</script>

<div class="labels">
	{#each chart.lines as line, i (line.name)}
		<Label
			bind:line={chart.lines[i]}
			{screenshot_mode}
			on_delete={() => {
				chart.deleteLine(line)
				chart.save()
			}}
		/>
	{/each}
</div>

<svelte:window onresize={() => chart.resetZoom()} />

<style lang="sass">
.labels
	text-align: center
	display: flex
	flex-wrap: wrap
	justify-content: center
	gap: 8px
	padding-bottom: 14px
</style>
