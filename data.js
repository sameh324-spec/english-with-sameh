/* محتوى الدروس: إنجليزي عام شامل — حياة يومية، قواعد، محادثة، مفردات. من المبتدئ لفوق */
const LESSONS = [
  {
    id: "l1", level: "مبتدئ", title: "التعريف بنفسك",
    goal: "أول جمل تحتاجها في أي كلام مع حد جديد.",
    items: [
      { en: "My name is Sameh.", ar: "اسمي سامح.", ex: "My name is Sameh. Nice to meet you.", exAr: "اسمي سامح. تشرفنا." },
      { en: "I'm from Egypt.", ar: "أنا من مصر.", ex: "I'm from Egypt, but I live in Cairo.", exAr: "أنا من مصر، بس ساكن في القاهرة." },
      { en: "I work in marketing.", ar: "أنا بشتغل في التسويق.", ex: "I work in marketing for a small company.", exAr: "بشتغل في التسويق في شركة صغيرة." },
      { en: "I'm learning English.", ar: "أنا بتعلم إنجليزي.", ex: "I'm learning English every day.", exAr: "بتعلم إنجليزي كل يوم." },
      { en: "Nice to meet you.", ar: "تشرفنا.", ex: "Nice to meet you. How are you?", exAr: "تشرفنا. إزيك؟" },
      { en: "How are you?", ar: "إزيك؟ / عامل إيه؟", ex: "Hi, how are you today?", exAr: "أهلاً، إزيك النهاردة؟" },
      { en: "I'm fine, thanks.", ar: "أنا كويس، شكرًا.", ex: "I'm fine, thanks. And you?", exAr: "أنا كويس، شكرًا. وأنت؟" },
      { en: "See you later.", ar: "أشوفك بعدين.", ex: "I have to go now. See you later.", exAr: "لازم أمشي دلوقتي. أشوفك بعدين." }
    ]
  },
  {
    id: "l2", level: "مبتدئ", title: "الروتين اليومي",
    goal: "تحكي يومك من الصحيان لحد النوم.",
    items: [
      { en: "wake up", ar: "يصحى من النوم", ex: "I wake up at seven every morning.", exAr: "بصحى الساعة سبعة كل صبح." },
      { en: "get dressed", ar: "يلبس هدومه", ex: "I get dressed and have breakfast.", exAr: "بلبس وبفطر." },
      { en: "have breakfast", ar: "يفطر", ex: "We have breakfast together.", exAr: "بنفطر مع بعض." },
      { en: "go to work", ar: "يروح الشغل", ex: "I go to work by metro.", exAr: "بروح الشغل بالمترو." },
      { en: "finish", ar: "يخلص", ex: "I finish work at five.", exAr: "بخلص شغل الساعة خمسة." },
      { en: "go home", ar: "يروح البيت", ex: "I go home and take a shower.", exAr: "بروح البيت وأستحمى." },
      { en: "study", ar: "يذاكر", ex: "I study English every evening.", exAr: "بذاكر إنجليزي كل مسا." },
      { en: "go to bed", ar: "ينام", ex: "I go to bed at eleven.", exAr: "بنام الساعة حداشر." }
    ]
  },
  {
    id: "l3", level: "مبتدئ", title: "المطعم والكافيه",
    goal: "تطلب أكل وشرب وتطلب الحساب بسهولة.",
    items: [
      { en: "menu", ar: "قائمة الطعام", ex: "Can I see the menu, please?", exAr: "ممكن أشوف المنيو، لو سمحت؟" },
      { en: "I'd like a coffee, please.", ar: "عايز قهوة لو سمحت.", ex: "I'd like a coffee, please. With milk.", exAr: "عايز قهوة لو سمحت. باللبن." },
      { en: "What do you recommend?", ar: "توصي بإيه؟", ex: "I don't know this place. What do you recommend?", exAr: "أنا مش عارف المكان. توصي بإيه؟" },
      { en: "bill", ar: "الحساب", ex: "Can I have the bill, please?", exAr: "ممكن الحساب، لو سمحت؟" },
      { en: "a bottle of water", ar: "إزازة مياه", ex: "A bottle of water, please.", exAr: "إزازة مياه، لو سمحت." },
      { en: "spicy", ar: "حار", ex: "Is this dish spicy?", exAr: "الطبق ده حار؟" },
      { en: "I'm full.", ar: "أنا شبعت.", ex: "No dessert, thanks. I'm full.", exAr: "مفيش حلويات، شكرًا. أنا شبعت." },
      { en: "takeaway", ar: "تيك أواي (تاخد معاك)", ex: "Takeaway, please. I'm in a hurry.", exAr: "تيك أواي، لو سمحت. أنا مستعجل." }
    ]
  },
  {
    id: "l4", level: "مبتدئ", title: "الطريق والتنقل",
    goal: "تسأل عن أي مكان وتفهم الرد.",
    items: [
      { en: "Where is the metro station?", ar: "فين محطة المترو؟", ex: "Excuse me, where is the metro station?", exAr: "لو سمحت، فين محطة المترو؟" },
      { en: "turn left", ar: "تلف شمال", ex: "Turn left at the traffic light.", exAr: "لف شمال عند الإشارة." },
      { en: "turn right", ar: "تلف يمين", ex: "Turn right after the bank.", exAr: "لف يمين بعد البنك." },
      { en: "straight ahead", ar: "على طول قدامك", ex: "Go straight ahead for two minutes.", exAr: "امشي على طول دقيقتين." },
      { en: "near", ar: "قريب", ex: "Is it near here?", exAr: "قريب من هنا؟" },
      { en: "far", ar: "بعيد", ex: "It's not far. Ten minutes on foot.", exAr: "مش بعيد. عشر دقايق على الرجل." },
      { en: "How long does it take?", ar: "بتاخد وقت قد إيه؟", ex: "How long does it take by taxi?", exAr: "بتاخد وقت قد إيه بالتاكسي؟" },
      { en: "ticket", ar: "تذكرة", ex: "One ticket, please.", exAr: "تذكرة واحدة، لو سمحت." }
    ]
  },
  {
    id: "l5", level: "مبتدئ", title: "التسوق والفلوس",
    goal: "تسأل عن السعر والمقاس وتدفع.",
    items: [
      { en: "How much is this?", ar: "ده بكام؟", ex: "Excuse me, how much is this?", exAr: "لو سمحت، ده بكام؟" },
      { en: "cheap", ar: "رخيص", ex: "This one is cheaper.", exAr: "ده أرخص." },
      { en: "expensive", ar: "غالي", ex: "That's too expensive for me.", exAr: "ده غالي أوي عليّا." },
      { en: "size", ar: "مقاس", ex: "Do you have a bigger size?", exAr: "عندك مقاس أكبر؟" },
      { en: "try on", ar: "يقيس (هدوم)", ex: "Can I try it on?", exAr: "ممكن أقيسه؟" },
      { en: "pay by card", ar: "يدفع بالكارت", ex: "Can I pay by card?", exAr: "ممكن أدفع بالكارت؟" },
      { en: "change", ar: "الباقي (الفكة)", ex: "Keep the change.", exAr: "خلي الباقي معاك." },
      { en: "receipt", ar: "فاتورة / إيصال", ex: "Can I have the receipt, please?", exAr: "ممكن الفاتورة، لو سمحت؟" }
    ]
  },
  {
    id: "l6", level: "مبتدئ", title: "قاعدة: المضارع البسيط",
    goal: "تتكلم عن حاجة بتحصل كل يوم أو دايماً.",
    tip: "بنتكلم عن حاجة بتحصل كل يوم أو دايماً. مع he / she / it بنزود s على الفعل: I work ← He works. النفي والاستفهام بـ don't / doesn't / do / does.",
    items: [
      { en: "I work every day.", ar: "أنا بشتغل كل يوم.", ex: "I work every day except Friday.", exAr: "بشتغل كل يوم ما عدا الجمعة." },
      { en: "He works in a bank.", ar: "هو بيشتغل في بنك.", ex: "He works in a bank in Cairo.", exAr: "هو بيشتغل في بنك في القاهرة." },
      { en: "She lives in Cairo.", ar: "هي عايشة في القاهرة.", ex: "She lives in Cairo with her family.", exAr: "هي عايشة في القاهرة مع أهلها." },
      { en: "We study English.", ar: "إحنا بنذاكر إنجليزي.", ex: "We study English twice a week.", exAr: "بنذاكر إنجليزي مرتين في الأسبوع." },
      { en: "They don't work on Friday.", ar: "هما مش بيشتغلوا يوم الجمعة.", ex: "They don't work on Friday.", exAr: "هما مش بيشتغلوا يوم الجمعة." },
      { en: "Do you like coffee?", ar: "بتحب القهوة؟", ex: "Do you like coffee or tea?", exAr: "بتحب القهوة ولا الشاي؟" },
      { en: "Does he speak English?", ar: "هو بيتكلم إنجليزي؟", ex: "Does he speak English well?", exAr: "هو بيتكلم إنجليزي كويس؟" },
      { en: "My brother plays football.", ar: "أخويا بيلعب كورة.", ex: "My brother plays football every week.", exAr: "أخويا بيلعب كورة كل أسبوع." }
    ]
  },
  {
    id: "l7", level: "متوسط", title: "قاعدة: الماضي البسيط",
    goal: "تحكي عن حاجة خلصت في الماضي.",
    tip: "لحاجة خلصت: الفعل العادي بنزود ed (work ← worked)، والأفعال الشاذة بتتغير (go ← went). النفي والاستفهام بـ didn't / did.",
    items: [
      { en: "I went to the market yesterday.", ar: "رحت السوق امبارح.", ex: "I went to the market yesterday morning.", exAr: "رحت السوق امبارح الصبح." },
      { en: "She watched a movie last night.", ar: "هي اتفرجت على فيلم امبارح بالليل.", ex: "She watched a movie last night.", exAr: "هي اتفرجت على فيلم امبارح بالليل." },
      { en: "We didn't finish the work.", ar: "إحنا مخلصناش الشغل.", ex: "We didn't finish the work yesterday.", exAr: "إحنا مخلصنا الشغل امبارح." },
      { en: "Did you call him?", ar: "كلمته؟", ex: "Did you call him this morning?", exAr: "كلمته الصبح؟" },
      { en: "He bought a new phone.", ar: "هو اشترى موبايل جديد.", ex: "He bought a new phone last week.", exAr: "هو اشترى موبايل جديد الأسبوع اللي فات." },
      { en: "They were at home.", ar: "هما كانوا في البيت.", ex: "They were at home all day.", exAr: "هما كانوا في البيت طول اليوم." },
      { en: "I didn't see you yesterday.", ar: "مشوفتكش امبارح.", ex: "I didn't see you at the meeting yesterday.", exAr: "مشوفتكش في الاجتماع امبارح." },
      { en: "When did you arrive?", ar: "وصلت امتى؟", ex: "When did you arrive in Cairo?", exAr: "وصلت القاهرة امتى؟" }
    ]
  },
  {
    id: "l8", level: "متوسط", title: "قول رأيك",
    goal: "تشارك في أي نقاش وتقول موقفك.",
    items: [
      { en: "I think it's a good idea.", ar: "أنا شايف إنها فكرة كويسة.", ex: "I think it's a good idea. Let's try it.", exAr: "أنا شايف إنها فكرة كويسة. خلينا نجربها." },
      { en: "In my opinion...", ar: "في رأيي...", ex: "In my opinion, the price is high.", exAr: "في رأيي، السعر عالي." },
      { en: "I agree.", ar: "أنا موافق.", ex: "I agree with you.", exAr: "أنا موافق معاك." },
      { en: "I don't agree.", ar: "أنا مش موافق.", ex: "I don't agree with that.", exAr: "أنا مش موافق على كده." },
      { en: "Maybe", ar: "يمكن", ex: "Maybe you're right.", exAr: "يمكن انت صح." },
      { en: "That's a good point.", ar: "دي نقطة كويسة.", ex: "That's a good point. I didn't think about it.", exAr: "دي نقطة كويسة. مكتبتش فيها." },
      { en: "It depends.", ar: "على حسب.", ex: "It depends on the price.", exAr: "على حسب السعر." },
      { en: "I'm not sure.", ar: "أنا مش متأكد.", ex: "I'm not sure about that.", exAr: "أنا مش متأكد من ده." }
    ]
  },
  {
    id: "l9", level: "متوسط", title: "السفر والمطار",
    goal: "من الحجز لحد البوابة.",
    items: [
      { en: "passport", ar: "جواز السفر", ex: "Here is my passport.", exAr: "اتفضل جواز سفري." },
      { en: "boarding pass", ar: "كارت الصعود للطيارة", ex: "Can I see your boarding pass?", exAr: "ممكن أشوف كارت الصعود؟" },
      { en: "luggage", ar: "الشنط", ex: "Where can I collect my luggage?", exAr: "أستلم شنطي منين؟" },
      { en: "gate", ar: "البوابة", ex: "Which gate is the flight?", exAr: "الطيارة من أي بوابة؟" },
      { en: "delayed", ar: "متأخر", ex: "The flight is delayed by one hour.", exAr: "الطيارة متأخرة ساعة." },
      { en: "book a flight", ar: "يحجز رحلة", ex: "I booked a flight to Dubai.", exAr: "حجزت رحلة لدبي." },
      { en: "one-way", ar: "ذهاب فقط", ex: "A one-way ticket, please.", exAr: "تذكرة ذهاب فقط، لو سمحت." },
      { en: "check in", ar: "يعمل تشيك إن", ex: "I need to check in at the airport.", exAr: "محتاج أعمل تشيك إن في المطار." }
    ]
  },
  {
    id: "l10", level: "متوسط", title: "قاعدة: المستقبل",
    goal: "تتكلم عن خططك والقرارات الجاية.",
    tip: "will للقرار اللي بتاخده في اللحظة أو الوعد: I'll call you. و going to للخطة اللي قررتها قبل كده: I'm going to travel.",
    items: [
      { en: "I will call you tonight.", ar: "هكلمك الليلة.", ex: "I will call you tonight after work.", exAr: "هكلمك الليلة بعد الشغل." },
      { en: "I'm going to travel next month.", ar: "هسافر الشهر الجاي.", ex: "I'm going to travel next month.", exAr: "هسافر الشهر الجاي." },
      { en: "She will help you.", ar: "هي هتساعدك.", ex: "Don't worry, she will help you.", exAr: "متقلقش، هي هتساعدك." },
      { en: "We're going to move to a new flat.", ar: "هننتقل لشقة جديدة.", ex: "We're going to move to a new flat in June.", exAr: "هننتقل لشقة جديدة في يونيو." },
      { en: "It will rain tomorrow.", ar: "هتمطر بكرة.", ex: "Take an umbrella. It will rain tomorrow.", exAr: "خد شمسية. هتمطر بكرة." },
      { en: "I won't be late.", ar: "مش هتأخر.", ex: "I won't be late, I promise.", exAr: "مش هتأخر، أوعدك." },
      { en: "Are you going to study tonight?", ar: "هتذاكر الليلة؟", ex: "Are you going to study tonight?", exAr: "هتذاكر الليلة؟" },
      { en: "What will you do tomorrow?", ar: "هتعمل إيه بكرة؟", ex: "What will you do tomorrow?", exAr: "هتعمل إيه بكرة؟" }
    ]
  },
  {
    id: "l11", level: "متوسط", title: "الصحة والدكتور",
    goal: "تشرح تعبك وتفهم كلام الدكتور.",
    items: [
      { en: "headache", ar: "صداع", ex: "I have a bad headache.", exAr: "عندي صداع جامد." },
      { en: "fever", ar: "حرارة", ex: "He has a fever.", exAr: "عنده حرارة." },
      { en: "pain", ar: "ألم", ex: "I have pain in my back.", exAr: "عندي ألم في ضهري." },
      { en: "appointment", ar: "ميعاد", ex: "I need an appointment, please.", exAr: "محتاج ميعاد، لو سمحت." },
      { en: "medicine", ar: "دوا", ex: "Take this medicine twice a day.", exAr: "خد الدوا ده مرتين في اليوم." },
      { en: "pharmacy", ar: "صيدلية", ex: "Is there a pharmacy near here?", exAr: "في صيدلية قريبة من هنا؟" },
      { en: "feel better", ar: "يحس بتحسن", ex: "I feel better today.", exAr: "حاسس بتحسن النهاردة." },
      { en: "rest", ar: "يرتاح", ex: "You should rest for two days.", exAr: "لازم ترتاح يومين." }
    ]
  },
  {
    id: "l12", level: "متوسط", title: "أفعال مركبة شائعة",
    goal: "أفعال بتتغير معناها لما تيجي مع كلمة تانية.",
    items: [
      { en: "look for", ar: "يدور على", ex: "I'm looking for my keys.", exAr: "بدور على مفاتيحي." },
      { en: "find out", ar: "يعرف / يكتشف", ex: "I want to find out the price.", exAr: "عايز أعرف السعر." },
      { en: "turn on / turn off", ar: "يشغّل / يقفل", ex: "Turn off the light, please.", exAr: "اقفل النور، لو سمحت." },
      { en: "get up", ar: "يقوم من السرير", ex: "I get up early on Sunday.", exAr: "بقوم بدري يوم الحد." },
      { en: "give up", ar: "يستسلم", ex: "Don't give up. Keep trying.", exAr: "متستسلمش. كمل محاولة." },
      { en: "come back", ar: "يرجع", ex: "I'll come back in ten minutes.", exAr: "هرجع بعد عشر دقايق." },
      { en: "take care of", ar: "يهتم بـ", ex: "She takes care of her parents.", exAr: "هي بتهتم بأهلها." },
      { en: "look forward to", ar: "متشوّق لـ", ex: "I look forward to seeing you.", exAr: "متشوق أشوفك." }
    ]
  }
];
