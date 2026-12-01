<template>
  <section class="wz">
    <div class="wz-card">
      <ol class="stepper">
        <li v-for="(s, i) in steps" :key="s" :class="{ on: i === step, done: i < step }"><span>{{ i + 1 }}</span>{{ s }}</li>
      </ol>
      <div class="bar"><i :style="{ width: ((step + 1) / steps.length) * 100 + '%' }"></i></div>

      <div v-if="step === 0" class="pane">
        <h1>Which tax year are you checking?</h1>
        <p class="hint">The two years use different rules, so they stay separate.</p>
        <label v-for="y in YEARS" :key="y.id" class="opt" :class="{ sel: form.year === y.id }">
          <input type="radio" v-model="form.year" :value="y.id" /> {{ y.label }}
        </label>
      </div>
      <div v-else-if="step === 1" class="pane">
        <h1>What is your monthly gross salary?</h1>
        <p class="hint">Before any deductions. Sample value shown.</p>
        <input class="big" type="number" aria-label="Monthly gross salary" v-model.number="form.monthlyGross" />
      </div>
      <div v-else-if="step === 2" class="pane">
        <h1>Investments and tax already paid</h1>
        <label class="fld">Eligible investment this year (৳)<input type="number" v-model.number="form.investments" /></label>
        <label class="fld">Tax deducted at source (৳)<input type="number" v-model.number="form.tds" /></label>
      </div>
      <div v-else-if="result" class="pane">
        <h1>Your tax for {{ result.label }}</h1>
        <p class="total">{{ bdt(result.total_tax_bdt) }}</p>
        <dl>
          <div><dt>Taxable income</dt><dd>{{ bdt(result.taxable_income_bdt) }}</dd></div>
          <div><dt>Tax before rebate</dt><dd>{{ bdt(result.gross_tax_bdt) }}</dd></div>
          <div><dt>Investment rebate</dt><dd>− {{ bdt(result.rebate_bdt) }}</dd></div>
          <div><dt>Already paid (TDS)</dt><dd>− {{ bdt(result.tds_bdt) }}</dd></div>
          <div class="pay"><dt>Payable</dt><dd>{{ bdt(result.payable_tax_bdt) }}</dd></div>
        </dl>
        <router-link to="/referrals" class="ask-lawyer">Ask a lawyer</router-link>
      </div>

      <div class="nav">
        <button class="ghost" :disabled="step === 0" @click="step--">Back</button>
        <button v-if="step < 3" class="primary" @click="step++">Next</button>
        <button v-else class="ghost" @click="step = 0">Start over</button>
      </div>
    </div>
  </section>
</template>

<script>
import { useIdeaCalc, YEARS, bdt } from './useIdeaCalc.js'
export default {
  name: 'GuidedInterview',
  setup() { return { ...useIdeaCalc(), YEARS, bdt } },
  data() { return { steps: ['Year', 'Salary', 'Extras', 'Result'], step: Number(this.$route.query.step || 0) } }
}
</script>

<style scoped>
.wz { background: #f4f6f8; min-height: 80vh; padding: 32px 16px; display: flex; justify-content: center; }
.wz-card { width: 100%; max-width: 560px; background: #fff; border-radius: 20px; padding: 28px; box-shadow: 0 10px 30px rgba(17,24,39,.08); align-self: flex-start; }
.stepper { list-style: none; display: flex; justify-content: space-between; padding: 0; margin: 0 0 12px; font-size: 12px; color: #6b7280; }
.stepper li { display: flex; align-items: center; gap: 6px; }
.stepper span { width: 22px; height: 22px; border-radius: 50%; background: #e5e7eb; display: grid; place-items: center; font-weight: 600; }
.stepper .on { color: #0a5c3a; font-weight: 600; } .stepper .on span, .stepper .done span { background: #0a5c3a; color: #fff; }
.bar { height: 4px; background: #e5e7eb; border-radius: 4px; margin-bottom: 28px; } .bar i { display: block; height: 100%; background: #0a5c3a; border-radius: 4px; transition: width .3s; }
h1 { font-size: 1.6rem; margin-bottom: 8px; } .hint { color: #6b7280; margin-bottom: 20px; }
.opt { display: block; padding: 16px; border: 1.5px solid #e5e7eb; border-radius: 12px; margin-bottom: 10px; cursor: pointer; font-weight: 600; }
.opt.sel { border-color: #0a5c3a; background: #e8f5ee; } .opt input { margin-right: 8px; }
.big { width: 100%; font-size: 2rem; padding: 14px; border: 0; border-bottom: 2px solid #0a5c3a; outline: 0; font-variant-numeric: tabular-nums; }
.fld { display: block; margin-bottom: 16px; font-size: 14px; color: #4b5563; } .fld input { display: block; width: 100%; padding: 12px; margin-top: 6px; border: 1.5px solid #d1d5db; border-radius: 10px; font-size: 1.1rem; }
.total { font-size: 2.6rem; font-weight: 700; color: #0a5c3a; margin: 8px 0 16px; }
dl div { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eef0f2; } dt { color: #4b5563; } dd { margin: 0; font-variant-numeric: tabular-nums; }
.pay { font-weight: 700; border-bottom: 0 !important; }
.nav { display: flex; justify-content: space-between; margin-top: 28px; }
button { padding: 12px 24px; border-radius: 999px; font-weight: 600; border: 0; cursor: pointer; font-size: 15px; }
.primary { background: #111827; color: #fff; } .ghost { background: transparent; color: #4b5563; border: 1px solid #d1d5db; } button:disabled { opacity: .35; }
</style>
