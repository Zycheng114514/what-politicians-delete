// Written by code/07_stm_topics.R. Do not edit by hand.
const STM_DATA = {
  "k": 34,
  "documents": 26811,
  "deleted": 5370,
  "accounts": 1091,
  "topics": [
    {
      "topic": 22,
      "share_deleted": 5.66,
      "share_kept": 4.2,
      "ratio": 1.347,
      "low": 1.1,
      "high": 1.578,
      "name": "Town halls and live events",
      "frex_words": "hall, rsvp, join, tune, saturday, town"
    },
    {
      "topic": 26,
      "share_deleted": 4.21,
      "share_kept": 3.57,
      "ratio": 1.18,
      "low": 1.106,
      "high": 1.264,
      "name": "Casual remarks",
      "frex_words": "know, hes, think, say, doesn’t, trust"
    },
    {
      "topic": 17,
      "share_deleted": 4.19,
      "share_kept": 3.6,
      "ratio": 1.164,
      "low": 1.095,
      "high": 1.25,
      "name": "Endorsements and party",
      "frex_words": "endors, parti, conserv, listen, organ, candid"
    },
    {
      "topic": 25,
      "share_deleted": 2.99,
      "share_kept": 2.73,
      "ratio": 1.097,
      "low": 1.007,
      "high": 1.192,
      "name": "Constituent services",
      "frex_words": "social, assist, constitu, feder, hurrican, agenc"
    },
    {
      "topic": 32,
      "share_deleted": 7.01,
      "share_kept": 6.67,
      "ratio": 1.051,
      "low": 0.991,
      "high": 1.109,
      "name": "Voting and elections",
      "frex_words": "vote, ballot, get, poll, earli, let’"
    },
    {
      "topic": 12,
      "share_deleted": 2.19,
      "share_kept": 2.11,
      "ratio": 1.038,
      "low": 0.977,
      "high": 1.101,
      "name": "Caucus and committee work",
      "frex_words": "black, forward, colleagu, caucus, look, member"
    },
    {
      "topic": 7,
      "share_deleted": 2.37,
      "share_kept": 2.31,
      "ratio": 1.026,
      "low": 0.901,
      "high": 1.189,
      "name": "Crime and law enforcement",
      "frex_words": "polic, crimin, enforc, judg, violent, ice"
    },
    {
      "topic": 20,
      "share_deleted": 2.49,
      "share_kept": 2.47,
      "ratio": 1.008,
      "low": 0.929,
      "high": 1.107,
      "name": "Shutdown and insurance costs",
      "frex_words": "can’t, much, realli, shutdown, paid, behind"
    },
    {
      "topic": 2,
      "share_deleted": 2.71,
      "share_kept": 2.72,
      "ratio": 0.996,
      "low": 0.822,
      "high": 1.201,
      "name": "Media appearances and investigations",
      "frex_words": "epstein, news, kevin, confirm, interview, media"
    },
    {
      "topic": 23,
      "share_deleted": 2.47,
      "share_kept": 2.5,
      "ratio": 0.989,
      "low": 0.905,
      "high": 1.076,
      "name": "Schools and students",
      "frex_words": "student, school, educ, teacher, colleg, academi"
    },
    {
      "topic": 18,
      "share_deleted": 2.43,
      "share_kept": 2.48,
      "ratio": 0.979,
      "low": 0.89,
      "high": 1.077,
      "name": "Border and immigration",
      "frex_words": "border, immigr, amp, southern, illeg, alien"
    },
    {
      "topic": 24,
      "share_deleted": 2.73,
      "share_kept": 2.81,
      "ratio": 0.974,
      "low": 0.875,
      "high": 1.084,
      "name": "Taxes and spending",
      "frex_words": "taxpay, tax, money, wast, billionair, give"
    },
    {
      "topic": 16,
      "share_deleted": 3.27,
      "share_kept": 3.36,
      "ratio": 0.972,
      "low": 0.879,
      "high": 1.107,
      "name": "America First and China",
      "frex_words": "america, save, promis, agenda, first, american"
    },
    {
      "topic": 29,
      "share_deleted": 2.04,
      "share_kept": 2.11,
      "ratio": 0.965,
      "low": 0.901,
      "high": 1.024,
      "name": "Flipping the House",
      "frex_words": "speaker, blue, florida, full, flip, georg"
    },
    {
      "topic": 4,
      "share_deleted": 6.8,
      "share_kept": 7.06,
      "ratio": 0.964,
      "low": 0.912,
      "high": 1.022,
      "name": "Thank-yous and local visits",
      "frex_words": "great, weekend, thank, amaz, enjoy, appreci"
    },
    {
      "topic": 13,
      "share_deleted": 4.47,
      "share_kept": 4.65,
      "ratio": 0.962,
      "low": 0.915,
      "high": 1.008,
      "name": "Workers and unions",
      "frex_words": "fight, worker, deserv, work, hard, better"
    },
    {
      "topic": 15,
      "share_deleted": 3.21,
      "share_kept": 3.37,
      "ratio": 0.954,
      "low": 0.895,
      "high": 1.021,
      "name": "Trump, Biden and Harris",
      "frex_words": "donald, kamala, biden, joe, trump, harri"
    },
    {
      "topic": 10,
      "share_deleted": 2.19,
      "share_kept": 2.32,
      "ratio": 0.944,
      "low": 0.744,
      "high": 1.164,
      "name": "Senate races and leadership",
      "frex_words": "senat, vermont, ohio, john, race, gaetz"
    },
    {
      "topic": 31,
      "share_deleted": 2.93,
      "share_kept": 3.17,
      "ratio": 0.924,
      "low": 0.844,
      "high": 1.026,
      "name": "Rights, abortion and the courts",
      "frex_words": "right, abort, amend, reproduct, suprem, constitut"
    },
    {
      "topic": 6,
      "share_deleted": 3.57,
      "share_kept": 3.89,
      "ratio": 0.918,
      "low": 0.817,
      "high": 1.023,
      "name": "Israel, Gaza and Ukraine",
      "frex_words": "israel, hama, gaza, hostag, antisemit, ukrain"
    },
    {
      "topic": 33,
      "share_deleted": 2.35,
      "share_kept": 2.59,
      "ratio": 0.907,
      "low": 0.83,
      "high": 0.98,
      "name": "Farm and small business bills",
      "frex_words": "farm, bill, agricultur, iowa, farmer, introduc"
    },
    {
      "topic": 1,
      "share_deleted": 1.71,
      "share_kept": 1.89,
      "ratio": 0.905,
      "low": 0.833,
      "high": 0.984,
      "name": "Health care and medicine",
      "frex_words": "medic, limit, hospit, doctor, center, treat"
    },
    {
      "topic": 8,
      "share_deleted": 2.42,
      "share_kept": 2.74,
      "ratio": 0.883,
      "low": 0.812,
      "high": 0.964,
      "name": "Infrastructure and grants",
      "frex_words": "invest, infrastructur, improv, innov, technolog, research"
    },
    {
      "topic": 9,
      "share_deleted": 4.79,
      "share_kept": 5.69,
      "ratio": 0.842,
      "low": 0.786,
      "high": 0.896,
      "name": "Veterans and commemorations",
      "frex_words": "sacrific, honor, birthday, veteran, celebr, hero"
    },
    {
      "topic": 30,
      "share_deleted": 1.92,
      "share_kept": 2.35,
      "ratio": 0.816,
      "low": 0.726,
      "high": 0.919,
      "name": "Prices and inflation",
      "frex_words": "price, inflat, gas, cost, groceri, lower"
    },
    {
      "topic": 19,
      "share_deleted": 2.67,
      "share_kept": 3.32,
      "ratio": 0.802,
      "low": 0.741,
      "high": 0.875,
      "name": "Holiday and religious greetings",
      "frex_words": "christma, prayer, love, pray, heart, wish"
    }
  ]
};
