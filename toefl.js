/* =========================================================
   IELTS Pro — TOEFL iBT (format en vigueur depuis le 21 janvier 2026)
   4 sections, 12 types de tâches, notes de 1 à 6 (demi-points).
   Textes originaux. a = index de la bonne réponse (les options sont mélangées à l'écran).
   Complete the Words : les lettres manquantes sont entre accolades, ex. "anim{als}".
   ========================================================= */
const TOEFL_FORMAT = [
  { key: "reading", name: "Reading", color: "#10b981", time: "about 30 min", tasks: [
    ["Complete the Words", "Fill in the missing letters of words in a short academic paragraph."],
    ["Read in Daily Life", "Read short everyday texts (emails, notices, posts) and answer questions."],
    ["Read an Academic Passage", "Read a short academic text and answer comprehension questions."]] },
  { key: "listening", name: "Listening", color: "#ec4899", time: "about 29 min", tasks: [
    ["Listen and Choose a Response", "Hear one sentence and choose the best reply."],
    ["Listen to a Conversation", "Hear a short conversation and answer questions."],
    ["Listen to an Announcement", "Hear a campus announcement and answer questions."],
    ["Listen to an Academic Talk", "Hear a short lecture and answer questions."]] },
  { key: "writing", name: "Writing", color: "#f97316", time: "about 23 min", tasks: [
    ["Build a Sentence", "Put words in the right order to make a correct reply."],
    ["Write an Email", "Write an email of about 100 words in 7 minutes."],
    ["Write for an Academic Discussion", "Give and support your opinion in an online class discussion in 10 minutes."]] },
  { key: "speaking", name: "Speaking", color: "#06b6d4", time: "about 8 min", tasks: [
    ["Listen and Repeat", "Hear sentences and repeat them exactly."],
    ["Take an Interview", "Answer interview questions, about 45 seconds each."]] }
];
// Correspondances indicatives (estimations, pas un barème officiel)
const TOEFL_BANDS = [
  [6, "C2", 115, 7.5], [5.5, "C1", 110, 7], [5, "C1", 100, 6.5], [4.5, "B2", 92, 6], [4, "B2", 80, 5.5],
  [3.5, "B1", 66, 5], [3, "B1", 54, 4.5], [2.5, "A2", 40, 4], [2, "A2", 30, 3.5], [1.5, "A1", 20, 3], [1, "A1", 10, 2.5]
];
const TOEFL_TIMES = { reading: 30, listening: 29, writing: 23, speaking: 8 };

const TOEFL_TESTS = [
  /* ===================== TEST A ===================== */
  {
    id: "A",
    cw: "Many anim{als} change their behav{iour} when the sea{sons} change. Some bir{ds} fly thous{ands} of kilo{metres} to find warm{er} weather, wh{ile} others st{ay} and gro{w} thicker feathers to survive the cold.",
    daily: [
      { kind: "Email", title: "From: Campus Library", text: "Dear student,\n\nThe book you reserved, \"Introduction to Climate Science\", is now available at the main desk. Please collect it within five days. After that, it will be offered to the next person on the waiting list. Remember to bring your student card.\n\nLibrary Services",
        qs: [{ q: "Why did the library write to the student?", o: ["A reserved book is ready to collect", "The student has a late book", "The library is closing early", "The student card has expired"], a: 0 },
             { q: "What will happen if the student waits more than five days?", o: ["Another person may get the book", "The student will pay a fine", "The book will be sent by post", "The reservation will be extended"], a: 0 }] },
      { kind: "Notice", title: "Gym — new opening hours", text: "From Monday 3 March, the campus gym will open at 6:30 a.m. instead of 7:00 a.m. on weekdays. Weekend hours do not change. Swimming pool sessions now need to be booked online at least one day in advance.",
        qs: [{ q: "What is changing at the gym?", o: ["It opens earlier on weekdays", "It closes earlier at weekends", "It is closed on Mondays", "It is free for students"], a: 0 },
             { q: "What do students need to do to use the pool?", o: ["Book online a day before", "Pay at the entrance", "Arrive before 6:30", "Bring a friend"], a: 0 }] }
    ],
    academic: { title: "Why Cities Are Warmer", text: "Large cities are often several degrees warmer than the countryside around them, an effect known as the urban heat island. Dark surfaces such as roads and roofs absorb sunlight during the day and slowly release the heat at night. Cities also have fewer trees and less open water, which normally cool the air through evaporation. In addition, cars, factories and air conditioners produce waste heat.\n\nThe effect matters because heatwaves are becoming more frequent. Researchers have found that simple measures can help: painting roofs in light colours, planting trees along streets and creating small parks. Some cities now require new buildings to include green roofs covered with plants.",
      qs: [{ q: "What is the passage mainly about?", o: ["Why cities are warmer and what can be done", "How to build cheaper roads", "The history of air conditioning", "Why the countryside is losing trees"], a: 0 },
           { q: "According to the passage, how do trees cool the air?", o: ["Through evaporation", "By reflecting sunlight", "By producing waste heat", "By absorbing heat at night"], a: 0 },
           { q: "The word \"frequent\" in the passage is closest in meaning to…", o: ["common", "dangerous", "short", "unusual"], a: 0 },
           { q: "Which solution is NOT mentioned?", o: ["Building more car parks", "Light-coloured roofs", "Trees along streets", "Green roofs"], a: 0 }] },
    choose: [
      { say: "Do you know where the chemistry lab is?", o: ["It's on the second floor, next to the library.", "I studied chemistry last year.", "Yes, the lab report is due Friday.", "No, I don't like chemistry."], a: 0 },
      { say: "Would you like to join our study group on Thursday?", o: ["Sure, what time do you usually meet?", "I joined the university in 2024.", "Thursday was very cold.", "The group is studying."], a: 0 },
      { say: "I'm sorry, but the professor has cancelled today's class.", o: ["Oh, thanks for letting me know.", "Yes, I'm the professor.", "The class is in room 12.", "I'll cancel my phone."], a: 0 },
      { say: "How long did it take you to finish the essay?", o: ["About three hours in total.", "It was about climate change.", "I finished it at the library.", "It's two thousand words long."], a: 0 },
      { say: "Could you lend me your notes from Monday's lecture?", o: ["Of course, I'll send them to you tonight.", "Monday is my favourite day.", "The lecture hall is very big.", "I didn't lend anything."], a: 0 }
    ],
    conversation: { script: "Student: Hi, I'd like to change my accommodation. My room is too far from my classes. Officer: I see. We have a room available in North Hall, which is a five-minute walk from the science building. Student: That sounds perfect. Is it more expensive? Officer: It's twenty pounds more per month, but it includes the internet. You can move next Saturday if you sign the form today.",
      qs: [{ q: "Why does the student want to move?", o: ["The room is far from classes", "The room is too expensive", "The room has no internet", "The room is too small"], a: 0 },
           { q: "What does the student need to do today?", o: ["Sign a form", "Pay twenty pounds", "Visit North Hall", "Move his things"], a: 0 }] },
    announcement: { script: "Attention, please. Because of the storm forecast for this afternoon, all outdoor sports activities are cancelled today. The indoor sports centre will stay open until ten p.m. Students who booked a tennis court can use their booking next week at no extra cost.",
      qs: [{ q: "Why are outdoor activities cancelled?", o: ["A storm is expected", "The courts are being repaired", "It is a public holiday", "There are not enough staff"], a: 0 },
           { q: "What can students with a tennis booking do?", o: ["Use it next week for free", "Get their money back today", "Play indoors tonight", "Book a new court online"], a: 0 }] },
    talk: { script: "Today we're looking at how honeybees communicate. When a bee finds a good source of food, it returns to the hive and performs what scientists call the waggle dance. The angle of the dance tells the other bees the direction of the food compared with the sun. The length of the dance tells them how far away it is: the longer the waggle, the further the food. This allows the whole colony to collect food very efficiently.",
      qs: [{ q: "What is the talk mainly about?", o: ["How bees share information about food", "How bees build their hives", "Why bees are disappearing", "How bees make honey"], a: 0 },
           { q: "What does the angle of the dance show?", o: ["The direction of the food", "The distance to the food", "The quality of the food", "The number of bees needed"], a: 0 },
           { q: "According to the speaker, a longer waggle means…", o: ["the food is further away", "the food is better", "the sun is lower", "the colony is larger"], a: 0 }] },
    build: [
      { prompt: "What did you think of the new library?", words: ["I", "found", "it", "much", "quieter", "than", "the", "old", "one"] },
      { prompt: "When is the assignment due?", words: ["it", "has", "to", "be", "submitted", "by", "Friday"] },
      { prompt: "Why were you late this morning?", words: ["my", "bus", "was", "delayed", "because", "of", "the", "rain"] },
      { prompt: "Have you decided on your topic?", words: ["I", "am", "going", "to", "write", "about", "renewable", "energy"] },
      { prompt: "Where did you hear about the job?", words: ["a", "friend", "told", "me", "about", "it", "last", "week"] }
    ],
    email: { situation: "You bought a textbook online for your course, but the wrong edition was delivered. Write an email to the bookshop.", bullets: ["Explain what you ordered and what you received", "Say why you need the correct edition", "Ask what they will do to solve the problem"] },
    discussion: { professor: "This week we are discussing work and study. Some people believe that university students should have a part-time job, while others think students should focus only on their studies. What is your opinion, and why?",
      students: [{ name: "Lina", text: "I think a part-time job is useful. It teaches you to manage your time and gives you real experience that employers want." },
                 { name: "Omar", text: "I disagree. Studying at university is already a full-time job. If students work, their grades will probably suffer." }] },
    repeat: ["Welcome to the student centre.", "The library opens at eight.", "Please turn off your phone during the lecture.", "The bus to the city leaves every twenty minutes.", "You can find the course timetable on the university website.", "Remember to bring your student card when you take an exam.", "If you have any questions about your accommodation, please contact the housing office."],
    interview: ["Tell me about a subject you enjoyed studying at school. Why did you like it?", "Do you prefer to study alone or with other people? Why?", "Some people say that technology makes learning easier. Do you agree?", "What is one skill you would like to learn in the future, and how would you learn it?"]
  },
  /* ===================== TEST B ===================== */
  {
    id: "B",
    cw: "Wat{er} covers mo{re} than seventy perc{ent} of the Earth's surf{ace}, but on{ly} a small am{ount} of it is fre{sh}. As popul{ations} grow, man{y} countries face ser{ious} water shortages.",
    daily: [
      { kind: "Post", title: "Student forum — Lost and found", text: "Hi everyone! I left a black umbrella and a blue notebook in Room 204 after the economics seminar yesterday afternoon. The notebook has all my notes for the final exam, so I really need it back. If you found them, please message me or leave them at the reception desk. Thank you! — Sami",
        qs: [{ q: "What is Sami mainly worried about?", o: ["Losing his exam notes", "Losing his umbrella", "Missing the seminar", "Failing economics"], a: 0 },
             { q: "Where can people leave the items?", o: ["At the reception desk", "In Room 204", "At the library", "With the professor"], a: 0 }] },
      { kind: "Text message", title: "From: Dr Haddad", text: "Hi all — tomorrow's tutorial is moved from 10:00 to 14:00 because of a faculty meeting. Same room. Please read chapter 6 before we meet and bring two questions to discuss.",
        qs: [{ q: "What has changed about the tutorial?", o: ["The time", "The room", "The teacher", "The day"], a: 0 },
             { q: "What should students prepare?", o: ["Two questions about chapter 6", "A presentation", "A written summary", "Their exam results"], a: 0 }] }
    ],
    academic: { title: "The Science of Sleep", text: "For a long time, sleep was seen simply as a period of rest. Today, scientists know that the brain stays very active at night. During deep sleep, the brain organises information learned during the day and stores it in long-term memory. This is why students who sleep well after studying often remember more than those who stay up late.\n\nSleep also helps the body. Without enough of it, people become ill more easily, and their ability to concentrate drops. Despite this, many adults sleep less than the recommended seven to nine hours, often because of long working hours and the use of phones late at night.",
      qs: [{ q: "What is the main idea of the passage?", o: ["Sleep is important for the brain and body", "Students should study at night", "Phones help people sleep", "Adults sleep more than children"], a: 0 },
           { q: "What happens in the brain during deep sleep?", o: ["It organises and stores information", "It stops working completely", "It forgets the day", "It produces new cells"], a: 0 },
           { q: "The word \"concentrate\" is closest in meaning to…", o: ["focus", "relax", "remember", "sleep"], a: 0 },
           { q: "Which reason for sleeping less is mentioned?", o: ["Using phones late at night", "Eating too much", "Doing sport", "Noisy neighbours"], a: 0 }] },
    choose: [
      { say: "Is this seat taken?", o: ["No, please go ahead.", "Yes, I took the bus.", "The seat is blue.", "I'm taking a course."], a: 0 },
      { say: "I can't open the file you sent me.", o: ["Let me send it again in a different format.", "The file is very long.", "I opened the door.", "Yes, I sent it yesterday."], a: 0 },
      { say: "What did you think of the guest speaker?", o: ["She was really interesting.", "She spoke at ten o'clock.", "I think about it often.", "The speaker was loud."], a: 0 },
      { say: "Are you going to the career fair this weekend?", o: ["I'd like to, if I finish my essay.", "The fair was last year.", "I'm going home now.", "Yes, it's very fair."], a: 0 },
      { say: "Could you help me carry these boxes?", o: ["Of course, where do they go?", "The boxes are heavy.", "I carried them yesterday.", "No, they're cardboard."], a: 0 }
    ],
    conversation: { script: "Woman: Hey Karim, are you ready for the presentation tomorrow? Karim: Not really. I finished the slides, but I haven't practised the timing. Woman: The professor said ten minutes maximum. Why don't we meet in the library tonight and practise together? Karim: Good idea. Let's say seven o'clock?",
      qs: [{ q: "What does Karim still need to do?", o: ["Practise the timing", "Make the slides", "Choose a topic", "Book a room"], a: 0 },
           { q: "What do the speakers decide to do?", o: ["Practise together in the library", "Ask the professor for more time", "Cancel the presentation", "Meet the professor at seven"], a: 0 }] },
    announcement: { script: "Good morning, students. The university's annual book sale will take place next Wednesday in the main hall from nine a.m. to four p.m. All books cost one or two pounds, and the money will go to the student support fund. Volunteers are still needed to help set up on Tuesday evening.",
      qs: [{ q: "What will the money from the sale be used for?", o: ["The student support fund", "New library books", "The main hall", "Volunteer salaries"], a: 0 },
           { q: "When are volunteers needed?", o: ["Tuesday evening", "Wednesday morning", "Wednesday afternoon", "All week"], a: 0 }] },
    talk: { script: "In today's lecture we'll look at the Sahara desert. It's hard to imagine, but around eight thousand years ago, large parts of the Sahara were green. There were lakes, grasslands and animals such as hippos and giraffes. Rock paintings found in Algeria and Libya show people hunting and keeping cattle. The change came mainly from small shifts in the Earth's orbit, which weakened the summer rains over North Africa. Over a few thousand years, the region slowly became the desert we know today.",
      qs: [{ q: "What is the main topic of the lecture?", o: ["How the Sahara used to be green", "How to survive in the desert", "Why hippos live in Africa", "How rock paintings are made"], a: 0 },
           { q: "What evidence does the speaker mention?", o: ["Rock paintings", "Old maps", "Written diaries", "Satellite photos"], a: 0 },
           { q: "What mainly caused the change?", o: ["Changes in the Earth's orbit", "Human farming", "Volcanic eruptions", "A rise in sea level"], a: 0 }] },
    build: [
      { prompt: "How was your weekend?", words: ["it", "was", "relaxing", "but", "a", "little", "too", "short"] },
      { prompt: "Can you recommend a good book?", words: ["you", "should", "read", "the", "novel", "I", "finished", "yesterday"] },
      { prompt: "What did the professor say about the exam?", words: ["she", "said", "it", "would", "cover", "all", "six", "chapters"] },
      { prompt: "Why did you choose this university?", words: ["it", "has", "one", "of", "the", "best", "engineering", "programmes"] },
      { prompt: "Are you coming to the party?", words: ["I", "would", "love", "to", "but", "I", "have", "to", "work"] }
    ],
    email: { situation: "Your study group meets every Tuesday, but you have a new part-time job on Tuesdays. Write an email to the members of your group.", bullets: ["Explain your situation", "Suggest another day or time to meet", "Say how you will catch up on what you miss"] },
    discussion: { professor: "Many universities now offer courses completely online. Do you think online courses are as effective as classes on campus? Explain your view.",
      students: [{ name: "Yacine", text: "Online courses are just as good. You can watch the lectures again and study at your own pace, which helps a lot." },
                 { name: "Sara", text: "I prefer campus classes. Talking with the teacher and other students face to face helps me understand and stay motivated." }] },
    repeat: ["Good morning, everyone.", "The exam starts at nine o'clock.", "Please write your name on every page.", "The cafeteria is closed for cleaning this afternoon.", "Students should choose their research topic before the end of the month.", "You will receive your results by email within three weeks.", "If you would like extra help with your writing, you can book a session at the language centre."],
    interview: ["Describe a place in your town that you like to visit. Why do you like it?", "Do you think it is better to study in your own country or abroad? Why?", "How do you usually prepare for an important exam?", "Some people prefer to read books, others prefer to watch videos to learn. Which do you prefer?"]
  }
];
