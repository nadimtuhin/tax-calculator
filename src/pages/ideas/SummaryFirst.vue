<template>
  <section class="sf">
    <div class="wrap" v-if="result">
      <header class="top">
        <div><p class="eyebrow">Your tax</p><h1>{{ result.label }}</h1></div>
        <div class="seg"><button v-for="y in YEARS" :key="y.id" :class="{ on: form.year === y.id }" @click="form.year = y.id">{{ y.label }}</button></div>
      </header>
      <div class="hero">
        <p class="eyebrow">Payable after rebate and TDS</p>
        <p class="big">{{ bdt(result.payable_tax_bdt) }}</p>
        <p class="sub">Effective rate {{ rate }}% of taxable income</p>
      </div>
      <div class="cards">
        <article><p>Taxable income</p><b>{{ bdt(result.taxable_income_bdt) }}</b></article>
        <article><p>Total tax</p><b>{{ bdt(result.total_tax_bdt) }}</b></article>
        <article><p>Investment rebate</p><b>{{ bdt(result.rebate_bdt) }}</b></article>
        <article><p>Tax-free threshold</p><b>{{ bdt(result.tax_free_threshold_bdt) }}</b></article>
      </div>
      <div class="adjust">
        <h2>Adjust your numbers</h2>
        <label>Monthly gross<input type="number" v-model.number="form.monthlyGross" /></label>
        <label>Investment<input type="number" v-model.number="form.investments" /></label>
        <label>TDS paid<input type="number" v-model.number="form.tds" /></label>
      </div>
      <details class="slabs"><summary>See slab breakdown</summary>
        <ul><li v-for="s in result.slab_breakdown" :key="s.id"><span>{{ s.title }} @ {{ s.rate_percent }}%</span><em>{{ bdt(s.tax_bdt) }}</em></li></ul>
      </details>
      <router-link to="/referrals" class="ask-lawyer">Ask a lawyer</router-link>
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useIdeaCalc, YEARS, bdt } from './useIdeaCalc.js'
export default {
  name: 'SummaryFirst',
  setup() {
    const c = useIdeaCalc()
    const rate = computed(() => { const r = c.result.value; return r && r.taxable_income_bdt ? ((r.total_tax_bdt / r.taxable_income_bdt) * 100).toFixed(1) : '0.0' })
    return { ...c, rate, YEARS, bdt }
  },
  mounted() { this.$el.querySelector('.slabs') && this.$route.query.open && (this.$el.querySelector('.slabs').open = true) }
}
</script>

<style scoped>
.sf { background: #0b1220; min-height: 80vh; padding: 28px 16px; color: #e5e7eb; }
.wrap { max-width: 760px; margin: 0 auto; } .top { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; }
h1, h2 { color: #fff; } .eyebrow { font-size: 12px; text-transform: uppercase; letter-spacing: .08em; color: #8da2c0; }
.seg { display: flex; gap: 6px; } .seg button { background: #17223a; color: #cbd5e1; border: 0; padding: 8px 14px; border-radius: 999px; cursor: pointer; font-weight: 600; } .seg .on { background: #38e0a1; color: #04251a; }
.hero { background: linear-gradient(135deg, #12324f, #0d6b55); border-radius: 24px; padding: 32px 28px; margin-bottom: 14px; }
.big { font-size: clamp(2.6rem, 9vw, 4rem); font-weight: 800; color: #fff; margin: 6px 0; font-variant-numeric: tabular-nums; } .sub { color: #b6e8d6; }
.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; margin-bottom: 14px; } .cards article { background: #131c30; border-radius: 18px; padding: 18px; }
.cards p { color: #8da2c0; font-size: 13px; margin-bottom: 4px; } .cards b { font-size: 1.25rem; color: #fff; font-variant-numeric: tabular-nums; }
.adjust { background: #131c30; border-radius: 18px; padding: 18px; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin-bottom: 14px; } .adjust h2 { grid-column: 1/-1; font-size: 1rem; }
label { font-size: 12px; color: #8da2c0; } label input { display: block; width: 100%; margin-top: 6px; padding: 10px; background: #0b1220; border: 1px solid #263552; color: #fff; border-radius: 10px; font-size: 1rem; }
.slabs { background: #131c30; border-radius: 18px; padding: 16px 18px; } summary { cursor: pointer; font-weight: 600; color: #fff; } ul { list-style: none; padding: 0; margin: 12px 0 0; } li { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #1f2b45; font-size: 14px; } em { font-style: normal; }
.ask-lawyer { color: #38e0a1 !important; }
@media (max-width: 560px) { .adjust { grid-template-columns: 1fr; } }
</style>
