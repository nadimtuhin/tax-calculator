<template>
  <section class="fc">
    <div class="wrap" v-if="r">
      <header>
        <p class="eyebrow">Where the money goes · sample figures</p>
        <h1>{{ n(r.income_summary.gross_income_bdt) }} earned, <span>{{ n(r.total_tax_bdt) }} taxed</span></h1>
        <div class="tabs"><button v-for="y in YEARS" :key="y.id" :class="{ on: form.year === y.id }" @click="form.year = y.id">{{ y.label }}</button></div>
      </header>
      <div class="grid">
        <div class="controls">
          <label>Monthly gross <output>{{ n(form.monthlyGross) }}</output><input type="range" min="30000" max="600000" step="5000" v-model.number="form.monthlyGross" /></label>
          <label>Investment / year <output>{{ n(form.investments) }}</output><input type="range" min="0" max="1000000" step="10000" v-model.number="form.investments" /></label>
          <label>TDS paid <output>{{ n(form.tds) }}</output><input type="range" min="0" max="300000" step="1000" v-model.number="form.tds" /></label>
          <div class="pay"><span>Payable after rebate and TDS</span><b>{{ n(r.payable_tax_bdt) }}</b></div>
          <router-link to="/referrals" class="lawyer">Ask a lawyer</router-link>
        </div>
        <svg :viewBox="`0 0 ${W} ${H}`" role="img" aria-label="Flow of income into exempt amount and tax bands">
          <defs><linearGradient v-for="(c, i) in grads" :key="i" :id="'g' + i" x1="0" y1="0" x2="0" y2="1"><stop offset="0" :stop-color="c[0]" stop-opacity=".55" /><stop offset="1" :stop-color="c[1]" stop-opacity=".85" /></linearGradient></defs>
          <path v-for="p in ribbons" :key="p.id" :d="p.d" :fill="'url(#g' + p.g + ')'" />
          <rect v-for="nd in nodes" :key="nd.id" :x="nd.x" :y="nd.y" :width="Math.max(nd.w, 2)" height="26" rx="5" :fill="nd.c" />
          <g v-for="t in labels" :key="t.id" :transform="`translate(${t.x},${t.y})`"><text :text-anchor="t.a" class="l1">{{ t.l1 }}</text><text :text-anchor="t.a" y="15" class="l2">{{ t.l2 }}</text></g>
        </svg>
      </div>
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useIdeaCalc, YEARS } from '../ideas/useIdeaCalc.js'
const W = 360, H = 560, GAP = 6, NH = 26, Y1 = 40, Y2 = 200, Y3 = 400
const cols = ['#c7d2fe', '#a5b4fc', '#6ee7b7', '#fcd34d', '#fb923c', '#f43f5e']
const grads = [['#c7d2fe', '#a5b4fc'], ['#a5b4fc', '#6ee7b7'], ['#6ee7b7', '#fcd34d'], ['#fcd34d', '#fb923c'], ['#fb923c', '#f43f5e'], ['#f43f5e', '#be123c'], ['#94a3b8', '#cbd5e1']]
const ribbon = (x0, w0, y0, x1, w1, y1) => { const m = (y0 + y1) / 2; return `M${x0},${y0} C${x0},${m} ${x1},${m} ${x1},${y1} L${x1 + w1},${y1} C${x1 + w1},${m} ${x0 + w0},${m} ${x0 + w0},${y0} Z` }
export default {
  name: 'FlowChart',
  setup() {
    const c = useIdeaCalc({ monthlyGross: 150000, investments: 200000 })
    const n = (v) => '৳' + Math.round(v || 0).toLocaleString('en-BD')
    const geo = computed(() => {
      const r = c.result.value; if (!r) return { nodes: [], ribbons: [], labels: [] }
      const g = r.income_summary.gross_income_bdt || 1, ex = r.income_summary.exemptions_bdt.total, tx = r.taxable_income_bdt
      const nodes = [{ id: 'g', x: 0, y: Y1, w: W, c: '#312e81' }], ribbons = [], labels = [{ id: 'lg', x: 0, y: Y1 - 22, a: 'start', l1: 'Gross income', l2: n(g) }]
      const s2 = (W - GAP) / g, exW = ex * s2, txW = tx * s2, txX = exW + GAP
      if (ex > 0) { nodes.push({ id: 'ex', x: 0, y: Y2, w: exW, c: '#94a3b8' }); ribbons.push({ id: 'rex', g: 6, d: ribbon(0, (ex / g) * W, Y1 + NH, 0, exW, Y2) }); labels.push({ id: 'lex', x: 0, y: Y2 + NH + 18, a: 'start', l1: 'Exempt', l2: n(ex) }) }
      nodes.push({ id: 'tx', x: txX, y: Y2, w: txW, c: '#4338ca' }); ribbons.push({ id: 'rtx', g: 0, d: ribbon((ex / g) * W, (tx / g) * W, Y1 + NH, txX, txW, Y2) })
      labels.push({ id: 'ltx', x: W, y: Y2 - 44, a: 'end', l1: 'Taxable', l2: n(tx) })
      const sl = r.slab_breakdown.filter((s) => s.taxable_amount_bdt > 0), s3 = (W - GAP * (sl.length - 1)) / (tx || 1)
      let src = txX, x = 0
      sl.forEach((s, i) => {
        const w = s.taxable_amount_bdt * s3, sw = s.taxable_amount_bdt * s2, ci = Math.min(r.slab_breakdown.indexOf(s), 5)
        nodes.push({ id: 's' + i, x, y: Y3, w, c: cols[ci] }); ribbons.push({ id: 'rs' + i, g: Math.min(ci, 5), d: ribbon(src, sw, Y2 + NH, x, w, Y3) })
        labels.push({ id: 'ls' + i, x: sl.length > 3 && i % 2 ? x + w : x, y: Y3 + NH + 18 + (sl.length > 3 && i % 2 ? 40 : 0), a: sl.length > 3 && i % 2 ? 'end' : 'start', l1: s.rate_percent + '% band', l2: s.rate_percent ? 'tax ' + n(s.tax_bdt) : 'tax-free' })
        src += sw; x += w + GAP
      })
      return { nodes, ribbons, labels }
    })
    return { ...c, r: c.result, W, H, grads, n, YEARS, nodes: computed(() => geo.value.nodes), ribbons: computed(() => geo.value.ribbons), labels: computed(() => geo.value.labels) }
  }
}
</script>

<style scoped>
.fc { background: radial-gradient(1200px 500px at 70% -10%, #e0e7ff 0%, transparent 60%), #fafaf7; min-height: 90vh; padding: 40px 20px 64px; font-family: Inter, -apple-system, "Segoe UI", sans-serif; color: #1e1b4b; }
.wrap { max-width: 980px; margin: 0 auto; }
.eyebrow { font-size: 12px; text-transform: uppercase; letter-spacing: .12em; color: #6366f1; font-weight: 600; }
h1 { font-size: clamp(1.7rem, 4.4vw, 2.9rem); letter-spacing: -.025em; font-weight: 700; margin: 10px 0 18px; color: #1e1b4b; } h1 span { color: #be123c; }
.tabs { display: inline-flex; background: #eceafe; border-radius: 999px; padding: 4px; } .tabs button { border: 0; background: transparent; padding: 8px 18px; border-radius: 999px; font-weight: 600; color: #4338ca; cursor: pointer; } .tabs .on { background: #312e81; color: #fff; }
.grid { display: grid; grid-template-columns: 300px 1fr; gap: 40px; margin-top: 32px; align-items: start; }
.controls label { display: block; font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: #6366f1; margin-bottom: 22px; } .controls output { float: right; color: #1e1b4b; font-size: 14px; text-transform: none; letter-spacing: 0; font-variant-numeric: tabular-nums; }
.controls input[type=range] { width: 100%; margin-top: 10px; accent-color: #4338ca; }
.pay { background: #312e81; color: #fff; border-radius: 18px; padding: 18px 20px; margin-top: 8px; } .pay span { font-size: 12px; color: #c7d2fe; display: block; } .pay b { font-size: 2rem; letter-spacing: -.02em; font-variant-numeric: tabular-nums; }
.lawyer { display: inline-block; margin-top: 18px; font-weight: 600; color: #4338ca; }
svg { width: 100%; max-width: 520px; justify-self: center; height: auto; overflow: visible; } .l1 { font-size: 12px; font-weight: 700; fill: #1e1b4b; } .l2 { font-size: 11px; fill: #6366f1; font-variant-numeric: tabular-nums; }
@media (max-width: 760px) { .grid { grid-template-columns: 1fr; gap: 24px; } }
</style>
