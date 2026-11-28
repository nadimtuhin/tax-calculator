<template>
  <div class="ideas2">
    <p class="proto-banner">
      Design prototype, not production. Inputs are SAMPLE values (monthly gross ৳150,000, ৳200,000 investment, TDS ৳0);
      every figure is computed by the real engine for the chosen fiscal year. General information only, not tax advice.
    </p>
    <nav v-if="!current" class="idx">
      <h1>Round 2 prototypes</h1>
      <router-link v-for="c in list" :key="c.id" :to="'/ideas2/' + c.id">{{ c.title }}</router-link>
    </nav>
    <component :is="current" v-if="current" />
  </div>
</template>

<script>
import ReturnDoc from './ReturnDoc.vue'
import FlowChart from './FlowChart.vue'
import Ledger from './Ledger.vue'
import Sentence from './Sentence.vue'
const map = { document: ReturnDoc, flow: FlowChart, ledger: Ledger, sentence: Sentence }
export default {
  name: 'Ideas2Page',
  computed: {
    current() {
      const { concept } = this.$route.params
      return Object.hasOwn(map, concept) ? map[concept] : null
    },
    list() { return [{ id: 'document', title: 'A. Tax return document' }, { id: 'flow', title: 'B. Money flow' }, { id: 'ledger', title: 'C. Two-year ledger' }, { id: 'sentence', title: 'D. One sentence' }] }
  }
}
</script>

<style>
.ideas2 .proto-banner { margin: 0; padding: 8px 16px; background: #fef9c3; color: #854d0e; font-size: 12px; text-align: center; font-family: var(--font); }
.ideas2 .idx { max-width: 480px; margin: 40px auto; display: grid; gap: 12px; padding: 0 16px; }
</style>
