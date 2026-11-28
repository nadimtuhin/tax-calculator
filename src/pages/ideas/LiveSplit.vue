<template>
  <section class="sp">
    <div class="sp-grid">
      <form class="panel" @submit.prevent>
        <h1>Income tax calculator</h1>
        <p class="hint">Change anything. The result updates as you type.</p>
        <div class="seg"><button v-for="y in YEARS" :key="y.id" type="button" :class="{ on: form.year === y.id }" @click="form.year = y.id">{{ y.label }}</button></div>
        <label>Monthly gross salary<div class="in"><span>৳</span><input type="number" v-model.number="form.monthlyGross" /></div></label>
        <input class="range" type="range" aria-label="Monthly gross salary slider" min="20000" max="500000" step="5000" v-model.number="form.monthlyGross" />
        <label>Eligible investment (yearly)<div class="in"><span>৳</span><input type="number" v-model.number="form.investments" /></div></label>
        <label>Tax already deducted (TDS)<div class="in"><span>৳</span><input type="number" v-model.number="form.tds" /></div></label>
        <router-link to="/referrals" class="ask-lawyer">Ask a lawyer</router-link>
      </form>
      <aside v-if="result" class="result">
        <p class="eyebrow">{{ result.label }} · estimated payable</p>
        <p class="big">{{ bdt(result.payable_tax_bdt) }}</p>
        <p class="sub">Total tax {{ bdt(result.total_tax_bdt) }} · about {{ bdt(result.total_tax_bdt / 12) }} a month</p>
        <div class="stack" aria-label="Tax by slab">
          <i v-for="s in slabs" :key="s.id" :style="{ flex: s.tax_bdt, background: s.color }" :title="s.title"></i>
        </div>
        <ul class="rows">
          <li v-for="s in slabs" :key="s.id"><span><b :style="{ background: s.color }"></b>{{ s.title }} @ {{ s.rate_percent }}%</span><em>{{ bdt(s.tax_bdt) }}</em></li>
        </ul>
        <div class="foot"><span>Rebate</span><em>− {{ bdt(result.rebate_bdt) }}</em></div>
      </aside>
    </div>
  </section>
</template>

<script>
import { computed } from 'vue'
import { useIdeaCalc, YEARS, bdt } from './useIdeaCalc.js'
const colors = ['#d1fae5', '#6ee7b7', '#34d399', '#10b981', '#047857', '#064e3b']
export default {
  name: 'LiveSplit',
  setup() {
    const c = useIdeaCalc()
    const slabs = computed(() => (c.result.value ? c.result.value.slab_breakdown.filter((s) => s.tax_bdt > 0).map((s, i) => ({ ...s, color: colors[i + 1] || colors[5] })) : []))
    return { ...c, slabs, YEARS, bdt }
  }
}
</script>

<style scoped>
.sp { background: #eef0e8; padding: 32px 16px; min-height: 80vh; }
.sp-grid { max-width: 980px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 20px; align-items: start; }
.panel, .result { background: #fff; border-radius: 24px; padding: 28px; }
.result { position: sticky; top: 16px; background: #163300; color: #fff; }
h1 { font-size: 1.5rem; } .hint { color: #6b7280; margin: 6px 0 18px; }
.seg { display: flex; background: #f1f3f0; border-radius: 999px; padding: 4px; margin-bottom: 18px; }
.seg button { flex: 1; border: 0; padding: 10px; border-radius: 999px; background: transparent; font-weight: 600; cursor: pointer; } .seg .on { background: #9fe870; color: #163300; }
label { display: block; font-size: 13px; color: #4b5563; margin: 14px 0 6px; }
.in { display: flex; align-items: center; border: 1.5px solid #d1d5db; border-radius: 12px; padding: 0 12px; margin-top: 6px; } .in span { color: #6b7280; } .in input { border: 0; outline: 0; padding: 12px 8px; width: 100%; font-size: 1.15rem; font-variant-numeric: tabular-nums; }
.range { width: 100%; accent-color: #163300; margin-top: 6px; }
.eyebrow { font-size: 12px; text-transform: uppercase; letter-spacing: .06em; color: #9fe870; }
.big { color: #fff; font-size: 3rem; font-weight: 800; margin: 8px 0 4px; font-variant-numeric: tabular-nums; } .sub { color: #cbd5c0; font-size: 14px; margin-bottom: 20px; }
.stack { display: flex; height: 14px; border-radius: 8px; overflow: hidden; gap: 2px; margin-bottom: 18px; } .stack i { display: block; min-width: 4px; }
.rows { list-style: none; padding: 0; margin: 0; font-size: 14px; } .rows li, .foot { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid rgba(255,255,255,.12); }
.rows b { display: inline-block; width: 10px; height: 10px; border-radius: 3px; margin-right: 8px; } em { font-style: normal; font-variant-numeric: tabular-nums; }
.foot { border: 0; color: #9fe870; font-weight: 600; }
@media (max-width: 720px) { .sp-grid { grid-template-columns: 1fr; } .result { position: static; } }
</style>
