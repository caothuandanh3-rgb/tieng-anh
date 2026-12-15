window.ROADMAP = {
  start: "2026-12-01", end: "2027-04-01",
  phases: [
    {n:1, name:"Giai đoạn 1 · Nền tảng phản xạ", weeks:"Tuần 1–4", goal:"Nói câu ngắn tự nhiên về bản thân & đời sống hằng ngày. Quen nghe tốc độ chậm–vừa. Trả lời mỗi câu 30 giây không dừng."},
    {n:2, name:"Giai đoạn 2 · Mở rộng & nói dài", weeks:"Tuần 5–9", goal:"Kể chuyện quá khứ, nêu ý kiến, so sánh. Nghe hội thoại công việc. Trả lời 60 giây, nói liền 2 phút một chủ đề quen."},
    {n:3, name:"Giai đoạn 3 · Phỏng vấn", weeks:"Tuần 10–14", goal:"Thuộc khung trả lời các câu phỏng vấn phổ biến, kể chuyện STAR có số liệu. Trả lời 90–120 giây. Phỏng vấn thử 60–90 phút."},
    {n:4, name:"Giai đoạn 4 · Sức bền & thực chiến", weeks:"Tuần 15–17", goal:"Duy trì hội thoại 1–2 tiếng. Nghe tốc độ 1.15x. Phỏng vấn thử với người thật/Claude, sửa lỗi lặp lại."}
  ],
  weeks: [
    {w:1, p:1, focus:"Chào hỏi & giới thiệu bản thân", vocab:["greetings","family"], grammar:["present-simple","articles"], listen:["meet-new-colleague","weekend-chat"], speak:"d-self", talk:30, mock:15, task:"Viết & thu âm bài giới thiệu bản thân 30 giây (tên, quê, gia đình, công việc)."},
    {w:2, p:1, focus:"Thói quen & nơi ở", vocab:["routine","home"], grammar:["present-continuous","prepositions"], listen:["weather-plans","hobbies-chat"], speak:"d-routine", talk:30, mock:15, task:"Mỗi tối tự kể 'Hôm nay của tôi' 1 phút bằng tiếng Anh."},
    {w:3, p:1, focus:"Ăn uống, mua sắm & kể chuyện quá khứ", vocab:["food","shopping"], grammar:["past-simple","irregular"], listen:["ordering-food","shopping-return"], speak:"d-routine", talk:30, mock:20, task:"Học thuộc 30 động từ bất quy tắc. Kể lại cuối tuần trước 1 phút."},
    {w:4, p:1, focus:"Đi lại, thời tiết & đặt câu hỏi — ÔN TẬP GĐ1", vocab:["transport","weather"], grammar:["questions","quantifiers"], listen:["asking-directions","airport-taxi"], speak:"d-free", talk:30, mock:20, task:"Ôn tất cả thẻ 'Cần ôn'. Nghe chay lại 8 bài nghe đã học."},
    {w:5, p:2, focus:"Sở thích, cảm xúc & kinh nghiệm sống", vocab:["hobbies","feelings"], grammar:["present-perfect"], listen:["improve-speaking-talk","hobbies-chat"], speak:"d-free", talk:60, mock:30, task:"Trả lời 'Have you ever...?' 10 câu. Bắt đầu nghe thêm 20 phút/ngày khi đi đường."},
    {w:6, p:2, focus:"Sức khỏe, du lịch & kế hoạch", vocab:["health","travel"], grammar:["future","modals"], listen:["at-the-doctor","hotel-checkin"], speak:"d-opinion", talk:60, mock:30, task:"Nói 2 phút: 'Chuyến đi đáng nhớ nhất' và 'Kế hoạch năm 2027'."},
    {w:7, p:2, focus:"Công nghệ, công việc & so sánh", vocab:["tech","work"], grammar:["comparison","linking"], listen:["tech-help","first-day"], speak:"d-opinion", talk:60, mock:40, task:"Dùng ít nhất 6 từ nối trong mỗi câu trả lời. Nói 2 phút: so sánh công việc cũ và mới."},
    {w:8, p:2, focus:"Gọi điện, họp & lịch sự trong công việc", vocab:["phone","fluency"], grammar:["polite","gerund-infinitive"], listen:["phone-call-hr","complaint-call"], speak:"i-intro", talk:60, mock:40, task:"Thuộc 20 câu giữ mạch nói. Hoàn thiện 'Tell me about yourself' 90 giây."},
    {w:9, p:2, focus:"Kể chuyện mạch lạc — ÔN TẬP GĐ2", vocab:[], grammar:["used-to","past-continuous"], listen:["work-from-home","team-meeting"], speak:"long", talk:90, mock:45, task:"Mỗi ngày 1 chủ đề nói dài 2 phút (mục 'Nói dài'). Ôn lại toàn bộ thẻ 'Cần ôn'."},
    {w:10, p:3, focus:"Mở đầu phỏng vấn: bạn là ai, vì sao chọn công ty", vocab:["interview"], grammar:["conditionals"], listen:["tell-me-about-yourself","why-this-company"], speak:"i-intro", talk:90, mock:60, task:"Viết dàn ý (không viết cả bài) cho 7 câu mở đầu. Tìm hiểu 2–3 công ty bạn muốn ứng tuyển."},
    {w:11, p:3, focus:"Điểm mạnh, điểm yếu, tính cách", vocab:["strengths"], grammar:["relative"], listen:["strengths-weaknesses","interview-closing"], speak:"i-strength", talk:90, mock:60, task:"Chuẩn bị 3 điểm mạnh, mỗi điểm 1 ví dụ thật có kết quả cụ thể."},
    {w:12, p:3, focus:"Kinh nghiệm & câu chuyện STAR", vocab:["experience"], grammar:["passive"], listen:["star-challenge","teamwork-conflict"], speak:"i-exp", talk:120, mock:75, task:"Chuẩn bị 5 câu chuyện STAR thật của bạn: thành tích, sai lầm, xung đột, deadline gấp, cải tiến."},
    {w:13, p:3, focus:"Mục tiêu nghề nghiệp & tình huống giả định", vocab:["goals"], grammar:["reported"], listen:["team-meeting","why-this-company"], speak:"i-future", talk:120, mock:90, task:"Trả lời 'What would you do if...?' 10 tình huống. Kể lại 1 buổi họp bằng câu tường thuật."},
    {w:14, p:3, focus:"Lương, phúc lợi & kết thúc phỏng vấn — ÔN TẬP GĐ3", vocab:["salary"], grammar:[], listen:["salary-benefits","interview-closing"], speak:"i-future", talk:120, mock:90, task:"Chuẩn bị mức lương mong muốn + 3 câu hỏi cho nhà tuyển dụng. Phỏng vấn thử 30 câu."},
    {w:15, p:4, focus:"Sức bền: phỏng vấn dài & nghe nhanh", vocab:[], grammar:[], listen:["star-challenge","work-from-home","complaint-call"], speak:"long", talk:120, mock:90, task:"Nghe lại bài cấp 3 ở tốc độ 1.15x, nghe chay. Phỏng vấn thử với Claude trong dự án (\"Mock interview tuần 15\")."},
    {w:16, p:4, focus:"Thực chiến với người thật", vocab:[], grammar:[], listen:["team-meeting","salary-benefits","teamwork-conflict"], speak:"i-exp", talk:120, mock:120, task:"Ít nhất 2 buổi nói với người thật (giáo viên online, bạn bè, Claude voice). Ghi lại lỗi lặp lại và luyện riêng."},
    {w:17, p:4, focus:"Tổng duyệt trước mục tiêu (đến 1/4/2027)", vocab:[], grammar:[], listen:["tell-me-about-yourself","why-this-company","interview-closing"], speak:"i-intro", talk:120, mock:120, task:"2 buổi phỏng vấn thử 2 tiếng. Nghỉ ngơi đủ trước buổi phỏng vấn thật. Tự tin lên!"}
  ],
  daily: [
    ["10'", "🎧 Nghe chủ động", "Bài nghe của tuần: nghe chay → trả lời câu hỏi → xem script."],
    ["10'", "🗣️ Shadowing", "5–8 câu trong bài nghe, nhắc lại y hệt. Ghi âm ít nhất 2 câu."],
    ["10'", "🃏 Flashcard", "Học 10 thẻ mới + ôn thẻ 'Cần ôn'. Đọc to câu ví dụ."],
    ["5'", "📐 Ngữ pháp", "Đọc bài của tuần, nghe & đọc to ví dụ, làm bài tập nhanh."],
    ["20'", "⚡ Phản xạ nói", "6–10 câu hỏi trong nhóm của tuần, có ghi âm, nghe lại câu mẫu."],
    ["5'", "📝 Ghi chú", "Ghi 1–3 câu bạn chưa nói được → hỏi Claude cách nói tự nhiên."]
  ],
  week: [
    ["Thứ 2 – 6", "Lịch 60 phút ở trên. Thêm 20–30 phút nghe thụ động khi đi đường (MP3 bài nghe, podcast)."],
    ["Thứ 7", "Phỏng vấn thử (thời lượng theo tuần) ở trang Nói, hoặc nhắn Claude 'Mock interview tuần X'."],
    ["Chủ nhật", "Ôn nhẹ: thẻ 'Cần ôn', nghe lại 2 bài của tuần. Nghỉ ngơi."]
  ]
};

// v2: từ vựng mở rộng B1→C1, bài nghe dài 3 cấp và mục tiêu nói dài 1 chủ đề
(function(R){
  const plus = {
    1:{v:["self","people","social","questions"], l:["self-1","career-1"], p:["mindset","mouth-voice"], long:2},
    2:{v:["city","household","leisure","food"], l:["workday-1","team-1"], p:["ending-sounds"], long:3},
    3:{v:["money","services","cooking","clothes"], l:["money-1","wellbeing-1"], p:["vowels-i-u"], long:3},
    4:{v:["travel","airport","numbers","linkers"], l:["travel-1","society-1","auto-1","problem-1"], p:["vowels-e-ae"], long:5},
    5:{v:["feelings2","wellbeing","fitness","medical"], l:["self-2","career-2"], p:["vowels-schwa"], long:5},
    6:{v:["talk","opinions","adjectives","idioms"], l:["wellbeing-2","travel-2"], p:["vowels-a-o","diphthongs"], long:7},
    7:{v:["workday","digital","process","safety"], l:["workday-2","auto-2"], p:["stops-p-t-k"], long:8},
    8:{v:["meetings","present","team","colloc"], l:["team-2","problem-2"], p:["th-sounds"], long:10},
    9:{v:["describe","phrasal","phrasal2","nature","energy"], l:["money-2","society-2"], p:["sibilants"], long:12},
    10:{v:["career","character","interview2"], l:["self-3"], p:["r-l-n-ng"], long:15},
    11:{v:["problem","verbs","customer"], l:["career-3"], p:["s-ed-endings"], long:15},
    12:{v:["auto","evtech","future"], l:["problem-3","team-3"], p:["word-stress"], long:20},
    13:{v:["learning","education","office","hr"], l:["auto-3","workday-3"], p:["sentence-rhythm"], long:20},
    14:{v:["negotiate","economy","admin"], l:["money-3"], p:["linking"], long:25},
    15:{v:["society","govt","media","law"], l:["wellbeing-3","travel-3"], p:["american-t-elision"], long:30},
    16:{v:["vietnam","arts","relations"], l:["society-3"], p:["intonation"], long:45},
    17:{v:[], l:["career-3","team-3","society-3"], p:[], long:60}
  };
  R.weeks.forEach(w => { const p = plus[w.w]; if (p) { w.vocab2 = p.v; w.listen2 = p.l; w.pron = p.p || []; w.long = p.long; } });
  R.longGoal = "Mục tiêu cuối: nói chuyện 30–60 phút về MỘT chủ đề với người phỏng vấn mà không bị vấp.";
  R.phases[0].goal += " Nói liền 2–5 phút về một chủ đề quen.";
  R.phases[1].goal += " Bài nghe dài cấp Trung bình (10'). Nói liền 5–12 phút một chủ đề.";
  R.phases[2].goal += " Nghe podcast cấp Nâng cao (20'). Nói liền 15–25 phút một chủ đề.";
  R.phases[3].goal += " Nói 30–60 phút về một chủ đề, có người hỏi vặn liên tục.";
})(window.ROADMAP);
