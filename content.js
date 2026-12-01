/* Content packs (AI-generated). Each item: [English text, Thai meaning].
   IMPORTANT: only APPEND new items to the end of a pack — ids are based on position. */
window.PACKS = [
  { id: 'standup', title: 'Daily Stand-up', items: [
    ['Yesterday I worked on the login API.', 'เมื่อวานผมทำ API ล็อกอิน'],
    ["Today I'm planning to finish the code review.", 'วันนี้ตั้งใจว่าจะรีวิวโค้ดให้เสร็จ'],
    ["I'm blocked on the staging environment.", 'ผมติดอยู่ที่ environment staging'],
    ['I should be done by the end of the day.', 'น่าจะเสร็จภายในสิ้นวัน'],
    ['It took longer than I expected.', 'ใช้เวลานานกว่าที่คิดไว้'],
    ['No blockers on my side.', 'ฝั่งผมไม่มีอะไรติดขัด'],
    ["I'll follow up with you after this call.", 'เดี๋ยวผมตามคุยกับคุณหลังคอลนี้'],
    ["Quick update from me. Yesterday I fixed the timeout issue, and today I'll start on the new dashboard. No blockers.", 'อัปเดตสั้นๆ เมื่อวานแก้ปัญหา timeout แล้ว วันนี้จะเริ่มทำ dashboard ใหม่ ไม่มีอะไรติด']
  ] },
  { id: 'help', title: 'Asking for Help', items: [
    ['Could you take a quick look at this?', 'ช่วยดูอันนี้ให้หน่อยได้ไหม'],
    ['Do you have a minute to help me with something?', 'มีเวลาสักครู่ช่วยผมเรื่องหนึ่งไหม'],
    ['Could you walk me through how this works?', 'ช่วยอธิบายทีละขั้นว่าอันนี้ทำงานยังไงได้ไหม'],
    ["I'm not sure I understand the requirement.", 'ผมไม่แน่ใจว่าเข้าใจ requirement ถูกไหม'],
    ['Is there any documentation I can read?', 'มีเอกสารให้อ่านไหม'],
    ['Would you mind pairing with me for ten minutes?', 'รบกวน pair กับผมสักสิบนาทีได้ไหม'],
    ['Thanks, that really helps.', 'ขอบคุณ ช่วยได้เยอะเลย']
  ] },
  { id: 'bug', title: 'Bugs & Incidents', items: [
    ['I can reproduce the issue on my machine.', 'ผมทำให้เกิดปัญหาซ้ำได้บนเครื่องผม'],
    ['It only happens under heavy load.', 'มันเกิดเฉพาะตอนโหลดหนัก'],
    ['I think the root cause is a race condition.', 'ผมคิดว่าต้นเหตุคือ race condition'],
    ["Here's what I've tried so far.", 'นี่คือสิ่งที่ผมลองไปแล้ว'],
    ['The logs show a timeout error.', 'log แสดง error แบบ timeout'],
    ["I'll roll back the change for now.", 'ตอนนี้ผมจะ rollback การเปลี่ยนแปลงก่อน'],
    ['Let me share my screen.', 'ขอแชร์หน้าจอนะ'],
    ["We're seeing elevated error rates since the last deployment. I'm looking into it now and will update you in thirty minutes.", 'error สูงขึ้นตั้งแต่ deploy ครั้งล่าสุด ตอนนี้กำลังตรวจสอบ และจะอัปเดตภายในครึ่งชั่วโมง']
  ] },
  { id: 'pushback', title: 'Polite Push Back', items: [
    ["I see your point, but I'm a bit concerned about the timeline.", 'เข้าใจที่คุณพูด แต่ผมกังวลเรื่อง timeline นิดหน่อย'],
    ['Could we consider an alternative approach?', 'เราลองพิจารณาแนวทางอื่นได้ไหม'],
    ["I'd prefer to stay with the current design for now.", 'ตอนนี้ผมอยากใช้ดีไซน์เดิมไปก่อน'],
    ["That might be risky, because we don't have enough tests.", 'อาจเสี่ยง เพราะเรามี test ไม่พอ'],
    ['Can we push this to the next sprint?', 'เลื่อนไป sprint หน้าได้ไหม'],
    ["I don't think we can make it by Friday.", 'ผมไม่คิดว่าจะทันวันศุกร์'],
    ["Let's discuss the trade-offs.", 'มาคุยเรื่อง trade-off กันเถอะ']
  ] },
  { id: 'repair', title: 'Repair Phrases (กู้สถานการณ์)', items: [
    ['Sorry, could you say that again?', 'ขอโทษ ช่วยพูดอีกครั้งได้ไหม'],
    ['Could you speak a little slower, please?', 'ช่วยพูดช้าลงนิดนึงได้ไหม'],
    ['Let me rephrase that.', 'ขอพูดใหม่อีกแบบนะ'],
    ['What I mean is, we need more time.', 'ที่ผมหมายถึงคือ เราต้องการเวลาเพิ่ม'],
    ['Sorry, I lost my train of thought.', 'ขอโทษ ผมลืมว่าจะพูดอะไร'],
    ["What I'm trying to say is, the design needs to change.", 'สิ่งที่ผมพยายามจะบอกคือ ดีไซน์ต้องเปลี่ยน'],
    ['Just to make sure I understood, you want me to update the API?', 'ขอยืนยันว่าเข้าใจถูกนะ คุณอยากให้ผมอัปเดต API ใช่ไหม'],
    ['Give me a second to think about it.', 'ขอเวลาคิดสักครู่']
  ] },
  { id: 'small', title: 'Small Talk', items: [
    ["How's it going?", 'เป็นไงบ้าง'],
    ['Did you have a good weekend?', 'สุดสัปดาห์เป็นยังไงบ้าง'],
    ['Thanks for joining.', 'ขอบคุณที่เข้าร่วม'],
    ["Sorry I'm late.", 'ขอโทษที่มาสาย'],
    ["I'll catch you later.", 'ไว้เจอกันนะ'],
    ['That sounds great.', 'ฟังดูดีเลย'],
    ["Let's keep in touch.", 'ติดต่อกันไว้นะ']
  ] },
  { id: 'meeting', title: 'Meetings & Wrap-up', items: [
    ['Can we go over the action items?', 'เรามาทบทวน action item กันได้ไหม'],
    ["Who's going to own this?", 'ใครจะรับผิดชอบเรื่องนี้'],
    ['Let me summarize what we agreed on.', 'ขอสรุปสิ่งที่เราตกลงกัน'],
    ['Could you send me the meeting notes?', 'ช่วยส่งบันทึกประชุมให้ผมได้ไหม'],
    ["I'll send a follow-up email.", 'เดี๋ยวผมส่งอีเมลสรุปตามไปให้'],
    ["Let's circle back on this tomorrow.", 'พรุ่งนี้มากลับมาคุยเรื่องนี้กันอีกที'],
    ['Does that make sense?', 'พอเข้าใจไหม']
  ] },
  // IT meeting dialogues — appended to preserve existing pack item IDs.
  { id: 'it-meeting-dialogues', title: 'IT Meeting Dialogues', items: [["Could you give us a quick update on the project?","ช่วยอัปเดตความคืบหน้าของโปรเจกต์ให้พวกเราฟังสั้น ๆ ได้ไหม"],["Sure. We're on track, and we're planning to finish the development this week.","ได้เลยครับ ตอนนี้ยังเป็นไปตามแผน และเราวางแผนจะพัฒนาส่วนนี้ให้เสร็จภายในสัปดาห์นี้"],["We're still working on the API integration.","เรายังอยู่ระหว่างทำ API integration"],["The main issue is that the other team hasn't provided the test credentials yet.","ปัญหาหลักคืออีกทีมยังไม่ได้ส่ง credentials สำหรับทดสอบมาให้"],["Do we have an estimated timeline for this?","เราพอจะมีกรอบเวลาที่คาดการณ์ไว้สำหรับเรื่องนี้ไหม"],["I expect it will take another two days.","ผมคาดว่าน่าจะใช้เวลาอีกประมาณสองวัน"],["Let me check the details before I confirm.","ขอผมตรวจสอบรายละเอียดก่อนยืนยันนะครับ"],["Can I add one point here?","ขอเสริมอีกหนึ่งประเด็นได้ไหมครับ"],["From the architecture perspective, we should consider the impact on the existing services.","ในมุมมองด้านสถาปัตยกรรมระบบ เราควรพิจารณาผลกระทบต่อ services ที่มีอยู่ด้วย"],["I agree, especially when it comes to security and scalability.","เห็นด้วยครับ โดยเฉพาะเรื่องความปลอดภัยและความสามารถในการรองรับการขยายระบบ"],["Could you explain why we need to change the current approach?","ช่วยอธิบายได้ไหมว่าทำไมเราจึงต้องเปลี่ยนแนวทางปัจจุบัน"],["The current solution may cause performance issues when traffic increases.","โซลูชันปัจจุบันอาจทำให้เกิดปัญหาด้าน performance เมื่อปริมาณ traffic เพิ่มขึ้น"],["That's a good point. Let's review the options before making a decision.","เป็นประเด็นที่ดีครับ เรามาทบทวนทางเลือกต่าง ๆ ก่อนตัดสินใจกัน"],["I'm not sure I fully understand the requirement.","ผมยังไม่แน่ใจว่าเข้าใจ requirement ทั้งหมดถูกต้อง"],["Could you give me an example of the expected behavior?","ช่วยยกตัวอย่างพฤติกรรมของระบบที่คาดหวังได้ไหมครับ"],["Just to confirm, are we talking about the production environment or staging?","ขอยืนยันอีกครั้ง เรากำลังพูดถึง production environment หรือ staging ครับ"],["I have a concern about the proposed timeline.","ผมมีข้อกังวลเกี่ยวกับ timeline ที่เสนอมา"],["We may need more time to complete the testing properly.","เราอาจต้องใช้เวลาเพิ่มเพื่อทดสอบให้เรียบร้อย"],["Could we move this item to the next sprint?","เราสามารถเลื่อนงานส่วนนี้ไป sprint ถัดไปได้ไหมครับ"],["I understand the urgency, but I don't want us to compromise the quality.","ผมเข้าใจว่าเรื่องนี้เร่งด่วน แต่ไม่อยากให้เราลดทอนคุณภาพของงาน"],["What do you think is the best way to move forward?","คุณคิดว่าแนวทางที่ดีที่สุดในการเดินหน้าต่อคืออะไร"],["I suggest we split this into two phases.","ผมเสนอให้เราแบ่งงานนี้ออกเป็นสองเฟส"],["That sounds reasonable. What would be included in the first phase?","ฟังดูสมเหตุสมผลครับ แล้วเฟสแรกจะครอบคลุมอะไรบ้าง"],["Let's align on the scope first, then we can discuss the timeline.","เรามาตกลงขอบเขตงานให้ตรงกันก่อน แล้วค่อยคุยเรื่อง timeline"],["Could you share your screen and walk us through the issue?","ช่วยแชร์หน้าจอและอธิบายปัญหาให้พวกเราดูทีละขั้นตอนได้ไหม"],["As you can see, the request is timing out when it calls the downstream service.","อย่างที่เห็น request เกิด timeout ตอนเรียก downstream service"],["Have we checked the application logs and monitoring dashboards?","เราได้ตรวจสอบ application logs และ monitoring dashboards แล้วหรือยัง"],["Yes. The logs show that the response time increased after the latest deployment.","ตรวจสอบแล้วครับ logs แสดงว่า response time เพิ่มขึ้นหลัง deployment ล่าสุด"],["Could this be related to the configuration change?","เรื่องนี้อาจเกี่ยวข้องกับการเปลี่ยน configuration หรือเปล่า"],["It's possible. I'll compare the configuration with the previous version.","เป็นไปได้ครับ ผมจะเปรียบเทียบ configuration กับเวอร์ชันก่อนหน้า"],["Who can take ownership of this action item?","ใครสามารถรับผิดชอบ action item นี้ได้บ้าง"],["I'll take care of it and share an update by tomorrow.","ผมจะรับผิดชอบเรื่องนี้ และจะอัปเดตให้ทราบภายในวันพรุ่งนี้"],["Could you help coordinate with the infrastructure team?","ช่วยประสานงานกับทีม infrastructure ให้หน่อยได้ไหมครับ"],["Sure. I'll reach out to them after this meeting.","ได้ครับ เดี๋ยวผมติดต่อทีมหลังจบประชุมนี้"],["Before we wrap up, let's quickly review the key decisions.","ก่อนจบประชุม เรามาทบทวนข้อสรุปสำคัญกันสั้น ๆ"],["So, we're going to keep the current design and revisit it after the performance test.","สรุปคือเราจะใช้ดีไซน์ปัจจุบันต่อไป และกลับมาพิจารณาอีกครั้งหลัง performance test"],["I'll update the document and share the meeting notes.","ผมจะอัปเดตเอกสารและส่งบันทึกการประชุมให้"],["Please let me know if I missed anything.","ช่วยแจ้งผมด้วยนะครับ หากมีประเด็นไหนที่ผมตกหล่นไป"],["I think we've covered everything for today.","ผมคิดว่าวันนี้เราคุยกันครบทุกประเด็นแล้ว"],["Thanks, everyone. Let's keep each other posted.","ขอบคุณทุกคนครับ คอยอัปเดตความคืบหน้าให้กันด้วยนะครับ"]] },
,
  { id: 'daily-meeting-dialogues', title: 'Daily Meeting Dialogues', items: [["Facilitator: Good morning, everyone. Let's get started with our daily stand-up.","ผู้นำประชุม: สวัสดีตอนเช้าทุกคนครับ/ค่ะ มาเริ่ม daily stand-up กันเลย"],["Facilitator: What did you work on yesterday?","ผู้นำประชุม: เมื่อวานคุณทำงานอะไรไปบ้าง"],["Alex: I finished the API changes and deployed them to the staging environment.","อเล็กซ์: ผมทำการแก้ไข API เสร็จแล้ว และ deploy ขึ้น staging environment แล้ว"],["Facilitator: Great. What are you planning to work on today?","ผู้นำประชุม: ดีเลยครับ/ค่ะ วันนี้คุณวางแผนจะทำอะไรต่อ"],["Alex: I'll run the integration tests and fix any issues I find.","อเล็กซ์: ผมจะรัน integration tests และแก้ปัญหาที่พบ"],["Facilitator: Do you have any blockers?","ผู้นำประชุม: มีอะไรติดขัดหรือเป็นอุปสรรคไหม"],["Alex: I'm waiting for the test credentials from the infrastructure team.","อเล็กซ์: ผมกำลังรอ credentials สำหรับทดสอบจากทีม infrastructure"],["Facilitator: Have you followed up with them?","ผู้นำประชุม: คุณได้ติดตามเรื่องนี้กับทีมเขาแล้วหรือยัง"],["Alex: Yes, I sent them a message this morning. I'll follow up again after the meeting.","อเล็กซ์: ส่งข้อความไปแล้วเมื่อเช้านี้ครับ ผมจะติดตามอีกครั้งหลังประชุม"],["Facilitator: Okay. Ben, could you help Alex get the credentials?","ผู้นำประชุม: โอเคครับ/ค่ะ เบนช่วยอเล็กซ์ติดตาม credentials ให้หน่อยได้ไหม"],["Ben: Sure. I'll contact the infrastructure team and update the group.","เบน: ได้ครับ ผมจะติดต่อทีม infrastructure และแจ้งความคืบหน้าให้ทุกคนทราบ"],["Facilitator: Thanks. Is there anything else we should know about?","ผู้นำประชุม: ขอบคุณครับ/ค่ะ มีเรื่องอื่นที่ทุกคนควรทราบอีกไหม"],["Alex: That's all from me. I'll share the test results once they're ready.","อเล็กซ์: ฝั่งผมมีเท่านี้ครับ ผมจะแชร์ผลการทดสอบเมื่อพร้อม"],["Facilitator: Thanks, everyone. Let's keep moving and raise any blockers early.","ผู้นำประชุม: ขอบคุณทุกคนครับ/ค่ะ เดินหน้าต่อกันได้เลย และแจ้งอุปสรรคให้เร็วที่สุด"]] }
];

window.CONTENT = window.PACKS.reduce(function (acc, p) {
  p.items.forEach(function (x, i) {
    acc.push({ id: p.id + '-' + (i + 1), pack: p.id, packTitle: p.title,
      type: x[0].split(' ').length > 9 ? 'clip' : 'chunk', text: x[0], th: x[1] });
  });
  return acc;
}, []);
