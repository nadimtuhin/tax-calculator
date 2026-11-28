/**
 * Educational articles on Bangladesh personal income tax.
 *
 * Statutory references:
 *  - Income Tax Act, 2023 (Act No. XII of 2023), Authentic English Text (S.R.O. No. 404-Law/2025),
 *    published by National Board of Revenue (NBR):
 *    https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf
 *  - Section 2(15) "income year" (আয় বর্ষ) & Section 2(24) "assessment year" (করবর্ষ)
 *  - Section 2(23)(a) "Tax Day" (কর দিবস)
 *  - Section 78 "General tax rebate in respect of certain investments and expenditure"
 *    as amended by the Finance Act, 2024 (Act No. IX of 2024), Section 61
 *  - Sixth Schedule Part 3 (eligible investments and allowable expenditure)
 *  - Section 166 (Return of income) & Section 167 (Statement of assets and liabilities)
 *
 * Not tax advice. General educational information only.
 */

const REMITTANCE_TAX_SOURCE =
  'Income Tax Act, 2023 — NBR authentic English text, Sections 26, 166 and 167, and Sixth Schedule Part 1, Paragraph 21: https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf'
const SERVICE_EXPORT_SOURCE =
  'Bangladesh Bank FEPD-1 Circular No. 26 (30 July 2026), Parts I and K: https://www.bb.org.bd/mediaroom/circulars/fepd/jul302026fepd-126e.pdf'

const BANK_BRANCH_STEP =
  'Ask your receiving bank’s foreign exchange desk what proof it can issue for the specific transfer. Bring the payout date, amount, reference, bank statement, and any client invoice, contract, or platform statement that explains the underlying payment. The bank can advise whether a credit advice or encashment certificate is available.'

const REMITTANCE_TAX_CONTEXT = {
  heading: 'Bangladesh tax and reporting',
  content: [
    'Section 26 generally includes income from within and outside Bangladesh for residents, subject to the Act. For non-residents, it generally covers income that arises in Bangladesh or is received there, including income the Act treats as arising or being received there. The provider or payout method alone does not determine tax treatment.',
    'Sixth Schedule Part 1, Paragraph 21 covers specified business activities, including IT freelancing, from 1 July 2024 through 30 June 2027. It requires all income, expenditure, and investment of the business to go through bank transfers. Check whether your activity and transactions qualify before treating earnings as exempt.',
    'Section 166 sets out when a return is required. Section 167 can require an individual to file a statement of assets and liabilities, for example if they own an asset abroad during the income year or total assets exceed Tk 50 lakh at year end. Review the full provisions and exceptions for the assessment year.',
  ],
}

const REMITTANCE_DISCLAIMER = {
  heading: 'Disclaimer',
  content: [
    'This guide provides general information only. Confirm current provider terms and applicable foreign exchange rules with the provider and receiving bank, and consult a qualified tax professional about your filing obligations.',
  ],
}

export const BLOG_POSTS = [
  {
    slug: 'fiscal-year-vs-assessment-year-bangladesh',
    title: 'Fiscal Year vs Assessment Year in Bangladesh Income Tax',
    excerpt:
      'Why the year you earn income and the year you file it are different, and how Section 2 of the Income Tax Act, 2023 defines each.',
    citations: [
      'Income Tax Act, 2023 (Act No. XII of 2023), Section 2(15) "income year", Section 2(24) "assessment year", Section 2(23)(a) "Tax Day" — NBR authentic text (S.R.O. 404-Law/2025): https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf',
    ],
    sections: [
      {
        heading: 'Two years, one income cycle',
        content: [
          'Bangladesh tax law distinguishes between the period in which income is earned and the period in which it is formally returned and assessed. The **income year** (আয় বর্ষ) is the financial year during which you receive your earnings. The **assessment year** (করবর্ষ) is the statutory period immediately following that income year during which tax liability is assessed.',
          'Under Section 2(24) of the Income Tax Act, 2023, the assessment year is defined as the twelve-month period commencing on the 1st of July each year. Section 2(15) defines the income year for individuals as the financial year immediately preceding that assessment year (1 July through 30 June).',
        ],
      },
      {
        heading: 'Concrete mapping: FY vs AY',
        content: [
          '• **Income Year 2024–25 (FY 2024–25):** Runs from 1 July 2024 to 30 June 2025. It is filed and assessed in **Assessment Year 2025–26 (AY 2025–26)**.',
          '• **Income Year 2025–26 (FY 2025–26):** Runs from 1 July 2025 to 30 June 2026. It is filed and assessed in **Assessment Year 2026–27 (AY 2026–27)**.',
          'Our interactive calculator defaults to the active income year label (such as FY 2025–26) so you can enter the salary and investments you are currently receiving or forecasting.',
        ],
      },
      {
        heading: 'Tax Day statutory deadline',
        content: [
          'Under Section 2(23)(a) of the Income Tax Act, 2023, "Tax Day" for an individual taxpayer is the **30th day of November** following the end of the income year.',
          'The National Board of Revenue (NBR) periodically publishes circulars regarding return submission windows and any official filing extensions. Taxpayers should consult current NBR notifications for their specific filing year.',
        ],
      },
      {
        heading: 'Interactive calculator',
        content: [
          'Use our free calculator to test how your salary components and deductions map to your exact tax liability for both FY 2025–26 and FY 2026–27.',
        ],
      },
      {
        heading: 'Disclaimer',
        content: [
          'This article is general educational information, not formal tax or legal advice. If you face special residency classifications, notices, or complex business income, consult a qualified Bangladesh tax advocate or verified NBR publications.',
        ],
      },
    ],
  },
  {
    slug: 'section-78-investment-rebate-bangladesh',
    title: 'Section 78 Investment Rebate: How the Limit Is Computed',
    excerpt:
      'The statutory three-part limit used for individual investment tax rebate under Section 78 of the Income Tax Act, 2023 and Finance Act amendments.',
    citations: [
      'Income Tax Act, 2023 (Act No. XII of 2023), Section 78 as amended by Finance Act, 2024 (Act No. IX of 2024), Section 61, and Sixth Schedule Part 3 — NBR authentic text: https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf',
    ],
    sections: [
      {
        heading: 'Rebate vs exemption: direct tax reduction',
        content: [
          'A **tax rebate** directly reduces the final tax amount payable to the government (a taka-for-taka reduction). In contrast, an **exemption** reduces total gross income before tax slabs are applied.',
          'Under Section 78 of the Income Tax Act, 2023, resident individuals and non-resident Bangladeshi individuals who invest in eligible instruments are entitled to an investment tax rebate deducted from their computed tax.',
        ],
      },
      {
        heading: 'The statutory three-part formula',
        content: [
          'Under Section 78(1) and (2) as amended by Section 61 of the Finance Act, 2024, the allowable rebate is the **lowest** of the following three amounts:',
          '1. **3% of taxable income (0.03 × A):** Where "A" is total taxable income excluding tax-exempt earnings, income taxed at reduced concessionary rates, partnership share income, and final minimum tax amounts under Section 163.',
          '2. **10% of qualifying investment (0.10 × B):** Where "B" is the total allowable investment and expenditure incurred during the income year under Part 3 of the Sixth Schedule (amended from 15% to 10% by Finance Act 2024).',
          '3. **BDT 7,50,000:** The statutory ceiling for individual rebate (amended from BDT 10,00,000 by Finance Act 2024).',
        ],
      },
      {
        heading: 'Worked numerical example',
        content: [
          'Suppose an individual has taxable income ("A") of BDT 15,00,000 and total eligible investments ("B") of BDT 2,50,000:',
          '• 3% of taxable income = BDT 45,000',
          '• 10% of eligible investment = BDT 25,000',
          '• Statutory cap = BDT 7,50,000',
          'The lowest of the three figures is **BDT 25,000**. This amount is deducted directly from the computed gross tax liability.',
        ],
      },
      {
        heading: 'Qualifying investments under Sixth Schedule Part 3',
        content: [
          'Allowable instruments under Part 3 of the Sixth Schedule include approved employee provident funds, deposit pension schemes (DPS) within statutory monthly limits, life insurance policies, government securities, and listed securities.',
        ],
      },
      {
        heading: 'Disclaimer',
        content: [
          'This guide provides educational context on how Section 78 is structured. Statutory schedules and circulars are subject to legislative amendment. Always verify against the official NBR text or consult a licensed tax professional.',
        ],
      },
    ],
  },
  {
    slug: 'prepare-income-tax-return-process-bangladesh',
    title: 'Preparing Your Individual Return: A Process Checklist',
    excerpt:
      'A practical documentation checklist for salaried individuals before filing under the Income Tax Act, 2023.',
    citations: [
      'Income Tax Act, 2023 (Act No. XII of 2023), Section 2(23)(a) "Tax Day", Section 166 "Return of income", and Section 167 "Statement of assets and liabilities" — NBR authentic text (S.R.O. 404-Law/2025): https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf',
    ],
    sections: [
      {
        heading: 'Gather income year records',
        content: [
          'Collect all documentation spanning 1 July through 30 June of the relevant income year:',
          '• **Salary and tax deduction statement:** An official certificate or breakdown from your employer detailing gross salary, allowances, and tax deducted at source.',
          '• **Bank certificates:** Profit or interest statements showing gross return and tax deducted at source.',
          '• **Investment certificates:** Official deposit statements or receipts for qualifying investments under Sixth Schedule Part 3 (such as DPS, provident fund, insurance, or treasury bonds).',
        ],
      },
      {
        heading: 'Statement of assets and liabilities (Section 167)',
        content: [
          'Under Section 167 of the Income Tax Act, 2023, submission of a Statement of Assets and Liabilities (Form IT-10B) may be required depending on statutory net wealth thresholds and prescribed asset criteria (such as ownership of motor vehicles or real property).',
          'Taxpayers should review current NBR filing guidelines or consult the prescribed return package to verify if IT-10B submission applies to their individual profile.',
        ],
      },
      {
        heading: 'Calendar your filing timeline',
        content: [
          'Individual returns under Section 166 are due by Tax Day (30 November under Section 2(23)(a)), unless an official extension is notified by NBR. Gathering documents well in advance of Tax Day helps ensure accurate reconciliation between employer certificates and bank deduction records.',
        ],
      },
      {
        heading: 'When to seek licensed counsel',
        content: [
          'If your return involves complex asset reconciliations, multiple business streams, or assessment notices from tax authorities, consider consulting an independent licensed advocate or income tax practitioner. Visit our Ask a lawyer page for details.',
        ],
      },
      {
        heading: 'Disclaimer',
        content: [
          'This checklist is a general operational guide for salaried taxpayers and does not constitute formal legal or tax counsel.',
        ],
      },
    ],
  },
  {
    slug: 'nsave-remittance-tax-bangladesh-guide',
    title: 'nsave for Bangladesh Freelancers: USD Accounts, Local Payouts, and Tax Compliance',
    excerpt: 'How nsave USD receiving details work, what to retain for a Bangladesh bank payout, and how to check the tax and foreign exchange rules.',
    yearScope: 'Income Year 2024–25 (AY 2025–26)',
    citations: [
      REMITTANCE_TAX_SOURCE,
      SERVICE_EXPORT_SOURCE,
      'nsave Help Center — Receive ACH in Bangladesh and Pakistan: https://intercom.help/nsave_help_center/en/articles/12335836-receive-ach-in-bangladesh-and-pakistan',
      'nsave Help Center — Download a statement or transfer confirmation: https://intercom.help/nsave_help_center/en/articles/15307521-how-to-download-a-statement-or-transfer-confirmation',
      'nsave Help Center — Bangladesh Government 2.5% Incentive: https://intercom.help/nsave_help_center/en/articles/12753077-bangladesh-government-2-5-incentive',
    ],
    sections: [
      {
        heading: 'Receiving USD and paying out to Bangladesh',
        content: [
          'nsave documents USD ACH receiving details for eligible users in Bangladesh. Check the sender and payment type your account can accept, and review the quoted fees, exchange rate, and payout method in the app before transferring.',
          'Before using an overseas account for service earnings, ask a Bangladesh Authorized Dealer whether the arrangement meets the repatriation and reporting rules for your transactions. Bangladesh Bank’s consolidated export circular addresses platform accounts, payment providers, and retention of eligible proceeds through an Exporters’ Retention Quota account.',
        ],
      },
      REMITTANCE_TAX_CONTEXT,
      {
        heading: 'Records for your receiving bank',
        content: [
          'Download the nsave statement and the transfer confirmation. Keep the original client or platform records so the receiving bank can match the local credit to the underlying earnings.',
          BANK_BRANCH_STEP,
          'The 2.5% scheme that nsave describes is for qualifying overseas wage remittances. A transfer confirmation can support the bank’s review. Eligibility depends on the underlying payment and the scheme rules.',
        ],
      },
      REMITTANCE_DISCLAIMER,
    ],
  },
  {
    slug: 'ifastgb-remittance-tax-bangladesh-guide',
    title: 'iFAST Global Bank: UK Accounts and Remittance Records for Bangladesh',
    excerpt: 'How to document an iFAST transfer to Bangladesh and what to check before using a foreign account for service export proceeds.',
    yearScope: 'Income Year 2024–25 (AY 2025–26)',
    citations: [
      REMITTANCE_TAX_SOURCE,
      SERVICE_EXPORT_SOURCE,
      'iFAST Global Bank — International Payments and EzRemit: https://www.ifastgb.com/transfer/international-payment',
      'iFAST Global Bank — Personal banking terms: https://www.ifastgb.com/assets/static-file/tnc/Personal%20Banking%20Terms%20and%20Conditions%20Effective%20From%2027%20March%202025.pdf',
    ],
    sections: [
      {
        heading: 'iFAST accounts and transfers',
        content: [
          'iFAST Global Bank is a UK bank authorised by the Prudential Regulation Authority and regulated by the Financial Conduct Authority and the Prudential Regulation Authority. Its UK Financial Services Register number is 716167.',
          'The bank offers multi-currency accounts and lists EzRemit and international payments among its services. Ask iFAST about account eligibility and confirm the actual fees, exchange rate, and Bangladesh payout options for the proposed transfer.',
        ],
      },
      REMITTANCE_TAX_CONTEXT,
      {
        heading: 'Records for your receiving bank',
        content: [
          'Keep your iFAST account statement and payment confirmation. For an international wire, ask the sending bank what tracking reference or payment advice it can supply.',
          BANK_BRANCH_STEP,
          'Before routing service export proceeds through a foreign account, discuss your arrangement with a Bangladesh Authorized Dealer. Provider availability does not establish that a transfer meets Bangladesh’s foreign exchange requirements.',
        ],
      },
      REMITTANCE_DISCLAIMER,
    ],
  },
  {
    slug: 'wise-remittance-tax-bangladesh-guide',
    title: 'Wise Remittance to Bangladesh: BDT Payouts, Tax Rules, and Transfer Proof',
    excerpt: 'Which BDT payouts Wise supports, why its consumer BDT route excludes business transfers, and what transfer documents to keep.',
    yearScope: 'Income Year 2024–25 (AY 2025–26)',
    citations: [
      REMITTANCE_TAX_SOURCE,
      SERVICE_EXPORT_SOURCE,
      'Wise Help Centre — Guide to BDT transfers: https://wise.com/help/articles/2932161/guide-to-bdt-transfers',
      'Wise Help Centre — How to download a transfer confirmation: https://wise.com/help/articles/2977946/how-do-i-download-a-transfer-confirmation',
      'Wise Help Centre — Where to live to hold money with Wise: https://wise.com/help/articles/2813542/where-do-i-need-to-live-to-hold-money-with-wise',
    ],
    sections: [
      {
        heading: 'BDT payouts and transfer limits',
        content: [
          'Wise lists bank accounts, bKash, and Nagad as BDT payout options. Check the current delivery estimate, limit, exchange rate, and fees for your chosen payout before sending. Wise lists eligible countries for holding balances separately from its payout destinations.',
          'Wise’s BDT transfer guide says business transfers to BDT are unavailable through the consumer service described there. For client or freelance payments, confirm a permitted service-export route with an Authorized Dealer instead of treating a business payment as a personal transfer.',
        ],
      },
      REMITTANCE_TAX_CONTEXT,
      {
        heading: 'Transfer confirmation and wage remittances',
        content: [
          'The sender can download a confirmation after Wise completes the transfer. A recipient who needs it can ask the sender for a copy, then retain it alongside the receiving account or wallet entry.',
          BANK_BRANCH_STEP,
          'Wise describes the 2.5% cash incentive as a programme for Bangladeshi nationals working abroad and remitting wages. Check the documentation and eligibility rules for the specific transfer.',
        ],
      },
      REMITTANCE_DISCLAIMER,
    ],
  },
  {
    slug: 'upwork-remittance-tax-bangladesh-guide',
    title: 'Upwork Remittance to Bangladesh: Withdrawals, Tax, and Earnings Records',
    excerpt: 'How to document Upwork payouts to Bangladesh, including local bank withdrawals and alternatives to the retired Certificate of Earnings.',
    yearScope: 'Income Year 2024–25 (AY 2025–26)',
    citations: [
      REMITTANCE_TAX_SOURCE,
      SERVICE_EXPORT_SOURCE,
      'Upwork Support — Direct to Local Bank: https://support.upwork.com/hc/en-us/articles/211063888-How-to-withdraw-earnings-with-Direct-to-Local-Bank',
      'Upwork Support — Withdrawal fees, limits, and timing: https://support.upwork.com/hc/en-us/articles/211060578-What-are-the-fees-limits-and-timing-of-Direct-to-Local-Bank-payments',
      'Upwork Support — Earnings documentation and Certificate of Earnings retirement: https://support.upwork.com/hc/en-us/articles/211063928-How-to-get-a-Certificate-of-Earnings',
    ],
    sections: [
      {
        heading: 'Withdrawing earnings',
        content: [
          'Upwork lists Bangladesh among its Direct to Local Bank destinations and lists a US$0.99 withdrawal fee for this method. Check your account for available methods and the current fees, exchange rate, and settlement estimate, including any receiving-bank fee.',
          'Ask the receiving bank whether it can document the specific withdrawal as service-export proceeds before choosing a payout method. The applicable evidence depends on how the payment is routed.',
        ],
      },
      REMITTANCE_TAX_CONTEXT,
      {
        heading: 'Proof of work and payments',
        content: [
          'Upwork says its Certificate of Earnings is no longer available. It offers billings and earnings reports and a transaction history export. Keep those reports with your contracts, applicable tax forms, and bank statements to match payments and platform deductions.',
          BANK_BRANCH_STEP,
          'For eligible service-export receipts routed through participating mobile financial service or payment service providers, Bangladesh Bank’s consolidated circular allows an Authorized Dealer to issue an electronic encashment certificate under the stated screening and documentation rules. Ask your provider or bank whether the particular credit qualifies.',
        ],
      },
      REMITTANCE_DISCLAIMER,
    ],
  },
];

export function getBlogPost(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
