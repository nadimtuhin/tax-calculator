<template>
  <div class="ideas">
    <p class="proto-banner">
      Design prototype, not production. Inputs are sample values (monthly gross ৳80,000, ৳100,000 investment);
      figures come from the real engine for the chosen fiscal year. General information only, not tax advice.
    </p>
    <nav v-if="!current" class="idx">
      <h1>UI direction prototypes</h1>
      <router-link v-for="c in list" :key="c.id" :to="'/ideas/' + c.id">{{ c.title }}</router-link>
    </nav>
    <component :is="current" v-if="current" />
  </div>
</template>

<script>
import GuidedInterview from './GuidedInterview.vue'
import LiveSplit from './LiveSplit.vue'
import ChatTax from './ChatTax.vue'
import SummaryFirst from './SummaryFirst.vue'

const map = { wizard: GuidedInterview, split: LiveSplit, chat: ChatTax, summary: SummaryFirst }
export default {
  name: 'IdeasPage',
  computed: {
    current() {
      const { concept } = this.$route.params
      return Object.hasOwn(map, concept) ? map[concept] : null
    },
    list() {
      return [
        { id: 'wizard', title: '1. Guided interview' },
        { id: 'split', title: '2. Live split calculator' },
        { id: 'chat', title: '3. Conversational' },
        { id: 'summary', title: '4. Summary-first cards' }
      ]
    }
  }
}
</script>

<style>
.proto-banner { margin: 0; padding: 8px 16px; background: #fef9c3; color: #854d0e; font-size: 12px; text-align: center; }
.idx { max-width: 480px; margin: 40px auto; display: grid; gap: 12px; padding: 0 16px; }
.ideas .ask-lawyer { display: inline-block; margin-top: 16px; font-size: 14px; font-weight: 600; }
</style>
