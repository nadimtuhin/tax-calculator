<template>
  <section class="sn">
    <div class="col" v-if="r">
      <p class="eyebrow">Bangladesh income tax · salaried · <em>sample figures</em></p>
      <p class="sentence">
        For
        <select v-model="form.year" class="ink" aria-label="Fiscal year"><option v-for="y in YEARS" :key="y.id" :value="y.id">{{ y.label }}</option></select>,
        earning <span class="nw"><span class="cur">৳</span><input class="ink" type="number" aria-label="Monthly gross salary" :style="{ width: w(form.monthlyGross) }" v-model.number="form.monthlyGross" /></span>
        a month and investing <span class="nw"><span class="cur">৳</span><input class="ink" type="number" aria-label="Annual investment" :style="{ width: w(form.investments) }" v-model.number="form.investments" /></span>
        a year, with <span class="nw"><span class="cur">৳</span><input class="ink" type="number" aria-label="Tax paid at source" :style="{ width: w(form.tds) }" v-model.number="form.tds" /></span> already paid at source,
        you owe <mark>৳{{ n(r.payable_tax_bdt) }}</mark><span v-if="!r.payable_tax_bdt && r.excess_tds_bdt" class="refund"> and are due back ৳{{ n(r.excess_tds_bdt) }}</span>.
      </p>
      <hr />
      <div class="notes">
        <p><sup>1</sup> Of ৳{{ n(r.income_summary.gross_income_bdt) }} earned in the year, ৳{{ n(r.income_summary.exemptions_bdt.total) }} is exempt, leaving ৳{{ n(r.taxable_income_bdt) }} taxable.</p>
        <p><sup>2</sup> The first ৳{{ n(r.tax_free_threshold_bdt) }} of taxable income carries no tax.</p>
        <p><sup>3</sup> The rest is taxed in bands, <span v-for="(s, i) in slabs" :key="s.id">{{ s.rate_percent }}% on ৳{{ n(s.taxable_amount_bdt) }}<span v-if="i < slabs.length - 1">, </span></span>, giving ৳{{ n(r.gross_tax_bdt) }}.</p>
        <p><sup>4</sup> An investment rebate of ৳{{ n(r.rebate_bdt) }} brings total tax to ৳{{ n(r.total_tax_bdt) }}.</p>
      </div>
      <p class="foot">General information, not tax advice. <router-link to="/referrals">Ask a lawyer →</router-link></p>
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useIdeaCalc, YEARS } from '../ideas/useIdeaCalc.js'
export default {
  name: 'Sentence',
  setup() {
    const c = useIdeaCalc({ monthlyGross: 150000, investments: 200000 })
    const slabs = computed(() => (c.result.value ? c.result.value.slab_breakdown.filter((s) => s.taxable_amount_bdt > 0 && s.rate_percent > 0) : []))
    return { ...c, r: c.result, slabs, YEARS, n: (v) => Math.round(v || 0).toLocaleString('en-BD'), w: (v) => String(v ?? 0).length + 1.2 + 'ch' }
  }
}
</script>

<style scoped>
.sn { background: #f2ebdc; min-height: 90vh; padding: 56px 24px 80px; font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif; color: #14110c; }
.col { max-width: 900px; margin: 0 auto; }
.eyebrow { font: 600 12px/1 ui-monospace, Menlo, monospace; text-transform: uppercase; letter-spacing: .14em; color: #8a7f68; margin-bottom: 36px; } .eyebrow em { font-style: normal; color: #b4412f; }
.sentence { font-size: clamp(1.9rem, 5.2vw, 3.7rem); line-height: 1.28; letter-spacing: -.015em; font-weight: 500; color: #14110c; }
.ink { font: inherit; color: #1f4fd6; background: transparent; border: 0; border-bottom: 3px solid #1f4fd6; padding: 0 2px; margin: 0 2px; outline: 0; border-radius: 0; font-variant-numeric: lining-nums; -moz-appearance: textfield; appearance: textfield; }
.ink:focus { background: rgba(31,79,214,.08); } select.ink { appearance: none; padding-right: 4px; cursor: pointer; }
.nw { white-space: nowrap; }
.cur { color: #1f4fd6; margin-left: 2px; }
mark { background: linear-gradient(transparent 52%, #ffd84d 52%, #ffd84d 92%, transparent 92%); color: inherit; font-weight: 700; padding: 0 4px; }
.refund { color: #2a6b3c; }
hr { border: 0; height: 1px; background: #14110c; margin: 56px 0 28px; }
.notes { columns: 2; column-gap: 48px; font-size: 1.05rem; line-height: 1.55; color: #3a342a; } .notes p { break-inside: avoid; margin-bottom: 14px; color: inherit; font-family: inherit; }
sup { color: #b4412f; font-weight: 700; margin-right: 4px; }
.foot { margin-top: 28px; font-style: italic; color: #8a7f68; font-family: inherit; } .foot a { color: #14110c; font-style: normal; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }
@media (max-width: 720px) { .notes { columns: 1; } .sn { padding: 36px 18px 56px; } }
input::-webkit-outer-spin-button, input::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
</style>
