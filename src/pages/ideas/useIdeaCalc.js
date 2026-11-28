import { reactive, computed } from 'vue'
import { calculateTaxForYear } from '@/utils/taxEngine.js'

export const YEARS = [
  { id: '2025-26', label: 'FY 2025-26' },
  { id: '2026-27', label: 'FY 2026-27' }
]

export const bdt = (n) => '৳ ' + Math.round(n || 0).toLocaleString('en-BD')

// Throwaway prototype state. Sample defaults, real engine (calculateTaxForYear), no tax logic changes.
export function useIdeaCalc(initial = {}) {
  const form = reactive({
    year: '2026-27',
    monthlyGross: 80000,
    investments: 100000,
    tds: 0,
    ...initial
  })
  const result = computed(() => {
    try {
      return calculateTaxForYear({
        year: form.year,
        income: { gross_salary: Number(form.monthlyGross) || 0, period: 'monthly' },
        investments: Number(form.investments) || 0,
        tds: Number(form.tds) || 0
      })
    } catch (e) {
      return null
    }
  })
  return { form, result }
}
