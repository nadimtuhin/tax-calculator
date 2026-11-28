<template>
  <section class="rd">
    <article class="sheet" v-if="r">
      <span class="stamp">SAMPLE</span>
      <header>
        <p class="kicker">Computation sheet · salaried individual</p>
        <h1>Tax for {{ r.label }}</h1>
        <p class="ay">Assessment year {{ r.assessment_year }}</p>
        <div class="tabs" role="tablist"><button v-for="y in YEARS" :key="y.id" :class="{ on: form.year === y.id }" @click="form.year = y.id">{{ y.label }}</button></div>
      </header>

      <h2>Part 1 · Your inputs</h2>
      <p class="line"><i>1</i><span>Monthly gross salary</span><b class="lead"></b><label class="fill">৳ <input type="number" aria-label="Monthly gross salary" v-model.number="form.monthlyGross" /></label></p>
      <p class="line"><i>2</i><span>Eligible investment for the year</span><b class="lead"></b><label class="fill">৳ <input type="number" aria-label="Eligible investment for the year" v-model.number="form.investments" /></label></p>
      <p class="line"><i>3</i><span>Tax already deducted at source</span><b class="lead"></b><label class="fill">৳ <input type="number" aria-label="Tax already deducted at source" v-model.number="form.tds" /></label></p>

      <h2>Part 2 · Income</h2>
      <p class="line"><i>4</i><span>Gross income for the year</span><b class="lead"></b><em>{{ n(r.income_summary.gross_income_bdt) }}</em></p>
      <p class="line"><i>5</i><span>Less: exempt amount</span><b class="lead"></b><em>({{ n(r.income_summary.exemptions_bdt.total) }})</em></p>
      <p class="line total"><i>6</i><span>Taxable income</span><b class="lead"></b><em>{{ n(r.taxable_income_bdt) }}</em></p>

      <h2>Part 3 · Slabs</h2>
      <p v-for="(s, k) in slabs" :key="s.id" class="line small"><i>7{{ letters[k] }}</i><span>{{ n(s.taxable_amount_bdt) }} at {{ s.rate_percent }}%</span><b class="lead"></b><em>{{ n(s.tax_bdt) }}</em></p>

      <h2>Part 4 · Result</h2>
      <p class="line"><i>8</i><span>Tax before rebate</span><b class="lead"></b><em>{{ n(r.gross_tax_bdt) }}</em></p>
      <p class="line"><i>9</i><span>Less: investment rebate</span><b class="lead"></b><em>({{ n(r.rebate_bdt) }})</em></p>
      <p class="line"><i>10</i><span>Total tax</span><b class="lead"></b><em>{{ n(r.total_tax_bdt) }}</em></p>
      <p class="line"><i>11</i><span>Less: tax deducted at source</span><b class="lead"></b><em>({{ n(r.tds_bdt) }})</em></p>
      <p class="line due"><i>12</i><span>Payable</span><b class="lead"></b><em>{{ n(r.payable_tax_bdt) }}</em></p>

      <footer>
        <p>Illustration of a computation layout. It is not an official form and not tax advice.</p>
        <router-link to="/referrals">Ask a lawyer</router-link>
      </footer>
    </article>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useIdeaCalc, YEARS } from '../ideas/useIdeaCalc.js'
export default {
  name: 'ReturnDoc',
  setup() {
    const c = useIdeaCalc({ monthlyGross: 150000, investments: 200000 })
    const slabs = computed(() => (c.result.value ? c.result.value.slab_breakdown.filter((s) => s.taxable_amount_bdt > 0 && s.rate_percent > 0) : []))
    return { ...c, r: c.result, slabs, YEARS, letters: 'abcdef', n: (v) => Math.round(v || 0).toLocaleString('en-BD') }
  }
}
</script>

<style scoped>
.rd { background: #dedad0; padding: 40px 16px 64px; min-height: 90vh; background-image: radial-gradient(#cfcabd 1px, transparent 1px); background-size: 18px 18px; }
.sheet { position: relative; max-width: 700px; margin: 0 auto; background: #fffdf8; padding: 56px 56px 40px; box-shadow: 0 1px 0 #fff inset, 0 2px 4px rgba(60,50,30,.12), 0 24px 48px -12px rgba(60,50,30,.28); font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif; color: #1c1a16; }
.sheet::before { content: ""; position: absolute; left: 36px; top: 0; bottom: 0; width: 1px; background: #e8b8b0; }
.stamp { position: absolute; right: 44px; top: 48px; border: 2px solid #b4412f; color: #b4412f; padding: 4px 12px; font: 700 13px/1 ui-monospace, Menlo, monospace; letter-spacing: .2em; transform: rotate(7deg); opacity: .85; }
.kicker { font: 600 11px/1 ui-monospace, Menlo, monospace; letter-spacing: .14em; text-transform: uppercase; color: #7b7466; }
h1 { font-family: inherit; font-weight: 600; font-size: 2.3rem; letter-spacing: -.01em; margin: 10px 0 4px; }
.ay { color: #7b7466; font-style: italic; margin-bottom: 18px; }
.tabs { display: inline-flex; border: 1.5px solid #1c1a16; }
.tabs button { font: 600 13px ui-monospace, Menlo, monospace; padding: 8px 16px; background: transparent; border: 0; cursor: pointer; color: #1c1a16; } .tabs .on { background: #1c1a16; color: #fffdf8; }
h2 { font: 700 11px/1 ui-monospace, Menlo, monospace; letter-spacing: .16em; text-transform: uppercase; color: #7b7466; margin: 34px 0 6px; padding-bottom: 8px; border-bottom: 1.5px solid #1c1a16; }
.line { display: flex; align-items: baseline; gap: 10px; padding: 7px 0; font-size: 1.05rem; }
.line i { flex: 0 0 34px; font: 600 12px ui-monospace, Menlo, monospace; color: #b4412f; font-style: normal; }
.lead { flex: 1; border-bottom: 1.5px dotted #b9b2a1; transform: translateY(-4px); min-width: 12px; }
.line em { font: 500 1.05rem ui-monospace, "SF Mono", Menlo, monospace; font-style: normal; font-variant-numeric: tabular-nums; min-width: 110px; text-align: right; }
.line.small { font-size: .95rem; color: #4a463c; padding: 4px 0; } .line.small em { font-size: .95rem; }
.line.total span, .line.total em { font-weight: 700; } .line.total { border-top: 1px solid #1c1a16; margin-top: 4px; }
.line.due { margin-top: 10px; padding: 12px 0; border-top: 1.5px solid #1c1a16; border-bottom: 4px double #1c1a16; font-size: 1.3rem; } .line.due em { font-size: 1.5rem; font-weight: 700; }
.fill { font: 500 1.05rem ui-monospace, Menlo, monospace; display: flex; gap: 6px; background: #fff4c4; padding: 2px 8px; border-bottom: 2px solid #1c1a16; } .fill input { width: 110px; border: 0; background: transparent; text-align: right; font: inherit; outline: 0; }
footer { margin-top: 36px; padding-top: 14px; border-top: 1px solid #d8d2c2; display: flex; justify-content: space-between; gap: 16px; font-size: .85rem; color: #7b7466; font-style: italic; } footer a { color: #b4412f; font-style: normal; font-weight: 600; white-space: nowrap; }
@media (max-width: 560px) { .sheet { padding: 40px 18px 28px 34px; } .sheet::before { left: 18px; } .stamp { right: 16px; top: 20px; } h1 { font-size: 1.8rem; } .line em { min-width: 80px; } .line i { flex-basis: 28px; } }
</style>
