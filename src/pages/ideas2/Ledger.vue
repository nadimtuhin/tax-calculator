<template>
  <section class="lg">
    <div class="app" v-if="a && b">
      <header class="bar">
        <span class="crumb">Tax <i>/</i> Compare <i>/</i> <b>Salaried</b></span>
        <span class="tag">sample inputs</span>
        <router-link to="/referrals" class="lawyer">Ask a lawyer</router-link>
      </header>
      <div class="inputs">
        <label>Monthly gross<input type="number" v-model.number="form.monthlyGross" /></label>
        <label>Investment / year<input type="number" v-model.number="form.investments" /></label>
        <label>TDS paid<input type="number" v-model.number="form.tds" /></label>
      </div>
      <div class="scroll">
        <table>
          <thead><tr><th>Line</th><th>FY 2025-26</th><th>FY 2026-27</th><th>Δ</th></tr></thead>
          <tbody v-for="g in groups" :key="g.name">
            <tr class="grp"><td colspan="4"><button type="button" :aria-expanded="g.open" @click="g.open = !g.open"><span class="chev" :class="{ shut: !g.open }" aria-hidden="true">▾</span>{{ g.name }}<small>{{ g.rows.length }}</small></button></td></tr>
            <tr v-for="row in g.rows" v-show="g.open" :key="row.k" :class="row.cls">
              <td><span class="dot" :class="row.cls"></span>{{ row.label }}</td>
              <td class="num">{{ f(row.v(a)) }}</td><td class="num">{{ f(row.v(b)) }}</td>
              <td class="num d" :class="delta(row) > 0 ? 'up' : delta(row) < 0 ? 'down' : ''">{{ delta(row) === 0 ? '·' : (delta(row) > 0 ? '+' : '−') + f(Math.abs(delta(row))) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="hint">Rows are grouped and collapsible. Both fiscal years are computed side by side; each column is its own year's rules.</p>
    </div>
  </section>
</template>

<script>
import { reactive, computed } from 'vue'
import { calculateTaxForYear } from '@/utils/taxEngine.js'
export default {
  name: 'Ledger',
  setup() {
    const form = reactive({ monthlyGross: 150000, investments: 200000, tds: 0 })
    const run = (year) => computed(() => { try { return calculateTaxForYear({ year, income: { gross_salary: Number(form.monthlyGross) || 0, period: 'monthly' }, investments: Number(form.investments) || 0, tds: Number(form.tds) || 0 }) } catch (e) { return null } })
    const a = run('2025-26'), b = run('2026-27')
    const groups = reactive([
      { name: 'Income', open: true, rows: [
        { k: 'g', label: 'Gross income', v: (r) => r.income_summary.gross_income_bdt },
        { k: 'e', label: 'Exempt amount', v: (r) => r.income_summary.exemptions_bdt.total },
        { k: 't', label: 'Taxable income', cls: 'key', v: (r) => r.taxable_income_bdt },
        { k: 'th', label: 'Tax-free threshold', v: (r) => r.tax_free_threshold_bdt } ] },
      { name: 'Slab tax', open: true, rows: [0, 1, 2, 3, 4, 5].map((i) => ({ k: 's' + i, label: `Band ${i + 1}`, v: (r) => (r.slab_breakdown[i] ? r.slab_breakdown[i].tax_bdt : 0) })) },
      { name: 'Rebate and result', open: true, rows: [
        { k: 'gt', label: 'Tax before rebate', v: (r) => r.gross_tax_bdt },
        { k: 'rb', label: 'Investment rebate', v: (r) => -r.rebate_bdt },
        { k: 'tt', label: 'Total tax', cls: 'key', v: (r) => r.total_tax_bdt },
        { k: 'td', label: 'TDS', v: (r) => -r.tds_bdt },
        { k: 'pay', label: 'Payable', cls: 'final', v: (r) => r.payable_tax_bdt } ] }
    ])
    return { form, a, b, groups, f: (v) => (v < 0 ? '(' + Math.round(-v).toLocaleString('en-BD') + ')' : Math.round(v).toLocaleString('en-BD')), delta: (row) => row.v(b.value) - row.v(a.value) }
  }
}
</script>

<style scoped>
.lg { background: #f7f7f8; min-height: 90vh; padding: 24px 12px 56px; font-family: Inter, -apple-system, "Segoe UI", sans-serif; }
.app { max-width: 880px; margin: 0 auto; background: #fff; border: 1px solid #e4e4e7; border-radius: 10px; box-shadow: 0 1px 2px rgba(0,0,0,.04); overflow: hidden; }
.bar { display: flex; align-items: center; gap: 12px; padding: 10px 16px; border-bottom: 1px solid #ececef; font-size: 13px; color: #6b6b76; } .crumb i { font-style: normal; margin: 0 6px; color: #c0c0c8; } .crumb b { color: #16161a; font-weight: 600; }
.tag { margin-left: auto; font-size: 11px; padding: 2px 8px; border: 1px solid #ececef; border-radius: 6px; background: #fafafb; } .lawyer { font-weight: 600; color: #5e6ad2; }
.inputs { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0; border-bottom: 1px solid #ececef; } .inputs label { padding: 10px 16px; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; color: #8a8a96; border-right: 1px solid #ececef; } .inputs label:last-child { border: 0; }
.inputs input { display: block; width: 100%; border: 0; outline: 0; font: 600 17px ui-monospace, "SF Mono", Menlo, monospace; padding: 4px 0 0; color: #16161a; background: transparent; } .inputs input:focus { color: #5e6ad2; }
.scroll { overflow-x: auto; } table { width: 100%; border-collapse: collapse; font-size: 13px; min-width: 520px; }
th { position: sticky; top: 0; background: #fafafb; text-align: right; font-weight: 600; font-size: 11px; text-transform: uppercase; letter-spacing: .06em; color: #6b6b76; padding: 8px 16px; border-bottom: 1px solid #ececef; } th:first-child { text-align: left; }
td { padding: 0 16px; height: 32px; border-bottom: 1px solid #f1f1f3; } .num { text-align: right; font-family: ui-monospace, "SF Mono", Menlo, monospace; font-variant-numeric: tabular-nums; }
.grp td { background: #fafafb; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: .06em; color: #6b6b76; height: 28px; } .grp button { width: 100%; padding: 0; border: 0; background: none; color: inherit; font: inherit; text-align: left; text-transform: inherit; letter-spacing: inherit; cursor: pointer; } .grp small { margin-left: 8px; color: #b0b0ba; font-weight: 500; } .chev { display: inline-block; width: 14px; transition: transform .15s; } .chev.shut { transform: rotate(-90deg); }
.dot { display: inline-block; width: 7px; height: 7px; border-radius: 50%; border: 1.5px solid #c8c8d0; margin-right: 10px; } .dot.key { border-color: #5e6ad2; } .dot.final { background: #5e6ad2; border-color: #5e6ad2; }
tr:hover td:not([colspan]) { background: #f5f5ff; } tr.key td { font-weight: 600; } tr.final td { font-weight: 700; background: #f0f0ff; border-bottom: 0; }
.d { color: #a0a0aa; } .d.up { color: #b4412f; } .d.down { color: #1f7a4d; }
.hint { padding: 12px 16px; font-size: 12px; color: #8a8a96; border-top: 1px solid #ececef; }
@media (max-width: 560px) { .inputs { grid-template-columns: 1fr; } .inputs label { border-right: 0; border-bottom: 1px solid #ececef; } td:first-child, th:first-child { position: sticky; left: 0; background: inherit; } }
</style>
