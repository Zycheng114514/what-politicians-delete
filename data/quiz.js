// Written by hand. Ten quiz pairs. Each pair: one deleted and one kept post by the same politician in the same month,
// from accounts the model never saw (output/intermediate/quiz_candidates.csv, step 6, taken in its random order).
// Pairs were skipped when a post was about a private family matter or was mostly handles and a shared video
// (candidates 4, 5 and 9). Both posts in a pair are paraphrased the same way: names, places, handles and
// hashtags removed. Risk = the model's risk score as a percentile of all test posts.
const QUIZ = [
  {
    a: "Pro-choice, pro-reform Democratic nominee for the U.S. Senate, marching with supporters in a Fourth of July parade.",
    b: "Local papers should spend less time on light stories about our two senators and more on what they are, or are not, doing about health care, housing and commuting costs.",
    deleted: "b", riskA: 92, riskB: 63
  },
  {
    a: "Thankful for the support we have in these two towns. I served them in the state legislature for four years and have spent the past year campaigning here. Let's be heard in Washington!",
    b: "Every day voters tell me they are worried about two crises Trump has caused: the cost of living and our failing democracy. They want someone who will fight. That's me.",
    deleted: "a", riskA: 85, riskB: 84
  },
  {
    a: "Thanks to the owners of a local company for showing me around their plant. They make more military fitness equipment than anyone in the world, right here in our region. Great to see a business focused on keeping our troops ready.",
    b: "Yesterday was Flag Day and the Army's 251st birthday. I marked it by greeting veterans arriving on an Honor Flight.",
    deleted: "a", riskA: 93, riskB: 36
  },
  {
    a: "Putting Democrats in charge means foreign fraudsters take your tax dollars while you struggle to afford a home. Elections have consequences, and the stakes in the 2026 midterms could not be higher.",
    b: "WATCH: A rideshare driver says cheaper gas, now under $3 a gallon, could save him about $60 a week. He'd save even more once No Tax on Tips takes effect next year, a bill our Democratic representative opposed.",
    deleted: "b", riskA: 55, riskB: 57
  },
  {
    a: "BREAKING: Whistleblowers at the federal emergency agency tell me they are being sent to the hurricane zone without the orders they need to help. Some say the bureaucracy is slowing down aid.",
    b: "Making kids learn less for the sake of open borders is cruel. Those who back open borders treat our students falling behind as an acceptable price.",
    deleted: "b", riskA: 37, riskB: 14
  },
  {
    a: "Big day for our state's economy: a deal to move two pro sports teams here. I've pushed for years to bring pro sports home, and this could bring billions of dollars and tens of thousands of jobs.",
    b: "Leaving for the holidays without passing aid to our partners would be a failure of duty. Ukraine's president was clear that Ukraine needs our support. Let's get it done before the year ends.",
    deleted: "a", riskA: 2, riskB: 22
  },
  {
    a: "We should put money into smart investments that keep us safe and help working families. Cutting waste and reforming the Pentagon would make defense spending more accountable and efficient.",
    b: "Two months into the Trump administration, Democrats have to fight back harder. Hear my four-point plan, speak up, stay informed, and if you can, chip in so our campaign can keep fighting in Washington.",
    deleted: "b", riskA: 18, riskB: 67
  },
  {
    a: "Winning back a Democratic House majority runs through our state, and we are all in for our three House candidates.",
    b: "Thanks to our congressman and the 700+ people who came out to celebrate democracy and our values. We will elect our candidates and take back the House!",
    deleted: "a", riskA: 55, riskB: 13
  },
  {
    a: "Catch me on a national cable news show at 3:05pm today, talking about the budget fight and this morning's first impeachment inquiry hearing.",
    b: "Listen live at 7:35am: I'll be on a local radio show talking about the budget fight, the crisis at the southern border and the impeachment inquiry.",
    deleted: "a", riskA: 36, riskB: 46
  },
  {
    a: "Great to celebrate the start of Black History Month with neighbors in our county this weekend. Black history is American history.",
    b: "Happy Lunar New Year! My co-chair on our caucus and I send everyone in our county warm wishes for Tet and a prosperous Year of the Dragon.",
    deleted: "b", riskA: 61, riskB: 28
  }
];
