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

const BANK_BRANCH_STEP =
  'Practical First Step — Visit Your Receiving Bank Branch: A practical primary step for obtaining documentation of inward remittances in Bangladesh is to visit your receiving commercial bank branch in person (specifically the foreign exchange / trade operations desk) and request an inward remittance certificate or credit advice. Downloaded statements, transfer confirmations, or platform certificates are supporting evidence to prove earnings origin, but bank-issued documentation from an Authorised Dealer bank is commonly requested by tax authorities to verify foreign receipts. Issuance is subject to bank compliance discretion, transaction classification, and applicable purpose coding, and is not automatically guaranteed solely by presenting provider documents. Turnaround times vary widely by institution, branch, settlement rail, and purpose classification: for example, the site owner reports from personal experience that obtaining remittance certificates took 14 days at Eastern Bank PLC (EBL), 7 days at Dutch-Bangla Bank (DBBL), and a couple of hours at City Bank. Note that these turnaround times reflect owner-reported personal experiences only, not an official bank policy, guaranteed timeline, or universal service level agreement; processing time depends on individual branch compliance procedures and case complexity.'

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
    excerpt:
      'A plain-English guide to using nsave non-resident USD accounts from Bangladesh: ACH receiving from platforms, BDT withdrawals, tax rules under Income Tax Act 2023, and how to obtain encashment certificates.',
    checkDate: '2026-11-08',
    yearScope: 'Income Year 2024–25 (AY 2025–26)',
    citations: [
      'Income Tax Act, 2023 (Act No. XII of 2023), Section 26(1)(a) (Scope of total income), Section 2(45) (Residence definition, S.R.O. 404-Law/2025), Section 76 (Exemptions), Section 166 (Return of income), Section 167 (Statement of assets and liabilities), and Sixth Schedule Part 1 Paragraph 21 — NBR authentic text (S.R.O. 404-Law/2025): https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf',
      'Bangladesh Bank Foreign Exchange Policy Department (FEPD) Circular No. 31 (16 November 2022) — Encashment certificate against inward remittances on account of ITES exports: https://www.bb.org.bd/mediaroom/circulars/fepd/nov162022fepd31e.pdf',
      'nsave Help Center — How to download a statement or transfer confirmation (August 2026): https://intercom.help/nsave_help_center/en/articles/15307521-how-to-download-a-statement-or-transfer-confirmation',
      'nsave Help Center — Bangladesh Government 2.5% Incentive (September 2026): https://intercom.help/nsave_help_center/en/articles/12753077-bangladesh-government-2-5-incentive',
    ],
    sections: [
      {
        heading: 'What nsave is and how it functions',
        content: [
          'According to published provider documentation (subject to account eligibility, corridor rules, KYC, and current terms), nsave is an international fintech platform providing non-resident digital USD accounts for individuals in emerging markets, including Bangladesh. It assigns users individual US Automated Clearing House (ACH) routing and account numbers through partner financial institutions, allowing them to receive direct domestic USD transfers from platforms such as Upwork, Fiverr, Deel, and international clients.',
          'Important regulatory distinction: nsave is a financial technology company, not a chartered bank. Deposits are not protected by the UK Financial Services Compensation Scheme (FSCS) or Bangladesh deposit insurance. Accounts are opened on an individual basis outside the local Bangladeshi banking system and do not replace a full-service Bangladeshi bank account.',
          'Foreign Exchange Regulation and Repatriation Note: Under the Foreign Exchange Regulation Act, 1947 and Bangladesh Bank guidelines (GFET), Bangladesh residents are subject to foreign exchange controls regarding holding foreign currency balances offshore. Export proceeds from services rendered in Bangladesh must generally be repatriated through formal banking channels within prescribed timelines. Retaining service earnings offshore without Bangladesh Bank permission carries regulatory non-compliance risks under foreign exchange laws, independent of tax liability. Consult an Authorised Dealer bank or qualified legal adviser.',
        ],
      },
      {
        heading: 'Account opening and eligibility for Bangladesh residents',
        content: [
          'According to published provider terms, Bangladeshi residents who are at least 18 years old can apply online through the nsave mobile app using a valid Bangladeshi passport or National ID (NID), subject to identity verification and provider onboarding approval.',
          'Local payout availability must not be confused with domestic banking status. While nsave allows Bangladeshi residents to open individual accounts, it operates offshore. Users cannot use nsave to hold Bangladeshi Taka (BDT) balances or bypass Bangladesh Bank foreign exchange reporting requirements when repatriating earnings.',
        ],
      },
      {
        heading: 'Inward receiving and local BDT payout rails',
        content: [
          'To receive funds, freelancers provide their nsave US ACH routing and account numbers on freelance marketplaces. Platform payouts via ACH arrive at zero receiving fee on nsave according to published provider terms.',
          'To withdraw earnings to Bangladesh, users initiate an outward transfer in the app. According to provider documentation, payout channels are coordinated through local payment networks and Authorised Dealer commercial banks in Bangladesh, with delivery timing dependent on domestic interbank settlement windows.',
          'Fees and FX spreads: The standard nsave plan carries no monthly maintenance fee according to published pricing schedules. While platform transfers in USD are received without surcharge, nsave applies a retail foreign exchange markup on the currency conversion from USD to BDT. Users should review the effective exchange rate displayed in the app prior to confirming a withdrawal.',
        ],
      },
      {
        heading: 'Bangladesh tax treatment under Income Tax Act, 2023',
        content: [
          'Tax liability depends on underlying income source and residency, not the transfer application: Under Section 26(1)(a) of the Income Tax Act, 2023, the total income of an individual who is a tax resident of Bangladesh includes worldwide income (all income derived from whatever source that accrues, arises, or is received inside or outside Bangladesh during the income year). In contrast, non-residents are assessed under Section 26(1)(b) solely on income that accrues, arises, or is received inside Bangladesh. Under Section 2(45) of the Income Tax Act, 2023 (Authentic English Text, S.R.O. 404-Law/2025), tax residency is determined primarily by statutory physical presence criteria (such as minimum 183 days in Bangladesh during the income year under clause (a)(i), or 90 days in the year having been present 365 days or more during the preceding four years under clause (a)(ii)). Simply retaining USD inside an offshore fintech account does not defer or eliminate Bangladesh tax liability for a tax resident.',
          'Sixth Schedule IT/ITES Exemption: Business income from qualifying software development and information technology-enabled services (ITES) is exempt from income tax through 30 June 2027 under Sixth Schedule Part 1, Paragraph 21 (as amended by the Finance Act, 2024). Under statutory conditions, this exemption requires that business receipts and transactions flow through formal banking channels (bank transfer). Taxpayers must verify whether their specific services match the closed statutory list of eligible ITES activities with their tax adviser.',
          'Mandatory Return Filing (Section 166) & Asset Reporting (Section 167): Under Section 166 of the Income Tax Act, 2023, individuals must file an annual income tax return when statutory criteria are met (such as taxable income exceeding the maximum tax-free threshold, possessing a registered e-TIN, or being a shareholder director of a company). Under Section 167, submission of a Statement of Assets and Liabilities (Form IT-10B) is mandatory for individual taxpayers meeting statutory conditions (including total assets exceeding Tk 50,00,000 on the last day of the income year, owning a motor vehicle, investing in a house or apartment in a city corporation area in the relevant year, owning foreign assets or offshore accounts, or being a shareholder director of a company). Taxpayers holding offshore digital balances or foreign assets must fully declare them on Form IT-10B for their assessment year.',
          'Remittance Incentives vs Service Export Facilities: While nsave help documentation references the Bangladesh Government 2.5% cash incentive on inward remittances, taxpayers must note that this administrative incentive is established under central bank circulars for wage earners employed abroad. Domestic freelancers exporting services from Bangladesh do not qualify under the expatriate wage-earner scheme, but may independently inquire with their Authorised Dealer bank regarding separate export facilities (such as Exporter\'s Retention Quota / ERQ accounts or export realization incentives) applicable to service exports.',
        ],
      },
      {
        heading: 'Actionable certificate and proof guidance',
        content: [
          BANK_BRANCH_STEP,
          'Tax authorities (NBR) require concrete documentation to corroborate exempt income and verify inward remittances. The required documents work together as a collaborative evidentiary chain:',
          '1. Provider Confirmation (nsave): Download official account statements (PDF/CSV) and per-transfer PDF confirmations from the app (Transfers → select transaction → Download PDF Confirmation). This corroborates the foreign sender, date of overseas debit, and transaction reference.',
          '2. SWIFT MT103 / UETR Availability: When withdrawing via nsave local partner payout (MTB/bKash), transfers are settled via domestic clearing mechanisms. An individual SWIFT MT103 message with a UETR reference is typically not available to the end beneficiary. SWIFT messages exist only when funds are wired internationally via correspondent banking.',
          '3. Receiving Bank Encashment Certificate: Official confirmation of foreign proceeds realization is issued by the receiving Authorised Dealer bank in Bangladesh. Under Bangladesh Bank FE Circular No. 31 (16 November 2022), designated settlement banks can issue electronic encashment certificates with QR codes for ITES export proceeds received via Mobile Financial Services (MFSPs). For direct commercial bank credits, the receiving Authorised Dealer bank branch issues an Inward Remittance Credit Advice or Proceeds Realization Certificate (PRC), subject to transaction classification, purpose coding, and bank compliance policy.',
          'How to request proof from your bank: Contact your receiving bank branch trade desk. Submit your nsave PDF transfer confirmation, transaction reference number, credit date, exact BDT amount, client invoice/contract, and specify the relevant purpose code for ITES export proceeds (Bangladesh Bank foreign exchange classification) to retain bank documentation for Sixth Schedule exemption records.',
        ],
      },
      {
        heading: 'Disclaimer',
        content: [
          'This guide provides educational and informational context on Bangladesh tax legislation and fintech remittance workflows as of November 2026. It does not constitute formal legal or tax counsel. Consult an independent licensed tax advocate or verify notifications published by the National Board of Revenue and Bangladesh Bank for your specific assessment circumstances.',
        ],
      },
    ],
  },
  {
    slug: 'ifastgb-remittance-tax-bangladesh-guide',
    title: 'iFAST Global Bank (ifastgb) for Bangladesh Residents: UK Banking, Remittances, and Tax Compliance',
    excerpt:
      'A plain-English guide to iFAST Global Bank UK accounts for Bangladesh residents: verified PRA/FCA regulatory identity, eligibility, cross-border remittances, tax rules under Income Tax Act 2023, and encashment certificate realities.',
    checkDate: '2026-11-08',
    yearScope: 'Income Year 2024–25 (AY 2025–26)',
    citations: [
      'Income Tax Act, 2023 (Act No. XII of 2023), Section 26 (Scope of total income), Section 2(45) (Residence definition, S.R.O. 404-Law/2025), Section 76 (Exemptions), Section 166 (Return of income), Section 167 (Statement of assets and liabilities), and Sixth Schedule Part 1 Paragraph 21 — NBR authentic text (S.R.O. 404-Law/2025): https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf',
      'iFAST Global Bank Limited — UK Regulated Bank Terms & Conditions Governing Personal Bank Accounts and Services (FRN: 716167): https://www.ifastgb.com/assets/static-file/tnc/Personal%20Banking%20Terms%20and%20Conditions%20Effective%20From%2027%20March%202025.pdf',
      'iFAST Global Bank Limited — Personal Bank Account Fee Information Document: https://www.ifastgb.com/assets/static-file/feeschedule/iGB%20Personal%20Bank%20Account%20Fee%20Information%20Document%2027%20Mar%202025.pdf',
      'Bangladesh Bank Foreign Exchange Policy Department (FEPD) Circular No. 31 (16 November 2022) — Encashment certificate against inward remittances: https://www.bb.org.bd/mediaroom/circulars/fepd/nov162022fepd31e.pdf',
    ],
    sections: [
      {
        heading: 'Verified identity and regulatory status of iFAST Global Bank',
        content: [
          'According to the UK Financial Services Register (FRN: 716167), iFAST Global Bank Limited (trading as iFAST Global Bank) is a UK bank authorised by the Prudential Regulation Authority (PRA) and regulated by both the Financial Conduct Authority (FCA) and the PRA. It is entered on the register under reference number 716167, with registered office at SQB, 77 Marsh Wall, London E14 9SH, United Kingdom (Company No. 04797759). It is a subsidiary of Singapore-based iFAST Corporation Ltd.',
          'Critical jurisdictional fact: iFAST Global Bank holds a UK banking license only. It has NO banking license, physical branch, liaison office, or subsidiary in Bangladesh. Services provided to residents in Bangladesh operate strictly on a cross-border offshore basis. The bank is not subject to regulatory supervision by Bangladesh Bank.',
          'Foreign Exchange Regulation and Repatriation Note: Under the Foreign Exchange Regulation Act, 1947 and Bangladesh Bank guidelines (GFET), Bangladesh residents are subject to foreign exchange controls regarding holding foreign currency balances offshore. Export proceeds from services rendered in Bangladesh must generally be repatriated through formal banking channels within prescribed timelines. Retaining service earnings offshore without Bangladesh Bank permission carries regulatory non-compliance risks under foreign exchange laws, independent of tax liability. Consult an Authorised Dealer bank or qualified legal adviser.',
        ],
      },
      {
        heading: 'Account eligibility and opening rules for Bangladesh residents',
        content: [
          'According to published provider terms (subject to current onboarding policies and risk assessment), iFAST Global Bank offers a Multi-Currency Current Account supporting deposits in GBP, USD, EUR, HKD, SGD, CNH, and JPY. While physical debit cards are restricted to UK residents, UK residency is NOT required to open and operate the multi-currency personal deposit account.',
          'Bangladeshi citizens residing in Bangladesh who are 18 or older may apply online via the provider platform according to published documentation, subject to identity verification, address documentation, source of funds evidence, and provider discretionary approval. United States persons (citizens, Green Card holders, and US tax residents) are strictly excluded.',
          'First deposit condition: Initial funding must generally originate from a regulated bank account held in the applicant’s own verified name. Account approval is subject to discretionary risk assessment and is never guaranteed.',
        ],
      },
      {
        heading: 'Transfer mechanisms, fees, and payout rails to Bangladesh',
        content: [
          'According to published provider fee schedules and user guides (subject to corridor availability and banking rails): Inward funding: iFAST personal accounts accept inward transfers via UK Faster Payments, CHAPS, and international SWIFT in supported currencies. Inward SWIFT payments in account currency carry no receiving fee from iFAST according to its fee information schedule, although intermediary correspondent banks may deduct fees.',
          'Remitting to Bangladesh: According to iFAST documentation, cross-border transfers to Bangladesh can be initiated via third-party remittance partner rails or international SWIFT wire transfers to Bangladeshi Authorised Dealer banks, with delivery timing dependent on local clearing windows and correspondent banks.',
          'Costs and FX spreads: There is no monthly account maintenance fee under standard terms. Outward transfers to Bangladesh incur foreign exchange conversion spreads when converting foreign currency into BDT, plus applicable transfer charges depending on whether the EzRemit or SWIFT channel is selected.',
        ],
      },
      {
        heading: 'Bangladesh tax treatment under Income Tax Act, 2023',
        content: [
          'Tax residence determines scope of tax liability: Under Section 26(1)(a) of the Income Tax Act, 2023, an individual qualifying as a Bangladesh tax resident (defined under Section 2(45) based on physical presence criteria: minimum 183 days in Bangladesh in the income year under clause (a)(i), or 90 days in the year having been present 365 days or more over the preceding four years under clause (a)(ii)) is assessed on global worldwide income. In contrast, non-residents are assessed under Section 26(1)(b) solely on income that accrues, arises, or is received within Bangladesh. Holding funds in an offshore UK bank account does not exempt that income from Bangladesh taxation.',
          'Statement of Assets and Liabilities (Section 167): Under Section 167 of the Income Tax Act, 2023, submission of a Statement of Assets and Liabilities (Form IT-10B) is mandatory for individual taxpayers meeting statutory conditions (including total assets exceeding Tk 50,00,000 on the last day of the income year, owning a motor vehicle, investing in a house or apartment in a city corporation area in the relevant year, owning foreign assets or offshore accounts, or being a shareholder director of a company). Where Form IT-10B submission is triggered, all assets—including foreign bank accounts and offshore digital balances—must be fully declared. Taxpayers should consult an adviser to determine whether Form IT-10B filing is required for their assessment year.',
          'IT/ITES export income exemption: Income earned by resident tech professionals and businesses from qualifying software and ITES activities is exempt under Sixth Schedule Part 1, Paragraph 21 through 30 June 2027 (as amended by Finance Act, 2024), provided earnings are repatriated through formal banking channels and business transactions flow via bank transfers. Taxpayers must verify their specific activity against the closed statutory list with their tax adviser.',
          'Cash incentive applicability: Inward remittances from personal offshore bank accounts do not automatically qualify for the Bangladesh Government 2.5% wage earner cash incentive. Banks require documented evidence of overseas employment (such as an overseas work permit or BMET clearance) under central bank circulars. Domestic freelancers remitting funds from their own iFAST accounts are not overseas wage earners under central bank circulars, though they may consult their local bank regarding service export realization facilities.',
        ],
      },
      {
        heading: 'Actionable certificate and proof guidance',
        content: [
          BANK_BRANCH_STEP,
          'When justifying foreign funds or claiming tax exemptions before the NBR, proper documentation is essential as part of a collaborative evidentiary chain:',
          '1. Provider Documentation (iFAST): Download official monthly bank statements and per-transaction payment confirmation advices directly from iFAST Online Banking or the mobile app. These documents corroborate the account holder name, debit date, currency, and beneficiary bank details.',
          '2. Absence of iFAST-Specific Bangladesh Certificates: iFAST Global Bank is an offshore UK-regulated bank. Publicly available terms and documentation do not show iFAST issuing Bangladesh Bank-prescribed Encashment Certificates or Foreign Inward Remittance Advices. Inward remittance documentation must instead be requested from the receiving Authorised Dealer bank in Bangladesh.',
          '3. SWIFT MT103 / UETR: If you transfer funds from iFAST to Bangladesh via international SWIFT, request the SWIFT MT103 payment copy from iFAST customer support (clienthelp@ifastgb.com). This message contains the 36-character unique end-to-end transaction reference (UETR), which your Bangladeshi receiving bank can trace.',
          '4. Receiving Bank Encashment Certificate: Authoritative proof of inward remittance for Bangladesh tax authorities is obtained from the receiving Authorised Dealer bank in Bangladesh. Present your iFAST transfer advice, SWIFT MT103 (if applicable), and client service contract to your local bank trade desk to request an Inward Remittance Advice or Proceeds Realization Certificate (PRC), subject to transaction classification and bank compliance policy.',
        ],
      },
      {
        heading: 'Disclaimer',
        content: [
          'This guide is compiled for educational purposes based on verified public terms and tax statutes as of November 2026. It does not constitute formal legal, financial, or tax advice. Offshore account holders should consult an independent chartered accountant or licensed advocate regarding foreign asset reporting and NBR return compliance.',
        ],
      },
    ],
  },
  {
    slug: 'wise-remittance-tax-bangladesh-guide',
    title: 'Wise Remittance to Bangladesh: Transfer Limits, Tax Rules, and Encashment Proof',
    excerpt:
      'A plain-English guide to receiving Wise transfers in Bangladesh: BDT transfer limits, personal vs business restrictions, tax treatment under Income Tax Act 2023, and how to obtain an official bank encashment certificate (distinguishing India FIRC).',
    checkDate: '2026-11-08',
    yearScope: 'Income Year 2024–25 (AY 2025–26)',
    citations: [
      'Income Tax Act, 2023 (Act No. XII of 2023), Section 26(1)(a) (Scope of total income), Section 2(45) (Residence definition, S.R.O. 404-Law/2025), Section 76 (Exemptions), Section 166 (Return of income), Section 167 (Statement of assets and liabilities), and Sixth Schedule Part 1 Paragraph 21 — NBR authentic text (S.R.O. 404-Law/2025): https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf',
      'Bangladesh Bank Foreign Exchange Policy Department (FEPD) Circular No. 31 (16 November 2022) — Encashment certificate against inward remittances on account of ITES exports: https://www.bb.org.bd/mediaroom/circulars/fepd/nov162022fepd31e.pdf',
      'Wise Help Centre — Guide to BDT transfers: https://wise.com/help/articles/2932161/guide-to-bdt-transfers',
      'Wise Help Centre — How do I download a transfer confirmation?: https://wise.com/help/articles/2977946/how-do-i-download-a-transfer-confirmation',
    ],
    sections: [
      {
        heading: 'How Wise functions for Bangladesh: Remittance vs account eligibility',
        content: [
          'Wise (formerly TransferWise) operates as a licensed global money transmission service. For Bangladesh, Wise functions primarily as an inward payout conduit allowing international senders (clients, employers, or family members) to transfer Bangladeshi Taka (BDT) directly to local bank accounts, bKash, and Nagad wallets.',
          'Critical account restriction: According to published Wise documentation and current country availability, Bangladeshi residents CANNOT open a Wise multi-currency account to hold balances, obtain local USD/GBP/EUR receiving bank account details, or order a Wise debit card. Residents of Bangladesh are restricted from adding or holding BDT balances directly in Wise. The service operates strictly for cross-border delivery into Bangladesh.',
          'Personal vs business transfer restrictions: Under standard Wise consumer transfers to BDT, transactions are initiated on personal transfer rails and commonly processed as personal inward remittances. Wise terms distinguish personal transfers from commercial business payments.',
        ],
      },
      {
        heading: 'Transfer thresholds, delivery times, and transparent pricing',
        content: [
          'Payout limits: Published Wise Help Centre guidance notes transaction limits for BDT transfers (which may vary by recipient account type, banking rails, and corridor). Senders and recipients should check current limits and fees in the Wise application before initiating transfers.',
          'Processing time: Delivery speed depends on payout method and local clearing rails, with bank account transfers completing within several working days and mobile financial service credits typically arriving faster.',
          'Pricing structure: According to published Wise documentation, Wise utilizes the mid-market exchange rate without a hidden spread, charging a transparent upfront fee paid by the sender. While Wise charges no receiving fee, receiving banks or intermediaries in Bangladesh may apply standard interbank processing charges depending on account type.',
        ],
      },
      {
        heading: 'Bangladesh tax treatment under Income Tax Act, 2023',
        content: [
          'Tax treatment depends on underlying income nature: The National Board of Revenue classifies tax liability based on the character of the income under Section 26(1)(a) of the Income Tax Act, 2023, not whether it arrived via Wise or a traditional wire. Under Section 26(1)(a), residents are taxed on worldwide income, whereas non-residents are taxed under Section 26(1)(b) solely on income that accrues, arises, or is received in Bangladesh.',
          'Inward family remittances: The tax treatment of personal inward remittances depends on the legal nature of the transfer (whether the funds represent a gift, loan, family maintenance, or consideration for services). Genuine living maintenance sent by non-resident relatives from lawful overseas earnings is typically capital in nature and not treated as taxable income, but the taxpayer bears the burden of substantiating the remitter\'s non-resident status and the character of the transfer if queried by the NBR. Taxpayers receiving substantial sums should consult a licensed tax practitioner.',
          'Critical Compliance Warning for Freelancers: Because Wise BDT transfers arrive in Bangladesh coded as personal inward remittances, using Wise personal transfers to receive commercial client payments, export proceeds, or freelance earnings creates substantial regulatory and tax compliance risks. Wise terms prohibit business payments on personal rails, personal remittance credits lack the required export purpose codes under Bangladesh Bank foreign exchange regulations, and receiving funds under a personal classification may compromise an IT/ITES tax exemption claim before the NBR. Freelancers and digital exporters requiring verifiable export proceeds or statutory encashment certificates must receive earnings through dedicated commercial banking channels (such as an Authorised Dealer bank wire or Exporter\'s Retention Quota / ERQ account).',
          'Freelance & ITES Service Proceeds: If the transfer represents payment for freelance services or digital technology consultancy, it constitutes professional or business income. Qualifying technology services are exempt under Sixth Schedule Part 1, Paragraph 21 through 30 June 2027 (as amended by Finance Act 2024), provided all business receipts and transactions flow through banking channels. Taxpayers must verify whether their specific services match the closed statutory list of eligible ITES activities with their tax adviser.',
          'Mandatory Return Filing (Section 166) & Asset Reporting (Section 167): Under Section 166 of the Income Tax Act, 2023, individuals must file an annual income tax return when statutory criteria are met (such as taxable income exceeding the maximum tax-free threshold, possessing a registered e-TIN, or being a shareholder director of a company). Under Section 167, submission of a Statement of Assets and Liabilities (Form IT-10B) is mandatory for taxpayers meeting statutory conditions (including total assets exceeding Tk 50,00,000 on the last day of the income year, owning a motor vehicle, investing in a house or apartment in a city corporation area in the relevant year, owning foreign assets, or being a shareholder director of a company). Taxpayers with cross-border receipts or offshore accounts should consult an independent tax adviser to determine their exact return and asset reporting obligations.',
        ],
      },
      {
        heading: 'The 2.5% Government Wage Earners Cash Incentive',
        content: [
          'The Bangladesh government provides a 2.5% cash incentive on inward remittances sent by Bangladeshi wage earners working abroad through formal banking channels, administered under Bangladesh Bank circulars (not by direct income tax statute).',
          'Important distinction: The 2.5% incentive is established under central bank circulars for wage remittances sent by Bangladeshi wage earners employed abroad. Domestic freelancers exporting services from within Bangladesh fall under service export regulations and do not qualify under the expatriate wage-earner category. Receiving bank compliance rules govern incentive disbursement. Domestic service exporters may consult their Authorised Dealer bank regarding separate export realization facilities or retention quotas (such as ERQ accounts).',
        ],
      },
      {
        heading: 'Actionable certificate and proof guidance',
        content: [
          BANK_BRANCH_STEP,
          'Taxpayers requiring evidence of Wise remittances for NBR filings must navigate the following collaborative documentation steps:',
          '1. Wise Transfer Confirmation: Wise provides a PDF confirmation for every completed transfer. Note: Only the sender can download this document directly from Wise (Home → select transfer → Details → Get transfer confirmation). If you are the recipient, request this PDF from your sender. It contains the essential "banking partner reference" number.',
          '2. The India FIRC Misconception: Wise Help Centre documentation contains guides on requesting a Foreign Inward Remittance Certificate (FIRC). Freelancers must note that FIRC is an Indian regulatory document issued solely for transfers into India. Wise does NOT issue FIRCs or Encashment Certificates for Bangladesh.',
          '3. Local Banking Rails vs SWIFT MT103: Wise fulfills BDT transfers through local banking partners in Bangladesh. Because payouts move through partner settlement accounts, end beneficiaries do NOT receive a SWIFT MT103 or UETR message.',
          '4. Receiving Bank Inward Remittance Documentation: For Wise BDT transfers, recipients may request an Inward Remittance Credit Advice from their receiving commercial bank confirming the credited personal remittance funds. Note on purpose classification: Because standard Wise BDT payouts arrive as personal inward remittances, electronic encashment certificates under Bangladesh Bank FE Circular No. 31 (which applies specifically to IT/ITES export proceeds routed via MFSP settlement accounts) may not be available for personal-coded transfers. Freelancers requiring formal service export realization certificates should evaluate business banking rails.',
          'How to request inward credit documentation: Present the Wise transfer confirmation (highlighting the banking partner reference, date, and BDT amount) to your receiving bank branch trade operations desk to request an Inward Remittance Credit Advice for your personal inward remittance records. (Note: For IT/ITES commercial freelance export documentation, freelancers should use dedicated commercial export banking rails such as direct wire or ERQ accounts, rather than Wise personal transfers).',
        ],
      },
      {
        heading: 'Disclaimer',
        content: [
          'This guide provides educational context regarding Wise remittance rails and Bangladesh tax compliance as of November 2026. It is not formal tax or legal advice. Consult an independent tax practitioner or chartered accountant for specific filing situations.',
        ],
      },
    ],
  },
  {
    slug: 'upwork-remittance-tax-bangladesh-guide',
    title: 'Upwork Remittances to Bangladesh: Withdrawal Channels, Tax Rules, and Proof of Earnings',
    excerpt:
      'A comprehensive guide for Bangladeshi freelancers withdrawing Upwork earnings: Direct to Local Bank ($0.99), ACH, and Wire routes, tax treatment under Income Tax Act 2023, and how to obtain statutory encashment certificates.',
    checkDate: '2026-11-08',
    yearScope: 'Income Year 2024–25 (AY 2025–26)',
    citations: [
      'Income Tax Act, 2023 (Act No. XII of 2023), Section 26(1)(a) (Scope of total income), Section 2(45) (Residence definition, S.R.O. 404-Law/2025), Section 76 (Exemptions), Section 166 (Return of income), Section 167 (Statement of assets and liabilities), and Sixth Schedule Part 1 Paragraph 21 — NBR authentic text (S.R.O. 404-Law/2025): https://nbr.gov.bd/uploads/acts/Income_tax_act_2023.pdf',
      'Bangladesh Bank Foreign Exchange Policy Department (FEPD) Circular No. 31 (16 November 2022) — Encashment certificate against inward remittances: https://www.bb.org.bd/mediaroom/circulars/fepd/nov162022fepd31e.pdf',
      'Upwork Customer Support — How to withdraw earnings with Direct to Local Bank: https://support.upwork.com/hc/en-us/articles/211063888-How-to-withdraw-earnings-with-Direct-to-Local-Bank',
      'Upwork Customer Support — How to get a Certificate of Earnings: https://support.upwork.com/hc/en-us/articles/211063928-How-to-get-a-Certificate-of-Earnings',
      'Freelancers.gov.bd — Essential Documents Guidelines, Department of ICT: https://www.freelancers.gov.bd/essential-documents',
    ],
    sections: [
      {
        heading: 'Upwork withdrawal channels available in Bangladesh',
        content: [
          'According to published Upwork Help documentation (as of November 2026, subject to platform terms and corridor availability), Upwork offers several withdrawal channels for freelancers residing in Bangladesh to repatriate contract earnings:',
          '1. Direct to Local Bank (in BDT): Upwork transfers earnings directly to a Bangladeshi commercial bank account in BDT, subject to a platform withdrawal fee and currency conversion spread applied by its banking partners. Delivery timing depends on local clearing rails.',
          '2. US Bank Account (ACH): Upwork supports ACH transfers to US bank accounts at $0.00 platform fee. Bangladeshi freelancers access this route using digital non-resident USD accounts (such as nsave, ElevatePay, or Payoneer US receiving details), where eligible and supported under platform profile and payout policies.',
          '3. Wire Transfer (SWIFT): Upwork supports international wire transfer (subject to a flat platform wire fee, typically $30.00 USD) dispatched to local Authorised Dealer bank foreign currency accounts (such as an Exporter’s Retention Quota / ERQ or Private FC account). Minimum withdrawal thresholds apply per platform policy.',
          '4. Third-Party Wallets (Payoneer): Upwork supports transfers to third-party digital wallets, subject to platform and wallet fee schedules.',
          'Critical profile requirement: The name on your receiving bank account or digital wallet must match your verified legal name on Upwork exactly to prevent payment holds or compliance rejections.',
        ],
      },
      {
        heading: 'Fees, exchange rate spreads, and platform deductions',
        content: [
          'To calculate net income accurately, freelancers must distinguish between three layers of deductions:',
          '• Freelancer Service Fees: Upwork deducts its platform service fee from client billings before crediting available earnings. This fee is potentially deductible against business revenue under statutory conditions when calculating net taxable profit.',
          '• Withdrawal Fees: Direct to Local Bank ($0.99) or Wire ($30.00) fees are transactional costs incurred in repatriating earnings.',
          '• Foreign Exchange Margins: When using Direct to Local Bank, Upwork’s banking partner applies a retail currency exchange rate lower than the interbank rate. When withdrawing via Wire into an ERQ account, conversion occurs at the local receiving bank’s Authorised Dealer exchange rate.',
        ],
      },
      {
        heading: 'Bangladesh tax treatment under Income Tax Act, 2023',
        content: [
          'Worldwide taxation for Bangladesh tax residents: Under Section 26(1)(a) of the Income Tax Act, 2023, resident freelancers living in Bangladesh (qualifying as tax residents under Section 2(45) based on statutory physical presence thresholds) are taxable on worldwide income. In contrast, non-residents are assessed under Section 26(1)(b) solely on income that accrues, arises, or is received in Bangladesh. Withdrawing funds to an offshore digital wallet does not alter Bangladesh tax liability for a resident.',
          'United States Tax Form W-8BEN: Non-US freelancers maintain Form W-8BEN on Upwork to certify foreign status for US tax reporting purposes. Upwork does not withhold or remit Bangladesh taxes.',
          'Sixth Schedule IT/ITES Exemption: Business income from qualifying software development and information technology-enabled services (ITES) is exempt from income tax through 30 June 2027 under Sixth Schedule Part 1, Paragraph 21 (as amended by Finance Act, 2024), provided all business receipts and transactions are conducted through banking channels. Freelancers must verify whether their specific services match the closed statutory list of eligible ITES activities with their tax adviser.',
          'Mandatory Return Filing (Section 166) & Asset Reporting (Section 167): Under Section 166 of the Income Tax Act, 2023, individuals must file an annual income tax return when statutory criteria are met (such as taxable income exceeding the maximum tax-free threshold, possessing an e-TIN, or being a shareholder director of a company). Under Section 167, submission of a Statement of Assets and Liabilities (Form IT-10B) is mandatory for taxpayers meeting statutory conditions (including total assets exceeding Tk 50,00,000 on the last day of the income year, owning a motor vehicle, investing in a house or apartment in a city corporation area in the relevant year, owning foreign assets, or being a shareholder director of a company). Taxpayers with cross-border earnings or offshore accounts should keep records of marketplace billings and platform fees for income reporting, and declare foreign assets on Form IT-10B where required.',
          'Government Remittance Incentives: Upwork earnings represent service export proceeds from freelance activities performed in Bangladesh. Under central bank circulars, the 2.5% wage earner cash incentive applies to employment earnings sent by expatriates working abroad. Domestic service exporters fall under export realization regulations rather than the expatriate wage earner scheme. Freelancers should consult their Authorised Dealer bank regarding applicable export facilities or retention quotas (such as ERQ accounts).',
        ],
      },
      {
        heading: 'Actionable proof and certificate guidance',
        content: [
          BANK_BRANCH_STEP,
          'Filing returns and claiming IT/ITES exemptions before the NBR requires robust substantiation through a collaborative chain of evidence:',
          '1. Upwork Certificate of Earnings: Upwork generates an official "Certificate of Earnings" PDF (Reports → Certificate of Earnings). This document states your verified name, address, profile URL, and calculates gross earnings over 1, 3, 6, and 12 months. It provides supporting third-party documentation that your income originates from independent freelance contracts.',
          '2. Transaction History & Invoices: Download individual contract invoices and annual transaction history statements from Upwork (Reports → Transaction History). These show client identity, project descriptions, service fee deductions, and withdrawal references.',
          '3. Upwork India FIRC Portal Does Not Apply: Upwork Help articles regarding Foreign Inward Remittance Certificates (FIRC) are strictly applicable to freelancers in India. Upwork does NOT issue Bangladesh Encashment Certificates or FIRCs.',
          '4. Statutory Bangladesh Encashment Certificate: Authoritative proof of realization for NBR audits is an Inward Remittance Advice or Proceeds Realization Certificate (PRC) issued by your receiving Authorised Dealer bank in Bangladesh, subject to transaction classification and bank compliance policy.',
          'How to obtain the bank certificate: Provide your bank branch trade desk with: (a) Upwork Certificate of Earnings, (b) relevant contract invoice, (c) bank statement showing the credit date and BDT amount, and (d) formal written request specifying purpose code for ITES export proceeds (Bangladesh Bank foreign exchange classification) to retain bank documentation for Sixth Schedule exemption records.',
        ],
      },
      {
        heading: 'Disclaimer',
        content: [
          'This guide provides educational information on Upwork withdrawal workflows and Bangladesh tax compliance as of November 2026. It is not formal tax or legal advice. For specific tax filings, audit inquiries, or complex business setups, consult a qualified Bangladesh advocate or tax consultant.',
        ],
      },
    ],
  },
];

export function getBlogPost(slug) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
