<template>
  <section class="ct">
    <div class="phone">
      <header>Tax buddy <small>sample conversation</small></header>
      <div class="log">
        <template v-for="(m, i) in msgs" :key="i"><p :class="['b', m.me ? 'me' : 'bot']">{{ m.t }}</p></template>
        <div v-if="result && done" class="b bot card">
          <p class="eyebrow">{{ result.label }}</p>
          <p class="big">{{ bdt(result.payable_tax_bdt) }}</p>
          <p>payable after rebate {{ bdt(result.rebate_bdt) }} and TDS {{ bdt(result.tds_bdt) }}. Total tax {{ bdt(result.total_tax_bdt) }}.</p>
          <router-link to="/referrals" class="ask-lawyer">Ask a lawyer</router-link>
        </div>
      </div>
      <footer v-if="!done">
        <div v-if="q === 0" class="chips"><button v-for="y in YEARS" :key="y.id" @click="pickYear(y)">{{ y.label }}</button></div>
        <div v-else-if="q === 1" class="chips"><button v-for="v in [50000, 80000, 120000, 200000]" :key="v" @click="pickSalary(v)">{{ bdt(v) }} / month</button></div>
        <div v-else class="chips"><button v-for="v in [0, 50000, 100000, 200000]" :key="v" @click="pickInvest(v)">{{ v ? bdt(v) : 'None' }}</button></div>
      </footer>
    </div>
  </section>
</template>

<script>
import { useIdeaCalc, YEARS, bdt } from './useIdeaCalc.js'
export default {
  name: 'ChatTax',
  setup() { return { ...useIdeaCalc(), YEARS, bdt } },
  data() {
    const demo = this.$route.query.demo
    return {
      q: demo ? 3 : 0, done: !!demo,
      msgs: demo
        ? [{ t: 'Hi! Which tax year?' }, { me: 1, t: 'FY 2026-27' }, { t: 'Monthly gross salary?' }, { me: 1, t: '৳ 80,000 / month' }, { t: 'Any eligible investment this year?' }, { me: 1, t: '৳ 100,000' }, { t: 'Here is your estimate:' }]
        : [{ t: 'Hi! Which tax year do you want to check?' }]
    }
  },
  methods: {
    say(me, t) { this.msgs.push({ me, t }) },
    pickYear(y) { this.form.year = y.id; this.say(1, y.label); this.say(0, 'Monthly gross salary?'); this.q = 1 },
    pickSalary(v) { this.form.monthlyGross = v; this.say(1, bdt(v) + ' / month'); this.say(0, 'Any eligible investment this year?'); this.q = 2 },
    pickInvest(v) { this.form.investments = v; this.say(1, v ? bdt(v) : 'None'); this.say(0, 'Here is your estimate:'); this.q = 3; this.done = true }
  }
}
</script>

<style scoped>
.ct { background: #eceefe; min-height: 80vh; padding: 24px 12px; display: flex; justify-content: center; }
.phone { width: 100%; max-width: 420px; background: #f5f6ff; border-radius: 28px; display: flex; flex-direction: column; box-shadow: 0 20px 50px rgba(40,40,140,.15); overflow: hidden; align-self: flex-start; min-height: 620px; }
header { padding: 18px; font-weight: 800; color: #2b2bd9; font-size: 1.1rem; } header small { font-weight: 400; color: #8b8fb8; margin-left: 6px; font-size: 12px; }
.log { flex: 1; padding: 8px 16px; display: flex; flex-direction: column; gap: 8px; }
.b { max-width: 82%; padding: 12px 16px; border-radius: 20px; font-size: 15px; line-height: 1.4; margin: 0; }
.bot { background: #fff; align-self: flex-start; border-bottom-left-radius: 6px; } .me { background: #3a2ef0; color: #fff; align-self: flex-end; border-bottom-right-radius: 6px; }
.card { max-width: 92%; } .eyebrow { font-size: 12px; color: #8b8fb8; text-transform: uppercase; } .big { font-size: 2.2rem; font-weight: 800; color: #2b2bd9; }
footer { padding: 14px 16px 22px; } .chips { display: flex; flex-wrap: wrap; gap: 8px; justify-content: flex-end; }
.chips button { background: #fff; color: #2b2bd9; border: 1.5px solid #2b2bd9; border-radius: 999px; padding: 10px 16px; font-weight: 600; cursor: pointer; }
</style>
