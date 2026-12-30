# Parchi: Letting AI Shop Without Losing Control

> **Product management case study** · AI shopping and payments in India · December 2026

**Problem statement:** People like AI's help with shopping but stop it at the payment. What would make them comfortable letting AI buy for them?

**Outcome in one line:** Before AI buys, both sides agree a short written slip (*parchi* in Hindi). **The AI buys only what matches it, and the AI service pays when it breaks it.** The idea comes with a clickable prototype and working decision rules.

📄 **[Full deck (PDF, 6 slides)](./Parchi_Deck.pdf)** · 📱 **[Prototype code](./prototype)** · 🧮 **[Decision rules](./prototype/rules.js)**

![Cover](assets/slides/slide-01.jpg)

---

## Table of contents
1. [Problem and evidence](#1-problem-and-evidence)
2. [Root cause and first user](#2-root-cause-and-first-user)
3. [Three solutions, one choice](#3-three-solutions-one-choice)
4. [How it works](#4-how-it-works)
5. [Who pays when it goes wrong](#5-who-pays-when-it-goes-wrong)
6. [Unit economics and rollout](#6-unit-economics-and-rollout)
7. [Metrics](#7-metrics)
8. [Risks, limits and sources](#8-risks-limits-and-sources)
9. [Skills demonstrated](#9-skills-demonstrated)

---

## 1. Problem and evidence

- **Trust stops at payment.** In a December 2026 Visa survey, 93% of Indian respondents were open to using AI for holiday shopping. Only 20% would let it pay without their approval.
- **Mistakes are already hard to undo.** I analysed 11.4 lakh public Google Play reviews of 11 Indian shopping, food and payment apps. Of 134,130 detailed negative reviews, 15,502 (**about 1 in 9**) describe trouble with a cancellation, return or refund.
- **Wrong items are a known pain.** 3,737 reviews describe getting something different from what was ordered, and 30% of those also describe trouble undoing it.
- **Why now:** India's planned standard for AI payments on UPI is on hold, with user protection and liability among the open questions.

![Problem, evidence and root cause](assets/slides/slide-02.jpg)

## 2. Root cause and first user

1. People don't let AI pay, because a mistake could cost them money.
2. It could cost them money, because it is unclear who must refund it.
3. That is unclear, because the request was loose, such as "order my usual atta".
4. A loose request leaves out details, and nobody records what was understood.

**First user:** a busy person who buys the same household items every month. Orders are cheap and repeat often. **Not first:** flights, medicines and expensive electronics, where one mistake could end trust for good.

![Users and their journeys](assets/slides/slide-03.jpg)

## 3. Three solutions, one choice

| Question | Spending limit | Approve every purchase | **Written slip (chosen)** |
|---|---|---|---|
| Saves effort? | Yes | Little | **Yes, after the first order** |
| Prevents a wrong item? | No | Partly, if the shopper checks | **Yes, for details on the slip** |
| Shows who is at fault? | No | Blame falls on the shopper | **Yes** |
| Main weakness | Can be in budget and still wrong | People approve without reading | One extra step at the start |

**What this gives up:** the first order is slower. The bet is that people accept one short step in return for not carrying the risk.

## 4. How it works

1. **Ask normally.** "Order my usual atta."
2. **Answer one question,** about the detail most likely to cause a wrong purchase.
3. **Agree the slip:** what the item must be, what must never happen and what can change.
4. **AI buys or asks.** If everything matches, it buys. If anything breaks the slip, it stops and asks.
5. **Get one answer if it goes wrong.** The slip, the order and the delivered item are compared.

![The solution and the slip](assets/slides/slide-04.jpg)


The rules also make it ask first when an item over ₹200 cannot be returned, or when the same item was bought in the last 7 days. It stops at a monthly limit or a blocked product type.

**Try it:** download this repo and open `prototype/index.html`. To run the 20 test cases, use `node prototype/rules.test.js`.

## 5. Who pays when it goes wrong

| What happened | Who pays |
|---|---|
| The AI bought something that breaks the slip | **The AI service** |
| The AI ordered correctly, but the wrong or a damaged item arrived | **The seller** |
| Everything matches, but the shopper changed their mind | Normal return rules |

![Mismatches, rules and who pays](assets/slides/slide-05.jpg)

## 6. Unit economics and rollout

*These are assumed figures, before other running costs.*

`₹300 order × 2% fee = ₹6 earned` and `one mistake = ₹300 lost`, so the service breaks even at **1 broken slip in 50 orders**.

| Stage | What happens | Move on when |
|---|---|---|
| 1 | AI fills the basket, the shopper pays | Fewer than 1 in 100 baskets break the slip |
| 2 | AI pays for repeat orders under ₹300 | Shoppers' orders keep matching their slips |
| 3 | More products and higher limits | – |

Automatic payment stops at any stage if broken slips pass 1 in 50.

![Unit economics, rollout, metrics and risks](assets/slides/slide-06.jpg)

## 7. Metrics

**North Star Metric:** AI orders per week that match the slip and are not returned.

| Measure | What it warns about |
|---|---|
| Shoppers who reuse a slip within 30 days | Trust is not lasting |
| Orders where the AI had to stop and ask | Slips are too strict or too vague |
| Orders where the AI broke the slip | The refund promise is becoming too costly |
| Time to agree the first slip | The first step is too slow |

## 8. Risks, limits and sources

| Risk | Response |
|---|---|
| Paying is already easy, so nobody needs this | Stage 1 tests whether people come back before payment is automated |
| People agree to slips without reading | Keep slips short and highlight only what changed |
| Shoppers claim false mistakes | Compare the claim with the saved slip and order |
| Sellers give incomplete product details | Treat a missing detail as a mismatch and ask |

**What this project does not prove**
- No users were interviewed and no live test was run.
- The reviews are about shopping without AI. They show that mistakes are hard to undo, not that people want this product.
- Complaints were found by keyword. In samples of 25 per type, about 8 in 10 were tagged correctly.
- The ₹200, ₹300, 2% and 7-day figures are starting assumptions.

**Sources:** [Visa survey](https://www.visa.com.sg/about-visa/newsroom/press-releases/asia-pacific-consumers-shop-smarter-welcome-new-technologies-in-the-shopping-season-visas-holiday-spending-shift-survey.html) · [Education Post on the India results](https://educationpost.in/news/technology/ai-shopping-india-visa-survey-2026) · [Business Standard on the UPI standard](https://www.business-standard.com/finance/news/upi-s-ai-protocol-temporarily-on-hold-as-npci-builds-safeguards-126091101413_1.html) · [Indian app reviews dataset](https://github.com/Adithya-Monish-Kumar-K/ba-capstone-app-reviews)

## 9. Skills demonstrated

`Problem framing` · `Root cause analysis` · `Review analysis at scale` · `Solution trade-offs` · `Rule design` · `Prototyping` · `Unit economics` · `Staged rollout` · `North Star Metric and guardrails` · `Risk assessment`

---

<sub>Independent product concept with sample products and prices. Nothing is bought. Not affiliated with any company named here.</sub>
