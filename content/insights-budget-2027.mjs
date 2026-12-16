/**
 * Praxis Insights — Zimbabwe 2027 National Budget advisory note (one article).
 *
 * Supplied as a finished client advisory note dated 13 December 2026. The
 * wording is kept; the conversion to ArticleBody blocks changes only the form:
 *   - The "Legislative status" paragraph opens the body as a callout, and each
 *     "Implication" paragraph becomes a callout under its section.
 *   - The note's own "confirm"/"not verified" caveats become verify blocks, per
 *     the house rule for rates and figures that may change on gazetting.
 *   - One sentence on the tax-free bonus threshold was garbled in the supplied
 *     copy and is lightly corrected ("ZiG 34,000 to ZiG 44,200 or US$1,300").
 *
 * SEED DATA ONLY — imported once with
 *   npm run cms -- import content/insights-budget-2027.mjs --status published
 * after which the article lives in MongoDB and is edited at /studio. Delete
 * this file once the import is confirmed.
 */

const insights = [
  {
    slug: 'zimbabwe-2027-national-budget-tax-business-advisory',
    title: 'Zimbabwe 2027 National Budget: Tax and Business Advisory',
    seoTitle: 'Zimbabwe 2027 Budget: Tax Changes',
    metaDescription:
      'Zimbabwe’s 2027 Budget: lower corporate tax, PAYE and IMTT, a US$50,000 VAT threshold, tougher ZIMRA enforcement, and what to do before 1 January 2027.',
    excerpt:
      'The 2027 Budget combines modest rate relief with much tougher compliance. The main reliefs are a lower corporate income tax rate, a higher PAYE tax-free threshold, lower IMTT and a higher VAT registration threshold. Against these, the cost of being outside the formal tax system rises sharply.',
    date: '2026-12-13',
    category: 'Advisory',
    tags: ['National budget', 'Finance Act', 'ZIMRA', 'VAT', 'PAYE', 'IMTT'],
    body: [
      { t: 'callout', title: 'Legislative status', c: 'The Budget was presented on 19 November 2026. Parliament has since passed the Finance Bill with amendments. At the date of this note it awaits presidential assent and gazetting. Please confirm details against the gazetted Finance Act before acting. Unless stated otherwise, measures take effect on 1 January 2027.' },

      { t: 'h2', c: 'Summary' },
      { t: 'p', c: 'The 2027 Budget combines modest rate relief with much tougher compliance. The main reliefs are a lower corporate income tax rate, a higher PAYE tax-free threshold, lower Intermediated Money Transfer Tax (IMTT) and a higher VAT registration threshold. Against these, the cost of being outside the formal tax system rises sharply.' },
      {
        t: 'table',
        head: ['Measure', '2026 position', '2027 position'],
        rows: [
          ['Corporate income tax (before 3% AIDS levy)', '25%', '24.5%'],
          ['PAYE tax-free threshold (monthly)', 'US$100', 'US$150'],
          ['IMTT, foreign currency transfers', '2%', '1.75%'],
          ['IMTT, ZiG transfers', '1.5%', '1.25%'],
          ['VAT registration threshold (annual turnover)', 'US$25,000', 'US$50,000'],
          ['VAT on sale of a going concern', 'Standard rate (15.5%)', 'Zero-rated, subject to conditions'],
          ['Customs duty, cellular phones', '25%', '0%'],
          ['Customs duty, electric vehicles', '25%', '10%'],
        ],
      },
      { t: 'p', c: 'The business environment assumed by the Budget is growth of 3.5% in 2027 (5% in 2026), with single-digit inflation. The slowdown reflects the expected El Niño drought. Businesses exposed to agriculture or rural demand should stress-test their 2027 cash flows.' },

      { t: 'h2', c: 'Corporate income tax' },
      { t: 'p', c: 'The headline rate falls from 25% to 24.5%. With the AIDS levy, the effective rate moves from 25.75% to about 25.24%. This change was introduced during the passage of the Bill.' },
      { t: 'callout', title: 'Implication', c: 'On taxable profit of US$100,000, the annual saving is about US$515. Update your 2027 provisional tax (QPD) estimates and deferred tax calculations. Under IAS 12, deferred tax uses rates enacted or substantively enacted at the reporting date, so assess the effect on December 2026 year-ends once the status of the Act is confirmed.' },

      { t: 'h2', c: 'Employment taxes' },
      { t: 'p', c: 'The tax-free threshold rises to US$150, or the ZiG equivalent. Treasury had proposed narrower middle bands, which would have increased tax for some earners, but withdrew them in Parliament.' },
      {
        t: 'table',
        head: ['2026 monthly band (US$)', '2027 monthly band (US$)', 'Rate'],
        rows: [
          ['0 to 100', '0 to 150', '0%'],
          ['100.01 to 300', '150.01 to 300', '20%'],
          ['300.01 to 1,000', '300.01 to 1,000', '25%'],
          ['1,000.01 to 2,000', '1,000.01 to 2,000', '30%'],
          ['2,000.01 to 3,000', '2,000.01 to 3,000', '35%'],
          ['Above 3,000', 'Above 3,000', '40%'],
        ],
      },
      { t: 'callout', title: 'Implication', c: 'An employee earning US$300 or more saves US$10.30 a month including AIDS levy, or US$123.60 a year. For example, PAYE and levy on US$500 falls from US$92.70 to US$82.40. Update payroll software before the January 2027 run.' },
      { t: 'p', c: 'The deemed interest benchmark on employer loans in foreign currency falls from SOFR plus 5% to SOFR plus 3.5%, and the rate for ZiG loans is set at 15%. This reduces the taxable benefit on many foreign currency staff loans. The tax-free bonus threshold increases from ZiG 34,000 to ZiG 44,200 or US$1,300.' },

      { t: 'h2', c: 'Money transfer tax (IMTT)' },
      { t: 'p', c: 'Rates fall by a quarter of a percentage point on both currencies.' },
      { t: 'callout', title: 'Implication', c: 'On US$100,000 of taxable transfers a month, IMTT falls from US$2,000 to US$1,750, saving US$3,000 a year. IMTT remains deductible, but the Budget requires companies claiming the deduction to show ZIMRA that declared quarterly gross revenue reconciles with deposits through the formal financial system. Perform and file that reconciliation every quarter.' },

      { t: 'h2', c: 'Value added tax' },
      { t: 'h3', c: 'Registration threshold' },
      { t: 'p', c: 'The compulsory registration threshold doubles to US$50,000. Smaller businesses may fall outside compulsory registration. Before considering deregistration, weigh the loss of input tax claims, any VAT due on deregistration and whether your customers require fiscal tax invoices.' },
      { t: 'h3', c: 'Deemed VAT and surcharge for non-compliance' },
      { t: 'p', c: 'The Budget proposed a minimum US$500,000 charge for each tax period on businesses that should be registered but are not, and on registered operators that fail to fiscalise, file returns or keep proper records. It applies regardless of actual turnover, and singled out fast-moving consumer goods, building materials and motor spares. The Minister defended it but indicated that the figure could be reviewed. Whistleblower rewards also increase the chance of detection.' },
      { t: 'verify', c: 'We have not confirmed the final wording or amount. Treat this as the most urgent item to check.' },
      { t: 'h3', c: 'Other VAT changes' },
      {
        t: 'ul',
        items: [
          'Going concern sales return to zero-rating. Both seller and buyer must have been fully VAT compliant for the 12 months before the supply. This helps restructurings and acquisitions, and makes VAT compliance a due diligence item.',
          'Freshwater fish is relieved from VAT.',
          'Telecommunications capital equipment and prescribed spares qualify for import VAT deferment.',
          'Imported digital services are relieved from VAT where digital services withholding tax has already been deducted, removing a double charge.',
          'Virtual asset service providers that are licensed are treated as providing exempt financial services, so their related input tax is restricted.',
          'A single VAT return will replace separate filings, with amounts still declared by currency of trade.',
        ],
      },

      { t: 'h2', c: 'Capital gains tax, property and rentals' },
      {
        t: 'ul',
        items: [
          'ZSE listed securities: capital gains tax and the related withholding tax are removed, improving exit liquidity for investors.',
          'Virtual assets: disposals become subject to capital gains tax.',
          'Special capital gains tax: disposals by locally incorporated companies are excluded, and overlap with ordinary capital gains tax is addressed. Purchasers must withhold where no other agent is involved, and returns are due within 15 days.',
          'Trusts: a principal private residence moved into a family trust is exempt, but transfers between trusts that shift economic ownership or control of property become taxable.',
          'Stamp duty on property: a progressive scale applies, from 1% below US$5,000, through 2% to US$20,000, 3% to US$100,000 and 5% to US$300,000, to 7.5% above that. Include this in acquisition and development budgets.',
          'Rentals: landlords who do not comply face a 15% presumptive tax on gross rent, and tenants or estate agents may be appointed to withhold it. Corporate landlords registered for income tax continue to self-assess on net profit.',
        ],
      },

      { t: 'h2', c: 'Sector measures' },
      { t: 'h3', c: 'Mining' },
      {
        t: 'ul',
        items: [
          'Gold: the 10% royalty applies only to the value above US$5,000 an ounce.',
          'Diamonds: the flat 10% royalty becomes 5% below US$100 a carat, with 10% on the value above that.',
          'Platinum group metals: export tax is graduated by degree of processing, from 10% on washed ore to 0% on refined metals.',
          'Lithium: export tax, royalty and levy on concentrate are calculated on the value of the equivalent lithium sulphate. Locally produced lithium sulphate bears no export tax.',
          'Coal: royalties and the social responsibility levy fall due at export or local sale.',
        ],
      },
      { t: 'p', c: 'Mining groups should re-model 2027 margins and review transfer pricing and offtake contracts. Export taxes and the social responsibility levy are not deductible for income tax.' },
      { t: 'h3', c: 'Manufacturing, energy and investment' },
      {
        t: 'ul',
        items: [
          'Local procurement: mining companies and large entities must source at least 15% of inputs locally where capacity exists. The framework is due by 31 March 2027. This is an opportunity for local suppliers and a compliance obligation for buyers.',
          'Provincial Special Economic Zones: genuinely new investments can access preferential tax rates, faster capital allowances, duty relief and quicker VAT refunds. Relocating or splitting an existing business does not qualify.',
          'Fertiliser manufacturing: duty rebate on inputs and equipment from 1 November 2026.',
          'Vehicle assembly: duty on qualifying semi-knocked-down kits is suspended from 1 December 2026.',
          'Power generation and storage: duty rebate on specified equipment for approved projects.',
          'Sanitary wear: the manufacturer’s rebate extends to reusable materials.',
        ],
      },
      { t: 'h3', c: 'Trade, retail and consumer goods' },
      {
        t: 'ul',
        items: [
          'Duty is removed on cellular phones and ATMs, and cut to 10% on electric vehicles and charging equipment.',
          'The 5% Dairy Revitalisation Levy on imported dairy products is repealed.',
          'Cigarette excise becomes a flat US$15 per 1,000 sticks, replacing 25% plus US$5.',
          'Most used vehicles more than two years old will be valued for duty using a fixed valuation framework instead of invoice values. Only the importer or a registered clearing agent may lodge the entry.',
        ],
      },

      { t: 'h2', c: 'Digital economy' },
      { t: 'p', c: 'The tax net widens for non-resident digital platforms based on where users are located, with electronic registration and a new ZIMRA system to track payments. Businesses paying for foreign software, cloud or advertising should confirm that withholding is applied once and correctly.' },

      { t: 'h2', c: 'Tax administration and enforcement' },
      { t: 'p', c: 'The Budget strengthens ZIMRA’s powers.' },
      {
        t: 'ul',
        items: [
          'A penalty of US$30 a day for late returns across income tax, VAT and capital gains tax.',
          'Caveats on property and wider liens to recover tax debts.',
          'Tax penalties and interest expressly non-deductible.',
          'Licensing bodies and insurers penalised for serving certain operators without a tax clearance certificate (ITF263).',
          'Digital tax stamps for high-risk excisable goods and wider fuel fiscalisation.',
          'Quarterly reconciliations for manufacturers and retailers of goods prone to smuggling.',
          'Cancellation of licences for tax agents who assist evasion.',
        ],
      },
      { t: 'verify', c: 'Confirm the final form of each item in the gazetted Act.' },

      { t: 'h2', c: 'Further measures to confirm on gazetting' },
      { t: 'p', c: 'Reports from the passage of the Bill also refer to the items below.' },
      {
        t: 'ul',
        items: [
          'Zero-rating of liquefied petroleum gas, solar equipment and inputs for solar products and batteries.',
          'VAT deferment on imported investment capital equipment.',
          'Deductions for fiscal devices and for donations to employee share ownership trusts.',
          'A customs surcharge on imported finished goods (30% where local equivalents exist, otherwise 10%).',
          'A minimum tax affecting businesses that report losses.',
        ],
      },
      { t: 'verify', c: 'We have not verified these items against the final legislative text.' },

      { t: 'h2', c: 'What to do before 1 January 2027' },
      {
        t: 'ol',
        items: [
          'Test your VAT registration, fiscalisation, return filing and record keeping, and clear any gaps now.',
          'Update payroll tables and staff loan benefit calculations.',
          'Revise 2027 budgets, cash flow forecasts and QPD estimates for the new rates.',
          'Set up the quarterly revenue to bank deposit reconciliation that supports the IMTT deduction.',
          'Review planned property transfers, trust changes, business sales and share disposals for timing.',
          'Landlords and tenants should confirm income tax registration and tax clearance status.',
          'Importers and miners should re-price using the new duty, royalty and export tax rules.',
        ],
      },

      { t: 'callout', title: 'How Praxis can help', c: 'Praxis Chartered Accountants can assist with a VAT compliance health check, payroll updates, tax planning and impact modelling for your business. Contact your engagement partner to arrange a review.' },

      { t: 'callout', title: 'Important note', c: 'This note is general information based on the Budget documents and published reports available on 13 December 2026. It is not advice on any specific transaction. The gazetted legislation prevails.' },
    ],
  },
]

export default insights
