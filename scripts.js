
//12
const zodiacSigns = [
  "Aries",
  "Taurus",
  "Gemini",
  "Cancer",
  "Leo",
  "Virgo",
  "Libra",
  "Scorpio",
  "Sagittarius",
  "Capricorn",
  "Aquarius",
  "Pisces"
];

//31
const compliments = [
  "Your energy lights up any space you enter.",
  "You have a natural charm that's impossible to ignore.",
  "Your kindness makes people feel safe and valued.",
  "You carry a calm confidence that inspires trust.",
  "Your smile has healing power.",
  "Your creativity is refreshing and unique.",
  "People admire your courage and honesty.",
  "You have a brilliant mind that solves problems effortlessly.",
  "Your optimism is contagious.",
  "You bring comfort to those around you.",
  "Your presence makes everything feel easier.",
  "You handle challenges with grace.",
  "You're a natural leader with a warm heart.",
  "Your intuition is strong and reliable.",
  "You're gifted at understanding people.",
  "Your determination inspires others to try harder.",
  "You spread positivity wherever you go.",
  "Your sense of style is effortlessly cool.",
  "You make complicated things feel simple.",
  "Your patience is rare and admirable.",
  "You have a soothing aura.",
  "You make others feel seen and appreciated.",
  "Your intelligence shines in everything you do.",
  "You adapt to any situation gracefully.",
  "You're wise beyond your years.",
  "People feel lucky to know you.",
  "You leave a lasting impression wherever you go.",
  "Your humor brings joy to everyone.",
  "You’re incredibly thoughtful.",
  "Your heart is full of compassion.",
  "You bring out the best in people."
];


//20
const victimCardCompliments = [
  "You’ve been through so much, and you're still standing strong.",
  "People might not always understand you, but your heart is pure.",
  "Even when you feel ignored, your worth never decreases.",
  "You give so much more than you receive, and that’s admirable.",
  "Your effort often goes unseen, but it matters deeply.",
  "You deserve more appreciation than you get.",
  "You stay kind even when life is unfair.",
  "Your struggles don’t define you — your resilience does.",
  "You feel things deeply, and that’s a beautiful strength.",
  "You care even when others don’t notice.",
  "You stay supportive even when you feel alone.",
  "You handle pain quietly, but you shouldn’t have to.",
  "You always show up for people, even when you're tired.",
  "Your loyalty is unmatched, even when unappreciated.",
  "You stay gentle in a world that isn’t always kind.",
  "You’ve learned to heal yourself when no one else could.",
  "You forgive more than people realize.",
  "You survive storms others never see.",
  "You try so hard, and it shows — even if others miss it.",
  "Your heart stays soft despite the hardships."
];


//30
const recommendations = [
  "Spend a few minutes grounding yourself today.",
  "Trust your instincts more — they’re guiding you correctly.",
  "Let go of something that’s been weighing on you.",
  "Focus on slow progress instead of instant results.",
  "Express your feelings instead of holding them in.",
  "Reconnect with someone you care about.",
  "Take a small break to recharge your energy.",
  "Say no to something that drains you.",
  "Be open to unexpected opportunities.",
  "Practice gratitude for at least one thing today.",
  "Prioritize rest — your body needs it.",
  "Speak your truth calmly and clearly.",
  "Organize your space to invite fresh energy.",
  "Be patient with someone close to you.",
  "Take one small step toward a long-term plan.",
  "Let the past stay where it belongs.",
  "Share a positive thought with someone today.",
  "Try something new that scares you a little.",
  "Spend time in nature or fresh air.",
  "Write down your goals — clarity brings momentum.",
  "Release the fear of judgment.",
  "Focus on building healthy boundaries.",
  "Reconnect with your inner peace through silence.",
  "Trust the timing of your life.",
  "Avoid overthinking situations you can’t control.",
  "Celebrate small wins today.",
  "Be more open to receiving help.",
  "Reflect before responding in a tense moment.",
  "Allow yourself to dream bigger.",
  "Shift your mindset toward possibility."
];


//20
const predictions = [
  "A meaningful conversation will bring clarity soon.",
  "You will receive unexpected support from someone you trust.",
  "A new opportunity may reveal itself within a few days.",
  "Your confidence will rise as a result of a small achievement.",
  "Someone will appreciate your efforts more than you expect.",
  "A decision you’ve been delaying will become easier to make.",
  "You’ll notice a positive shift in your mood this week.",
  "A new idea could lead to something exciting.",
  "You may reconnect with someone from your past in a good way.",
  "Financial relief or stability is slowly approaching.",
  "Your hard work is about to show results.",
  "You will feel more emotionally balanced soon.",
  "A small surprise may brighten your day.",
  "Your intuition will guide you toward the right path.",
  "You might meet someone who inspires you.",
  "A personal challenge will turn into a lesson you needed.",
  "Momentum in your goals will increase soon.",
  "You’ll gain a better understanding of what you truly want.",
  "A positive change in routine will uplift your energy.",
  "Something you’ve been manifesting is moving closer."
];



const form = document.querySelector('form');
const name = document.getElementById('name').value;
const surename = document.getElementById('surename').value;
const date = parseInt(document.getElementById('date').value);
const month = parseInt(document.getElementById('month').value);
const year = parseInt(document.getElementById('year').value);

form.addEventListener('submit' , (e)=>{

      e.preventDefault();

   const name = document.getElementById('name').value;
const surename = document.getElementById('surename').value;
const date = parseInt(document.getElementById('date').value);
const month = parseInt(document.getElementById('month').value);
const year = parseInt(document.getElementById('year').value);
  
    const Text  = `Hii ${name} ${surename} ,  your ZondicSign Is : ${zodiacSigns[month-1]} . ${compliments[date-1]} . ${victimCardCompliments[year%20]}. ${recommendations[(date*month)%30]} . ${predictions[(name.length * surename.length)%20]}`;
     
    document.getElementById('result').textContent = Text;

})