// Dữ liệu học phát âm tiếng Anh-Mỹ (General American IPA) từ mất gốc ("tiếng Anh bồi") đến nâng cao
// 4 cấp độ · 18 bài học · Khẩu hình chi tiết · Cặp âm dễ nhầm (Minimal Pairs) · Câu luyện đọc
window.PRONUNCIATION = {
  levels: [
    {n:1, name:"Cấp 1 · Phá bỏ 'tiếng Anh bồi'", badge:"l1", desc:"Sửa 5 thói quen sai cốt lõi, hiểu cơ chế khẩu hình, bật âm cuối & cụm phụ âm."},
    {n:2, name:"Cấp 2 · 20 Nguyên âm chuẩn IPA", badge:"l2", desc:"Phân biệt rõ nguyên âm căng/thả lỏng, âm Schwa /ə/ và 5 nguyên âm đôi."},
    {n:3, name:"Cấp 3 · 24 Phụ âm & Đuôi -s/-ed", badge:"l2", desc:"Làm chủ âm bật hơi, cặp th /θ,ð/, âm gió, /r/ Mỹ, Dark L và quy tắc đuôi -s/-ed."},
    {n:4, name:"Cấp 4 · Nâng cao: Trọng âm, Nối âm & Ngữ điệu", badge:"l3", desc:"Nói trôi chảy, có nhịp điệu tự nhiên như người bản xứ khi giao tiếp & phỏng vấn."}
  ],
  ipaChart: {
    vowels: [
      ["iː","sheep","/ʃiːp/","vowels-i-u"],["ɪ","ship","/ʃɪp/","vowels-i-u"],
      ["uː","food","/fuːd/","vowels-i-u"],["ʊ","book","/bʊk/","vowels-i-u"],
      ["e","bed","/bed/","vowels-e-ae"],["æ","bad","/bæd/","vowels-e-ae"],
      ["ə","about","/əˈbaʊt/","vowels-schwa"],["ʌ","cup","/kʌp/","vowels-schwa"],
      ["ɜːr","work","/wɜːrk/","vowels-schwa"],["ɑː","hot","/hɑːt/","vowels-a-o"],
      ["ɔː","call","/kɔːl/","vowels-a-o"],["ɑːr","car","/kɑːr/","vowels-a-o"],
      ["eɪ","day","/deɪ/","diphthongs"],["aɪ","time","/taɪm/","diphthongs"],
      ["ɔɪ","boy","/bɔɪ/","diphthongs"],["oʊ","go","/ɡoʊ/","diphthongs"],
      ["aʊ","now","/naʊ/","diphthongs"]
    ],
    consonants: [
      ["p","pen","/pen/","stops-p-t-k"],["b","big","/bɪɡ/","stops-p-t-k"],
      ["t","top","/tɑːp/","stops-p-t-k"],["d","day","/deɪ/","stops-p-t-k"],
      ["k","key","/kiː/","stops-p-t-k"],["ɡ","go","/ɡoʊ/","stops-p-t-k"],
      ["f","fine","/faɪn/","mouth-voice"],["v","very","/ˈveri/","mouth-voice"],
      ["θ","think","/θɪŋk/","th-sounds"],["ð","this","/ðɪs/","th-sounds"],
      ["s","see","/siː/","sibilants"],["z","zoo","/zuː/","sibilants"],
      ["ʃ","she","/ʃiː/","sibilants"],["ʒ","vision","/ˈvɪʒən/","sibilants"],
      ["tʃ","check","/tʃek/","sibilants"],["dʒ","job","/dʒɑːb/","sibilants"],
      ["h","hot","/hɑːt/","mouth-voice"],["m","man","/mæn/","mouth-voice"],
      ["n","no","/noʊ/","r-l-n-ng"],["ŋ","sing","/sɪŋ/","r-l-n-ng"],
      ["l","light","/laɪt/","r-l-n-ng"],["r","right","/raɪt/","r-l-n-ng"],
      ["w","work","/wɜːrk/","mouth-voice"],["j","yes","/jes/","mouth-voice"]
    ]
  },
  lessons: [
    // ==================== CẤP 1 ====================
    {
      id:"mindset", level:1, icon:"🧠", title:"Bản đồ IPA & 5 lỗi 'tiếng Anh bồi'",
      ipa:"IPA · 44 âm Anh-Mỹ",
      goal:"Hiểu tại sao không thể đọc tiếng Anh theo mặt chữ và nhận diện 5 thói quen tiếng Việt làm Tây không hiểu.",
      intro:"Tiếng Việt viết sao đọc vậy, còn tiếng Anh có 26 chữ cái nhưng tới 44 âm (như chữ 'a' trong cat, car, call, cake, about đọc 5 kiểu khác nhau). Để bỏ hẳn 'tiếng Anh bồi', bạn chỉ cần nhìn phiên âm IPA và sửa đúng 5 lỗi gốc sau.",
      sounds:[
        {
          sym:"Lỗi #1", name:"Đọc theo mặt chữ thay vì IPA", type:"Thói quen cần bỏ",
          mouth:"Không áp nguyên âm tiếng Việt (a, e, i, o, u) vào mặt chữ tiếng Anh.",
          tongue:"Luôn liếc qua dòng phiên âm /.../ trước khi đọc từ mới.",
          air:"Đọc chậm rãi, tách đúng số âm tiết theo IPA, không đoán mò.",
          tip:"Ví dụ: 'colleague' đọc /ˈkɑːliːɡ/ (2 âm tiết, KHÔNG phải 'co-lê-gơ'); 'comfortable' đọc /ˈkʌmftərbəl/ (3 âm tiết, KHÔNG phải 'com-pho-tây-bồ').",
          vietTrap:"Người Việt hay đọc 'data' thành đa-ta, 'focus' thành pho-cớt, 'manager' thành ma-na-giơ. Chỉ cần nhìn IPA là sửa được ngay.",
          words:[
            {w:"comfortable", ipa:"/ˈkʌmftərbəl/", vi:"thoải mái", a:"audio/p/mindset_w0.mp3"},
            {w:"colleague", ipa:"/ˈkɑːliːɡ/", vi:"đồng nghiệp", a:"audio/p/mindset_w1.mp3"},
            {w:"schedule", ipa:"/ˈskedʒuːl/", vi:"lịch trình", a:"audio/p/mindset_w2.mp3"},
            {w:"focus", ipa:"/ˈfoʊkəs/", vi:"tập trung", a:"audio/p/mindset_w3.mp3"}
          ]
        },
        {
          sym:"Lỗi #2–#5", name:"Nuốt âm cuối · Đọc ngang phè · Tách rời từng từ", type:"4 bệnh kinh điển",
          mouth:"Mở khẩu hình rõ hơn tiếng Việt ~30%; âm cuối bắt buộc phải có vị trí lưỡi/môi.",
          tongue:"Đừng thêm dấu sắc/nặng tùy tiện. Tiếng Anh không có thanh điệu mà có TRỌNG ÂM (nhấn mạnh 1 âm tiết).",
          air:"Giữ hơi liền mạch trong cả cụm từ thay vì ngắt từng chữ rời rạc như robot.",
          tip:"So sánh: 'I like rice' nếu nuốt âm cuối nghe thành 'Ai lai rai' (người bản xứ hoàn toàn không hiểu).",
          vietTrap:"1) Nuốt âm cuối (like→lai, five→fai) | 2) Quên bật hơi /p,t,k/ | 3) Đọc mọi âm tiết nặng bằng nhau | 4) Không nối âm.",
          words:[
            {w:"five", ipa:"/faɪv/", vi:"số 5 (có âm /v/ cuối)", a:"audio/p/mindset_w4.mp3"},
            {w:"fine", ipa:"/faɪn/", vi:"ổn (có âm /n/ cuối)", a:"audio/p/mindset_w5.mp3"},
            {w:"find", ipa:"/faɪnd/", vi:"tìm thấy (có /nd/ cuối)", a:"audio/p/mindset_w6.mp3"},
            {w:"fight", ipa:"/faɪt/", vi:"chiến đấu (có /t/ cuối)", a:"audio/p/mindset_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["five","/faɪv/","số 5","audio/p/mindset_p0a.mp3","fine","/faɪn/","ổn, tốt","audio/p/mindset_p0b.mp3"],
        ["rice","/raɪs/","cơm, gạo","audio/p/mindset_p1a.mp3","right","/raɪt/","đúng, bên phải","audio/p/mindset_p1b.mp3"],
        ["like","/laɪk/","thích","audio/p/mindset_p2a.mp3","life","/laɪf/","cuộc sống","audio/p/mindset_p2b.mp3"]
      ],
      sentences:[
        {en:"I have a comfortable schedule at work.", ipa:"/aɪ hæv ə ˈkʌmftərbəl ˈskedʒuːl æt wɜːrk/", vi:"Tôi có lịch làm việc thoải mái.", focus:"Chú ý 'comfortable' (3 âm tiết) và 'schedule' (/skedʒuːl/).", a:"audio/p/mindset_s0.mp3"},
        {en:"Five fine friends find good rice.", ipa:"/faɪv faɪn frendz faɪnd ɡʊd raɪs/", vi:"Năm người bạn tốt tìm được gạo ngon.", focus:"Đọc rõ 4 âm cuối khác nhau: /v/, /n/, /nd/, /s/.", a:"audio/p/mindset_s1.mp3"},
        {en:"Please focus on the main problem.", ipa:"/pliːz ˈfoʊkəs ɑːn ðə meɪn ˈprɑːbləm/", vi:"Hãy tập trung vào vấn đề chính.", focus:"Nhấn mạnh FO-cus và PROB-lem, không đọc bằng nhau.", a:"audio/p/mindset_s2.mp3"}
      ],
      drill:[
        "Cầm gương nhỏ hoặc mở camera trước điện thoại để quan sát miệng mình khi đọc 4 từ: five – fine – find – fight.",
        "Ghi âm 3 câu luyện đọc ở trên, nghe lại xem âm cuối có bị mất không.",
        "Quy tắc vàng từ hôm nay: gặp từ mới KHÔNG đoán cách đọc, luôn nhìn IPA và bấm nghe trước."
      ]
    },

    {
      id:"mouth-voice", level:1, icon:"👄", title:"Cơ chế khẩu hình: Hữu thanh vs Vô thanh",
      ipa:"/f, v/ · /s, z/ · /p, b/ · /h, w, j/",
      goal:"Phân biệt ngay lập tức âm rung cổ họng (hữu thanh) và âm chỉ có hơi (vô thanh) — nền tảng của 24 phụ âm.",
      intro:"Hầu hết phụ âm tiếng Anh đi theo CẶP có cùng vị trí môi/lưỡi, chỉ khác nhau đúng 1 thứ: dây thanh quản có RUNG hay KHÔNG. Đặt 3 ngón tay lên cổ họng (chỗ yết hầu) để tự kiểm tra.",
      sounds:[
        {
          sym:"/f/ vs /v/", name:"Cặp răng trên chạm môi dưới", type:"/f/ vô thanh · /v/ hữu thanh",
          mouth:"Răng cửa hàm trên đặt nhẹ lên phần trong của môi dưới.",
          tongue:"Lưỡi thả lỏng hoàn toàn bên trong khoang miệng.",
          air:"/f/: thổi hơi ra nhẹ (cổ họng KHÔNG rung). /v/: giữ nguyên miệng, bật tiếng làm cổ họng RUNG mạnh.",
          tip:"Đặt tay lên cổ họng: đọc fffff (im ắng, chỉ có gió) → chuyển sang vvvvv (tay cảm thấy rung rõ rệt).",
          vietTrap:"Người Việt hay đọc /v/ ở cuối từ (have, love, five) thành /p/ hoặc nuốt mất (have → hép/he). Phải chạm răng trên vào môi dưới rồi rung nhẹ!",
          words:[
            {w:"fine", ipa:"/faɪn/", vi:"ổn", a:"audio/p/mv_w0.mp3"},
            {w:"vine", ipa:"/vaɪn/", vi:"dây leo", a:"audio/p/mv_w1.mp3"},
            {w:"safe", ipa:"/seɪf/", vi:"an toàn", a:"audio/p/mv_w2.mp3"},
            {w:"save", ipa:"/seɪv/", vi:"lưu, tiết kiệm", a:"audio/p/mv_w3.mp3"}
          ]
        },
        {
          sym:"/w/ vs /v/", name:"Âm tròn môi /w/ (không phải 'gờ' hay 'vờ')", type:"Hữu thanh",
          mouth:"Chu môi thật tròn và nhỏ như đang chuẩn bị huýt sáo hoặc nói chữ 'u', sau đó mở nhanh sang nguyên âm sau.",
          tongue:"Đầu lưỡi hạ thấp, cuống lưỡi nâng nhẹ. Răng TUYỆT ĐỐI không chạm môi.",
          air:"Cổ họng rung, luồng hơi đi ra mượt mà.",
          tip:"Soi gương: đọc 'work' phải thấy môi chu tròn trước rồi mới mở. Nếu răng chạm môi là bạn đang đọc thành 'vork'.",
          vietTrap:"Đọc 'work, we, wine, west' thành 'vớt, vi, vai, vét' hoặc 'quớt'.",
          words:[
            {w:"west", ipa:"/west/", vi:"hướng Tây", a:"audio/p/mv_w4.mp3"},
            {w:"vest", ipa:"/vest/", vi:"áo gile", a:"audio/p/mv_w5.mp3"},
            {w:"wine", ipa:"/waɪn/", vi:"rượu vang", a:"audio/p/mv_w6.mp3"},
            {w:"work", ipa:"/wɜːrk/", vi:"làm việc", a:"audio/p/mv_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["safe","/seɪf/","an toàn","audio/p/mv_p0a.mp3","save","/seɪv/","tiết kiệm, lưu","audio/p/mv_p0b.mp3"],
        ["leaf","/liːf/","chiếc lá","audio/p/mv_p1a.mp3","leave","/liːv/","rời đi","audio/p/mv_p1b.mp3"],
        ["west","/west/","phía Tây","audio/p/mv_p2a.mp3","vest","/vest/","áo ghi-lê","audio/p/mv_p2b.mp3"],
        ["wine","/waɪn/","rượu vang","audio/p/mv_p3a.mp3","vine","/vaɪn/","cây nho","audio/p/mv_p3b.mp3"]
      ],
      sentences:[
        {en:"We work very well together.", ipa:"/wi wɜːrk ˈveri wel təˈɡeðər/", vi:"Chúng tôi làm việc cùng nhau rất tốt.", focus:"Chu môi tròn cho We – work – well; cắn nhẹ môi dưới cho very.", a:"audio/p/mv_s0.mp3"},
        {en:"Please save this file in a safe place.", ipa:"/pliːz seɪv ðɪs faɪl ɪn ə seɪf pleɪs/", vi:"Hãy lưu tệp này ở nơi an toàn.", focus:"Phân biệt rõ 'save' (/v/ rung cổ họng) và 'safe' (/f/ chỉ có gió).", a:"audio/p/mv_s1.mp3"},
        {en:"I have five minutes before I leave.", ipa:"/aɪ hæv faɪv ˈmɪnɪts bɪˈfɔːr aɪ liːv/", vi:"Tôi có năm phút trước khi rời đi.", focus:"Giữ rõ âm /v/ ở cuối 3 từ: have – five – leave.", a:"audio/p/mv_s2.mp3"}
      ],
      drill:[
        "Đặt 3 ngón tay lên cổ họng, kéo dài lần lượt: fff–vvv, sss–zzz (mỗi âm 3 giây) để cảm nhận rõ độ rung.",
        "Soi gương đọc chậm 5 lần: We – Work – Very – Well (chú ý môi chu tròn ở W, răng chạm môi ở V).",
        "Ghi âm 3 câu mẫu và nghe lại xem 'save' và 'safe' có nghe khác nhau rõ rệt không."
      ]
    },

    {
      id:"ending-sounds", level:1, icon:"🎯", title:"Âm cuối (Ending Sounds) & Cụm phụ âm",
      ipa:"/-t, -d, -k, -s, -st, -kt, -nd, -ld/",
      goal:"Bỏ dứt điểm thói quen nuốt âm cuối và biết cách đọc cụm 2–3 phụ âm mà không thêm âm 'ờ' thừa.",
      intro:"Trong tiếng Việt chỉ có vài âm cuối đóng kín (p, t, c, m, n, ng). Tiếng Anh có hàng chục âm cuối VÀ cụm phụ âm cuối (như -st, -kt, -nts, -rld). Mất âm cuối là bạn đổi hẳn nghĩa từ!",
      sounds:[
        {
          sym:"Âm cuối đơn", name:"Bật nhẹ, KHÔNG đọc thành 1 âm tiết mới", type:"Nguyên tắc sống còn",
          mouth:"Đưa miệng về đúng vị trí phụ âm cuối sau khi kết thúc nguyên âm.",
          tongue:"Ví dụ 'like' (/k/): cuống lưỡi chạm vòm mềm rồi bật nhẹ hơi ra, KHÔNG đọc thành 'lai-cờ'.",
          air:"Chỉ dùng ~20% lực hơi cho âm cuối (nhẹ, gọn, sắc nét), tuyệt đối không kéo dài thành âm 'ơ'.",
          tip:"Đọc 'check' thành /tʃek/ (1 nhịp), không phải 'chếch-cờ' (2 nhịp).",
          vietTrap:"1) Bỏ luôn âm cuối (check → chếch, nice → nai) | 2) Đọc quá mạnh thành 'nai-sờ, guýt-đờ'.",
          words:[
            {w:"check", ipa:"/tʃek/", vi:"kiểm tra", a:"audio/p/end_w0.mp3"},
            {w:"nice", ipa:"/naɪs/", vi:"tốt, đẹp", a:"audio/p/end_w1.mp3"},
            {w:"need", ipa:"/niːd/", vi:"cần", a:"audio/p/end_w2.mp3"},
            {w:"help", ipa:"/help/", vi:"giúp đỡ", a:"audio/p/end_w3.mp3"}
          ]
        },
        {
          sym:"Cụm phụ âm", name:"2–3 phụ âm đứng liền nhau (-st, -kt, -nd, -ld, -skt)", type:"Tách chậm rồi ghép liền",
          mouth:"Không chèn nguyên âm 'ờ' vào giữa các phụ âm (ví dụ 'speak' là /spiːk/, KHÔNG phải 'sờ-píc').",
          tongue:"Đọc từng âm cuối theo thứ tự: 'next' = /nek/ + /s/ + /t/ → lướt thật nhanh thành /nekst/.",
          air:"Âm đầu của cụm đọc rõ, âm sau nối hơi ngay lập tức.",
          tip:"Mẹo luyện 'world' (/wɜːrld/): đọc 'were' (/wɜːr/) → chạm đầu lưỡi lên lợi trên cho /l/ → bật nhẹ /d/.",
          vietTrap:"Đọc 'next' thành 'nếch', 'asked' thành 'át', 'first' thành 'phớt', 'student' thành 'sờ-tu-đần'.",
          words:[
            {w:"next", ipa:"/nekst/", vi:"tiếp theo", a:"audio/p/end_w4.mp3"},
            {w:"first", ipa:"/fɜːrst/", vi:"đầu tiên", a:"audio/p/end_w5.mp3"},
            {w:"world", ipa:"/wɜːrld/", vi:"thế giới", a:"audio/p/end_w6.mp3"},
            {w:"worked", ipa:"/wɜːrkt/", vi:"đã làm việc", a:"audio/p/end_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["write","/raɪt/","viết","audio/p/end_p0a.mp3","ride","/raɪd/","lái xe","audio/p/end_p0b.mp3"],
        ["rice","/raɪs/","cơm","audio/p/end_p1a.mp3","rise","/raɪz/","tăng lên","audio/p/end_p1b.mp3"],
        ["fast","/fæst/","nhanh","audio/p/end_p2a.mp3","fact","/fækt/","sự thật","audio/p/end_p2b.mp3"],
        ["worked","/wɜːrkt/","đã làm việc","audio/p/end_p3a.mp3","world","/wɜːrld/","thế giới","audio/p/end_p3b.mp3"]
      ],
      sentences:[
        {en:"First, check the next report carefully.", ipa:"/fɜːrst tʃek ðə nekst rɪˈpɔːrt ˈkerfəli/", vi:"Đầu tiên, hãy kiểm tra kỹ báo cáo tiếp theo.", focus:"Đủ âm cuối: firST – cheCK – neXT – repoRT.", a:"audio/p/end_s0.mp3"},
        {en:"I worked hard on the last project.", ipa:"/aɪ wɜːrkt hɑːrd ɑːn ðə læst ˈprɑːdʒekt/", vi:"Tôi đã làm việc chăm chỉ cho dự án trước.", focus:"Cụm phụ âm cuối: worKT – laST – projeCT.", a:"audio/p/end_s1.mp3"},
        {en:"She asked for help with the test.", ipa:"/ʃi æskt fər help wɪð ðə test/", vi:"Cô ấy xin giúp đỡ với bài kiểm tra.", focus:"Đọc rõ: aSKT – helP – teST (không thêm 'ờ').", a:"audio/p/end_s2.mp3"}
      ],
      drill:[
        "Đọc chậm 3 lần cụm 4 từ: write – ride – rice – rise (chú ý: nguyên âm trước phụ âm hữu thanh /d, z/ sẽ dài hơn 1 chút so với trước /t, s/).",
        "Luyện 5 cụm khó nhất: fir-s-t, ne-k-s-t, wor-k-t, a-s-k-t, wor-l-d — đọc thật chậm rồi tăng tốc dần.",
        "Ghi âm 3 câu mẫu ở trên và kiểm tra xem có bị thêm chữ 'sờ/tờ/cờ' không."
      ]
    },

    // ==================== CẤP 2: NGUYÊN ÂM ====================
    {
      id:"vowels-i-u", level:2, icon:"😁", title:"Cặp nguyên âm căng & thả lỏng: /iː–ɪ/ & /uː–ʊ/",
      ipa:"/iː/ vs /ɪ/ · /uː/ vs /ʊ/",
      goal:"Phân biệt rạch ròi 'sheep/ship', 'leave/live', 'sheet/shit', 'fool/full' bằng độ căng cơ miệng (không chỉ độ dài!).",
      intro:"Rất nhiều người tưởng /iː/ chỉ là 'i dài' còn /ɪ/ là 'i ngắn'. Sai! Khác biệt quan trọng nhất là ĐỘ CĂNG MÔI & LƯỠI: /iː/ căng như cười tươi, còn /ɪ/ thả lỏng hoàn toàn (hơi lai giữa 'i' và 'ê').",
      sounds:[
        {
          sym:"/iː/ vs /ɪ/", name:"Cười căng /iː/ vs Thả lỏng /ɪ/", type:"Nguyên âm trước",
          mouth:"/iː/: kéo 2 khóe miệng sang ngang như đang cười nói 'cheese'. /ɪ/: môi và má THẢ LỎNG hoàn toàn, hơi mở nhẹ.",
          tongue:"/iː/: thân lưỡi nâng cao, căng cứng gần vòm miệng. /ɪ/: lưỡi hạ thấp hơn một chút và mềm ra.",
          air:"/iː/: kéo hơi dài hơn một chút. /ɪ/: dứt khoát, ngắn, nhẹ.",
          tip:"Đọc 'sit' (/sɪt/) tuyệt đối đừng kéo khóe miệng! Thả lỏng mặt ra và phát âm hơi lai 'i–ê' ngắn.",
          vietTrap:"Đọc 'live' thành 'leave', 'sit' thành 'seat', 'beach' thành 'bitch' hoặc 'sheet' thành 'shit' (rất nguy hiểm khi giao tiếp!).",
          words:[
            {w:"sheep", ipa:"/ʃiːp/", vi:"con cừu", a:"audio/p/viu_w0.mp3"},
            {w:"ship", ipa:"/ʃɪp/", vi:"con tàu", a:"audio/p/viu_w1.mp3"},
            {w:"leave", ipa:"/liːv/", vi:"rời đi", a:"audio/p/viu_w2.mp3"},
            {w:"live", ipa:"/lɪv/", vi:"sống", a:"audio/p/viu_w3.mp3"}
          ]
        },
        {
          sym:"/uː/ vs /ʊ/", name:"Chu môi căng /uː/ vs Thả lỏng /ʊ/", type:"Nguyên âm sau",
          mouth:"/uː/: chu môi tròn nhỏ, căng ra phía trước như thổi nến. /ʊ/: môi chỉ hơi khum nhẹ, thả lỏng (hơi lai 'u–ư').",
          tongue:"/uː/: cuống lưỡi kéo lùi và nâng cao. /ʊ/: lưỡi thả lỏng, thấp hơn.",
          air:"/uː/: dài và chắc. /ʊ/: ngắn, gọn, nhẹ.",
          tip:"Từ 'good, book, look, full' đều là /ʊ/ thả lỏng — đừng chu môi quá mạnh thành 'gút, búc'.",
          vietTrap:"Đọc 'full' giống 'fool', 'pull' giống 'pool', 'good' thành 'gút' quá căng.",
          words:[
            {w:"fool", ipa:"/fuːl/", vi:"kẻ ngốc", a:"audio/p/viu_w4.mp3"},
            {w:"full", ipa:"/fʊl/", vi:"đầy, no", a:"audio/p/viu_w5.mp3"},
            {w:"pool", ipa:"/puːl/", vi:"hồ bơi", a:"audio/p/viu_w6.mp3"},
            {w:"pull", ipa:"/pʊl/", vi:"kéo", a:"audio/p/viu_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["sheep","/ʃiːp/","con cừu","audio/p/viu_p0a.mp3","ship","/ʃɪp/","con tàu","audio/p/viu_p0b.mp3"],
        ["seat","/siːt/","chỗ ngồi","audio/p/viu_p1a.mp3","sit","/sɪt/","ngồi","audio/p/viu_p1b.mp3"],
        ["leave","/liːv/","rời đi","audio/p/viu_p2a.mp3","live","/lɪv/","sinh sống","audio/p/viu_p2b.mp3"],
        ["fool","/fuːl/","ngốc nghếch","audio/p/viu_p3a.mp3","full","/fʊl/","đầy, no","audio/p/viu_p3b.mp3"],
        ["pool","/puːl/","hồ bơi","audio/p/viu_p4a.mp3","pull","/pʊl/","kéo","audio/p/viu_p4b.mp3"]
      ],
      sentences:[
        {en:"Please sit in this seat and relax.", ipa:"/pliːz sɪt ɪn ðɪs siːt ænd rɪˈlæks/", vi:"Mời bạn ngồi vào chỗ này và thư giãn.", focus:"Thả lỏng mặt ở 'sit', kéo khóe miệng cười ở 'seat'.", a:"audio/p/viu_s0.mp3"},
        {en:"I live near the office, so I leave at eight.", ipa:"/aɪ lɪv nɪr ði ˈɑːfɪs soʊ aɪ liːv æt eɪt/", vi:"Tôi sống gần văn phòng nên 8 giờ mới rời nhà.", focus:"Phân biệt rõ 'live' (/ɪ/ ngắn, thả lỏng) và 'leave' (/iː/ căng).", a:"audio/p/viu_s1.mp3"},
        {en:"Look at this good book about food.", ipa:"/lʊk æt ðɪs ɡʊd bʊk əˈbaʊt fuːd/", vi:"Hãy xem cuốn sách hay này về ẩm thực.", focus:"Look – good – book (/ʊ/ thả lỏng) vs food (/uː/ chu môi căng).", a:"audio/p/viu_s2.mp3"}
      ],
      drill:[
        "Nhìn vào gương: cười tươi đọc 'seat – leave – sheep', rồi thả lỏng cơ mặt hoàn toàn đọc 'sit – live – ship'.",
        "Vào tab 'Cặp âm dễ nhầm' làm bài Quiz luyện tai ít nhất 2 lượt đến khi đạt 100%.",
        "Ghi âm 3 câu luyện đọc và đối chiếu với giọng mẫu."
      ]
    },

    {
      id:"vowels-e-ae", level:2, icon:"😮", title:"Cặp nguyên âm /e/ vs /æ/ (Âm 'a bẹt')",
      ipa:"/e/ (hoặc /ɛ/) vs /æ/",
      goal:"Phát âm chuẩn âm /æ/ đặc trưng của tiếng Anh-Mỹ để không nhầm 'bad/bed', 'man/men', 'plan/plane'.",
      intro:"Tiếng Việt KHÔNG có âm /æ/. Khi thấy chữ 'a' trong bad, man, plan, hat, người Việt thường đọc thành 'e' (bét, men) hoặc 'a' (bát, man) khiến người nghe nhầm sang từ khác hoàn toàn.",
      sounds:[
        {
          sym:"/e/ (/ɛ/)", name:"Âm e thả lỏng (như 'e' tiếng Việt nhưng ngắn)", type:"Nguyên âm trước mở vừa",
          mouth:"Mở miệng vừa phải (khoảng 1 đốt ngón tay), môi thả lỏng.",
          tongue:"Đầu lưỡi chạm nhẹ mặt sau răng cửa dưới, thân lưỡi hơi nâng vừa.",
          air:"Phát âm ngắn, gọn, dứt khoát.",
          tip:"Đọc giống chữ 'e' trong 'em, bé' nhưng hơi ngắn và gọn hơn.",
          vietTrap:"Ít sai âm /e/, nhưng lại hay lấy âm /e/ để đọc thay cho /æ/ (ví dụ đọc 'bad' thành 'bed').",
          words:[
            {w:"bed", ipa:"/bed/", vi:"cái giường", a:"audio/p/vea_w0.mp3"},
            {w:"men", ipa:"/men/", vi:"những người đàn ông", a:"audio/p/vea_w1.mp3"},
            {w:"pen", ipa:"/pen/", vi:"cây bút", a:"audio/p/vea_w2.mp3"},
            {w:"check", ipa:"/tʃek/", vi:"kiểm tra", a:"audio/p/vea_w3.mp3"}
          ]
        },
        {
          sym:"/æ/", name:"Âm 'a bẹt' (nửa a nửa e — hàm mở rộng)", type:"Nguyên âm trước mở rộng",
          mouth:"Há hàm dưới THẬT RỘNG (nhét vừa 2 ngón tay), đồng thời kéo 2 khóe miệng hơi sang ngang.",
          tongue:"Đầu lưỡi ấn xuống sát chân răng cửa dưới, thân lưỡi bè phẳng và hạ thấp tối đa.",
          air:"Hơi dài hơn /e/ một chút. Miệng mở kiểu 'a' nhưng âm phát ra lai 'e'!",
          tip:"Cách tập dễ nhất: mở miệng rộng để chuẩn bị nói chữ 'A', giữ nguyên cái hàm rộng đó nhưng cố phát ra chữ 'E' → đó chính là /æ/!",
          vietTrap:"Đọc 'bad' thành 'bed', 'man' thành 'men', 'happy' thành 'hép-pi', 'plan' thành 'pờ-len'.",
          words:[
            {w:"bad", ipa:"/bæd/", vi:"tệ, xấu", a:"audio/p/vea_w4.mp3"},
            {w:"man", ipa:"/mæn/", vi:"người đàn ông", a:"audio/p/vea_w5.mp3"},
            {w:"plan", ipa:"/plæn/", vi:"kế hoạch", a:"audio/p/vea_w6.mp3"},
            {w:"happy", ipa:"/ˈhæpi/", vi:"vui vẻ", a:"audio/p/vea_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["bed","/bed/","cái giường","audio/p/vea_p0a.mp3","bad","/bæd/","xấu, tệ","audio/p/vea_p0b.mp3"],
        ["men","/men/","đàn ông (số nhiều)","audio/p/vea_p1a.mp3","man","/mæn/","đàn ông (số ít)","audio/p/vea_p1b.mp3"],
        ["pen","/pen/","cây bút","audio/p/vea_p2a.mp3","pan","/pæn/","cái chảo","audio/p/vea_p2b.mp3"],
        ["said","/sed/","đã nói","audio/p/vea_p3a.mp3","sad","/sæd/","buồn","audio/p/vea_p3b.mp3"]
      ],
      sentences:[
        {en:"That man has a very bad plan.", ipa:"/ðæt mæn hæz ə ˈveri bæd plæn/", vi:"Người đàn ông đó có một kế hoạch rất tệ.", focus:"Mở hàm rộng ở 5 từ /æ/: that – man – has – bad – plan.", a:"audio/p/vea_s0.mp3"},
        {en:"He said he was sad on the bed.", ipa:"/hi sed hi wəz sæd ɑːn ðə bed/", vi:"Anh ấy nói anh ấy buồn trên giường.", focus:"Phân biệt rõ said (/e/) – sad (/æ/) – bed (/e/).", a:"audio/p/vea_s1.mp3"},
        {en:"I am happy to check the sales data.", ipa:"/aɪ æm ˈhæpi tə tʃek ðə seɪlz ˈdeɪtə/", vi:"Tôi rất vui được kiểm tra dữ liệu bán hàng.", focus:"Mở rộng miệng ở am – happy, gọn miệng ở check.", a:"audio/p/vea_s2.mp3"}
      ],
      drill:[
        "Đặt 2 ngón tay trước miệng đo độ há hàm: /e/ há 1 ngón, /æ/ há 2 ngón.",
        "Đọc luân phiên 5 lần: bed–bad, men–man, pen–pan, said–sad.",
        "Ghi âm câu 'That man has a very bad plan' và nghe xem hàm có mở đủ rộng không."
      ]
    },

    {
      id:"vowels-schwa", level:2, icon:"🔑", title:"Âm Schwa /ə/, âm /ʌ/ và /ɜːr/ — Bí mật nói tự nhiên",
      ipa:"/ə/ · /ʌ/ · /ɜːr/",
      goal:"Làm chủ âm /ə/ (âm xuất hiện nhiều nhất tiếng Anh) và âm /ɜːr/ cong lưỡi để bỏ giọng cứng, nặng nề.",
      intro:"Hơn 30% nguyên âm trong tiếng Anh nói thực tế được rút gọn thành âm Schwa /ə/ (âm 'ơ' siêu nhẹ, siêu ngắn). Người Việt hay đọc rõ từng nguyên âm theo mặt chữ nên nghe bị 'nặng' và mất nhịp.",
      sounds:[
        {
          sym:"/ə/ (Schwa)", name:"Âm 'ơ' lười — ngắn nhất & nhẹ nhất", type:"Chỉ nằm ở âm tiết KHÔNG nhấn trọng âm",
          mouth:"Môi, má, hàm THẢ LỎNG hoàn toàn, miệng chỉ hé ra 1 chút xíu.",
          tongue:"Lưỡi nằm yên tự nhiên ở giữa miệng, không căng, không đẩy đi đâu cả.",
          air:"Thở nhẹ ra 1 tiếng 'ơ' cực ngắn và nhỏ (~0.1 giây).",
          tip:"'about' = ə-BAUT (không phải a-bao); 'support' = sə-PORT (không phải súp-pót); 'problem' = PROB-ləm (không phải pờ-róp-lem).",
          vietTrap:"Đọc rõ chữ 'a, o, u, e' ở âm tiết không nhấn: 'company' đọc thành com-pa-ni thay vì /ˈkʌmpəni/.",
          words:[
            {w:"about", ipa:"/əˈbaʊt/", vi:"về, khoảng", a:"audio/p/vsc_w0.mp3"},
            {w:"support", ipa:"/səˈpɔːrt/", vi:"hỗ trợ", a:"audio/p/vsc_w1.mp3"},
            {w:"company", ipa:"/ˈkʌmpəni/", vi:"công ty", a:"audio/p/vsc_w2.mp3"},
            {w:"problem", ipa:"/ˈprɑːbləm/", vi:"vấn đề", a:"audio/p/vsc_w3.mp3"}
          ]
        },
        {
          sym:"/ʌ/", name:"Âm 'â/ơ' dứt khoát (ở âm tiết có trọng âm)", type:"Nguyên âm giữa thả lỏng",
          mouth:"Mở miệng tự nhiên hơn /ə/ một chút.",
          tongue:"Lưỡi ở giữa, hơi hạ nhẹ.",
          air:"Phát âm gọn, sắc, giống chữ 'ă/â' ngắn trong tiếng Việt ('cup' gần giống 'cắp/cấp').",
          tip:"Khác /ə/: /ʌ/ luôn được nhấn mạnh và rõ hơn (cup, money, love, study, much).",
          vietTrap:"Đọc 'company' thành 'com-pa-ni' (o), 'love' thành 'lớp', 'study' thành 'sờ-ta-đi'.",
          words:[
            {w:"cup", ipa:"/kʌp/", vi:"cái tách", a:"audio/p/vsc_w4.mp3"},
            {w:"money", ipa:"/ˈmʌni/", vi:"tiền bạc", a:"audio/p/vsc_w5.mp3"},
            {w:"study", ipa:"/ˈstʌdi/", vi:"học tập", a:"audio/p/vsc_w6.mp3"},
            {w:"result", ipa:"/rɪˈzʌlt/", vi:"kết quả", a:"audio/p/vsc_w7.mp3"}
          ]
        },
        {
          sym:"/ɜːr/", name:"Âm 'ơ' cong lưỡi kiểu Mỹ (work, learn, first)", type:"Nguyên âm có /r/",
          mouth:"Môi hơi chu nhẹ ra phía trước.",
          tongue:"Đầu lưỡi CONG lên và cuộn nhẹ về phía sau (không chạm vòm miệng), hai cạnh lưỡi chạm nhẹ răng hàm trên.",
          air:"Kéo dài âm 'ơ' trong khi giữ lưỡi cong suốt từ đầu đến cuối.",
          tip:"Đọc 'work' (/wɜːrk/) tuyệt đối không đọc thành 'uốc' hay 'guốc'! Chu môi + cong lưỡi + 'ơr' + /k/.",
          vietTrap:"Đọc 'work' giống 'walk', 'word' thành 'uốt', 'learn' thành 'lơn' không cong lưỡi.",
          words:[
            {w:"work", ipa:"/wɜːrk/", vi:"làm việc", a:"audio/p/vsc_w8.mp3"},
            {w:"learn", ipa:"/lɜːrn/", vi:"học hỏi", a:"audio/p/vsc_w9.mp3"},
            {w:"person", ipa:"/ˈpɜːrsən/", vi:"con người", a:"audio/p/vsc_w10.mp3"},
            {w:"service", ipa:"/ˈsɜːrvɪs/", vi:"dịch vụ", a:"audio/p/vsc_w11.mp3"}
          ]
        }
      ],
      pairs:[
        ["work","/wɜːrk/","làm việc","audio/p/vsc_p0a.mp3","walk","/wɔːk/","đi bộ","audio/p/vsc_p0b.mp3"],
        ["cup","/kʌp/","cái tách","audio/p/vsc_p1a.mp3","cap","/kæp/","mũ lưỡi trai","audio/p/vsc_p1b.mp3"],
        ["luck","/lʌk/","may mắn","audio/p/vsc_p2a.mp3","lock","/lɑːk/","ổ khóa","audio/p/vsc_p2b.mp3"],
        ["shirt","/ʃɜːrt/","áo sơ mi","audio/p/vsc_p3a.mp3","short","/ʃɔːrt/","ngắn","audio/p/vsc_p3b.mp3"]
      ],
      sentences:[
        {en:"I work at a great company and learn a lot.", ipa:"/aɪ wɜːrk æt ə ɡreɪt ˈkʌmpəni ænd lɜːrn ə lɑːt/", vi:"Tôi làm ở một công ty tuyệt vời và học được rất nhiều.", focus:"Cong lưỡi rõ ở work – learn; lướt nhẹ âm /ə/ ở a – com-pə-ny.", a:"audio/p/vsc_s0.mp3"},
        {en:"Thank you for your support on this problem.", ipa:"/θæŋk ju fər jər səˈpɔːrt ɑːn ðɪs ˈprɑːbləm/", vi:"Cảm ơn sự hỗ trợ của bạn cho vấn đề này.", focus:"sə-PORT và PROB-ləm: âm /ə/ đọc thật nhẹ.", a:"audio/p/vsc_s1.mp3"},
        {en:"First, let's talk about the final result.", ipa:"/fɜːrst lets tɔːk əˈbaʊt ðə ˈfaɪnəl rɪˈzʌlt/", vi:"Đầu tiên, hãy nói về kết quả cuối cùng.", focus:"first (/ɜːr/), ə-bout (/ə/), re-sult (/ʌ/).", a:"audio/p/vsc_s2.mp3"}
      ],
      drill:[
        "Luyện 4 từ hay sai nhất khi đi phỏng vấn: company (/ˈkʌmpəni/), work (/wɜːrk/), person (/ˈpɜːrsən/), support (/səˈpɔːrt/).",
        "Đọc cặp 'work – walk' 5 lần: work cong lưỡi không há rộng, walk há rộng tròn môi và KHÔNG cong lưỡi.",
        "Ghi âm 3 câu luyện đọc và kiểm tra xem âm /ə/ đã đủ nhẹ chưa."
      ]
    },

    {
      id:"vowels-a-o", level:2, icon:"😲", title:"Nhóm nguyên âm mở: /ɑː/, /ɔː/, /ɑːr/, /ɔːr/",
      ipa:"/ɑː/ · /ɔː/ · /ɑːr/ · /ɔːr/",
      goal:"Phân biệt rõ 'hot/hat', 'job/chop', 'call/coal', 'car/core' theo chuẩn Anh-Mỹ.",
      intro:"Trong tiếng Anh-Mỹ, chữ 'o' trong hot, job, stop, problem KHÔNG đọc là 'o' tròn môi mà đọc là /ɑː/ (mở miệng rộng như chữ 'a' sâu trong họng, như khi bác sĩ bảo 'há miệng nói Aaa').",
      sounds:[
        {
          sym:"/ɑː/", name:"Âm 'a' sâu trong họng (hot, job, stop, office)", type:"Nguyên âm sau mở rộng",
          mouth:"Há miệng RỘNG theo chiều dọc, môi thả lỏng tự nhiên (không tròn môi, không kéo ngang như /æ/).",
          tongue:"Lưỡi hạ thấp xuống đáy miệng và hơi lùi về sau.",
          air:"Phát âm 'a' trầm, sâu, thoáng từ cuống họng.",
          tip:"Người Mỹ đọc 'hot' gần như /hɑːt/ ('hát' sâu giọng), 'job' là /dʒɑːb/, 'not' là /nɑːt/.",
          vietTrap:"Đọc 'hot, job, stop, office' thành 'hót, gióp, sờ-tóp, óp-phít' (quá tròn môi và ngắn).",
          words:[
            {w:"job", ipa:"/dʒɑːb/", vi:"công việc", a:"audio/p/vao_w0.mp3"},
            {w:"hot", ipa:"/hɑːt/", vi:"nóng", a:"audio/p/vao_w1.mp3"},
            {w:"office", ipa:"/ˈɑːfɪs/", vi:"văn phòng", a:"audio/p/vao_w2.mp3"},
            {w:"project", ipa:"/ˈprɑːdʒekt/", vi:"dự án", a:"audio/p/vao_w3.mp3"}
          ]
        },
        {
          sym:"/ɔː/ & /ɔːr/", name:"Âm 'o' dài tròn môi (call, talk, more, report)", type:"Nguyên âm sau tròn môi",
          mouth:"Há hàm rộng vừa và KHUM TRÒN hai môi về phía trước.",
          tongue:"Cuống lưỡi kéo lùi về sau. Nếu có 'r' (/ɔːr/) thì cuộn cong đầu lưỡi lên ở cuối.",
          air:"Kéo hơi dài, vang và tròn trịa.",
          tip:"Phân biệt: 'call' (/kɔːl/ — tròn môi giữ nguyên) vs 'coal' (/koʊl/ — lướt sang 'u').",
          vietTrap:"Đọc 'more, report, important' quên cong lưỡi /r/ ở cuối, hoặc nhầm 'walk' với 'work'.",
          words:[
            {w:"call", ipa:"/kɔːl/", vi:"gọi điện", a:"audio/p/vao_w4.mp3"},
            {w:"talk", ipa:"/tɔːk/", vi:"nói chuyện", a:"audio/p/vao_w5.mp3"},
            {w:"report", ipa:"/rɪˈpɔːrt/", vi:"báo cáo", a:"audio/p/vao_w6.mp3"},
            {w:"important", ipa:"/ɪmˈpɔːrtənt/", vi:"quan trọng", a:"audio/p/vao_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["hot","/hɑːt/","nóng","audio/p/vao_p0a.mp3","hat","/hæt/","cái mũ","audio/p/vao_p0b.mp3"],
        ["not","/nɑːt/","không","audio/p/vao_p1a.mp3","note","/noʊt/","ghi chú","audio/p/vao_p1b.mp3"],
        ["call","/kɔːl/","gọi","audio/p/vao_p2a.mp3","coal","/koʊl/","than đá","audio/p/vao_p2b.mp3"],
        ["car","/kɑːr/","ô tô","audio/p/vao_p3a.mp3","core","/kɔːr/","cốt lõi","audio/p/vao_p3b.mp3"]
      ],
      sentences:[
        {en:"This job at the main office is very important.", ipa:"/ðɪs dʒɑːb æt ðə meɪn ˈɑːfɪs ɪz ˈveri ɪmˈpɔːrtənt/", vi:"Công việc này ở văn phòng chính rất quan trọng.", focus:"Mở dọc sâu cho job – office (/ɑː/); tròn môi + cong lưỡi cho im-POR-tant (/ɔːr/).", a:"audio/p/vao_s0.mp3"},
        {en:"Let's talk about the project report tomorrow.", ipa:"/lets tɔːk əˈbaʊt ðə ˈprɑːdʒekt rɪˈpɔːrt təˈmɑːroʊ/", vi:"Hãy nói về báo cáo dự án vào ngày mai.", focus:"talk (/ɔː/), project (/ɑː/), report (/ɔːr/), tomorrow (/ɑː/).", a:"audio/p/vao_s1.mp3"},
        {en:"It is not a small problem at all.", ipa:"/ɪt ɪz nɑːt ə smɔːl ˈprɑːbləm æt ɔːl/", vi:"Đó hoàn toàn không phải là vấn đề nhỏ.", focus:"not – problem (/ɑː/) vs small – all (/ɔː/).", a:"audio/p/vao_s2.mp3"}
      ],
      drill:[
        "Đọc cặp 'hot – hat' 5 lần trước gương: hot há dọc, hat há rộng kéo ngang.",
        "Luyện 4 từ công sở: job (/dʒɑːb/), office (/ˈɑːfɪs/), project (/ˈprɑːdʒekt/), report (/rɪˈpɔːrt/).",
        "Ghi âm 3 câu mẫu và so sánh độ thoáng của nguyên âm với giọng Mỹ."
      ]
    },

    {
      id:"diphthongs", level:2, icon:"🌊", title:"5 Nguyên âm đôi: /eɪ, aɪ, ɔɪ, oʊ, aʊ/",
      ipa:"/eɪ/ · /aɪ/ · /ɔɪ/ · /oʊ/ · /aʊ/",
      goal:"Lướt mượt 2 khẩu hình rõ ràng (đặc biệt /eɪ/ và /oʊ/), không đọc cụt thành 'ê' hay 'ô' tiếng Việt.",
      intro:"Nguyên âm đôi là 2 nguyên âm ghép liền trong 1 âm tiết: miệng PHẢI DI CHUYỂN từ vị trí 1 sang vị trí 2. Lỗi tiếng Anh bồi nặng nhất ở đây là giữ cứng miệng đọc 'make' thành 'mếc', 'go' thành 'gô'.",
      sounds:[
        {
          sym:"/eɪ/ & /oʊ/", name:"Hai nguyên âm đôi người Việt hay đọc cụt nhất!", type:"Lướt rõ sang /ɪ/ và /ʊ/",
          mouth:"/eɪ/: bắt đầu ở 'e' rồi khép dần miệng + kéo nhẹ sang 'i' (day = dê-i). /oʊ/: bắt đầu ở 'ô' rồi CHU MÔI nhỏ lại sang 'u' (go = gô-u).",
          tongue:"Lưỡi di chuyển lên cao dần ở nửa sau của âm.",
          air:"70% lực ở âm đầu, 30% lướt mượt sang âm sau — không tách thành 2 tiếng rời.",
          tip:"Soi gương đọc 'no, go, phone, focus': cuối từ phải thấy môi CHU TRÒN LẠI! Nếu môi đứng yên là bạn đang đọc chữ 'ô' tiếng Việt.",
          vietTrap:"Đọc 'take' thành 'tếch', 'late' thành 'lết', 'go' thành 'gô', 'phone' thành 'phôn'.",
          words:[
            {w:"day", ipa:"/deɪ/", vi:"ngày", a:"audio/p/diph_w0.mp3"},
            {w:"make", ipa:"/meɪk/", vi:"làm, tạo ra", a:"audio/p/diph_w1.mp3"},
            {w:"go", ipa:"/ɡoʊ/", vi:"đi", a:"audio/p/diph_w2.mp3"},
            {w:"phone", ipa:"/foʊn/", vi:"điện thoại", a:"audio/p/diph_w3.mp3"}
          ]
        },
        {
          sym:"/aɪ/, /ɔɪ/, /aʊ/", name:"Ba nguyên âm đôi mở rộng (time, boy, now)", type:"Lướt rộng",
          mouth:"/aɪ/: há rộng 'a' → kéo sang 'i'. /ɔɪ/: tròn 'o' → kéo sang 'i'. /aʊ/: há rộng 'a' → chu tròn 'u'.",
          tongue:"Chuyển động lưỡi rõ rệt, đừng lười mở hàm ở âm đầu.",
          air:"Mượt, liền hơi, không ngắt quãng.",
          tip:"Đọc 'time, fine, nine' nhớ giữ âm cuối /m, n/ sau khi đã lướt hết /aɪ/ (không nuốt thành 'tai, phai').",
          vietTrap:"Đọc quá ngắn nên mất đuôi lướt, ví dụ 'house' thành 'hao' (mất /s/ và chưa kịp chu môi).",
          words:[
            {w:"time", ipa:"/taɪm/", vi:"thời gian", a:"audio/p/diph_w4.mp3"},
            {w:"choice", ipa:"/tʃɔɪs/", vi:"sự lựa chọn", a:"audio/p/diph_w5.mp3"},
            {w:"now", ipa:"/naʊ/", vi:"bây giờ", a:"audio/p/diph_w6.mp3"},
            {w:"about", ipa:"/əˈbaʊt/", vi:"về, khoảng", a:"audio/p/diph_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["late","/leɪt/","muộn","audio/p/diph_p0a.mp3","let","/let/","để cho","audio/p/diph_p0b.mp3"],
        ["pain","/peɪn/","cơn đau","audio/p/diph_p1a.mp3","pen","/pen/","cây bút","audio/p/diph_p1b.mp3"],
        ["coat","/koʊt/","áo khoác","audio/p/diph_p2a.mp3","caught","/kɔːt/","đã bắt","audio/p/diph_p2b.mp3"],
        ["so","/soʊ/","vì vậy","audio/p/diph_p3a.mp3","saw","/sɔː/","đã thấy","audio/p/diph_p3b.mp3"]
      ],
      sentences:[
        {en:"Don't be late for the phone call today.", ipa:"/doʊnt bi leɪt fər ðə foʊn kɔːl təˈdeɪ/", vi:"Đừng muộn cuộc gọi hôm nay nhé.", focus:"Lướt rõ /oʊ/ (don't, phone) và /eɪ/ (late, today).", a:"audio/p/diph_s0.mp3"},
        {en:"Take your time and make the right choice.", ipa:"/teɪk jər taɪm ænd meɪk ðə raɪt tʃɔɪs/", vi:"Cứ từ từ và đưa ra lựa chọn đúng đắn.", focus:"Đủ cả 3 nguyên âm đôi: take/make (/eɪ/), time/right (/aɪ/), choice (/ɔɪ/).", a:"audio/p/diph_s1.mp3"},
        {en:"I know how to go around the town now.", ipa:"/aɪ noʊ haʊ tə ɡoʊ əˈraʊnd ðə taʊn naʊ/", vi:"Giờ tôi biết cách đi quanh thị trấn rồi.", focus:"Chu môi rõ ở cuối mỗi từ: know – how – go – around – town – now.", a:"audio/p/diph_s2.mp3"}
      ],
      drill:[
        "Nhìn gương đọc chậm 5 lần: go – no – so – phone – home (bắt buộc thấy môi chu tròn lại ở cuối âm).",
        "Đọc đối chiếu: pen (/e/ đứng yên) vs pain (/eɪ/ miệng di chuyển); let vs late.",
        "Ghi âm 3 câu trên và kiểm tra xem có từ nào bị đọc cụt thành 'ê/ô' tiếng Việt không."
      ]
    },

    // ==================== CẤP 3: PHỤ ÂM ====================
    {
      id:"stops-p-t-k", level:3, icon:"💨", title:"Âm bật hơi /p, t, k/ vs Hữu thanh /b, d, g/",
      ipa:"/p, b/ · /t, d/ · /k, ɡ/",
      goal:"Bật luồng hơi mạnh đặc trưng ở đầu âm tiết nhấn cho /p, t, k/ để Tây nghe ra ngay 'pen' chứ không phải 'ben'.",
      intro:"Đây là bí quyết khiến giọng bạn nghe 'tây' lên gấp đôi ngay lập tức! Trong tiếng Việt, 'p, t, c' KHÔNG bật hơi (trừ 'th'). Trong tiếng Anh, khi /p, t, k/ đứng đầu từ hoặc đầu âm tiết nhấn trọng âm, bạn PHẢI nén hơi rồi bật mạnh ra (gọi là Aspiration).",
      sounds:[
        {
          sym:"/p/ vs /b/", name:"Nén hai môi rồi bật", type:"/p/ vô thanh bật hơi · /b/ hữu thanh",
          mouth:"Mím chặt hai môi lại để nén luồng hơi phía sau, sau đó bật mở nhanh.",
          tongue:"Lưỡi thả lỏng.",
          air:"/p/ đầu từ: thổi ra 1 luồng gió mạnh (như phờ nhẹ không rung cổ). /b/: cổ họng rung, không có luồng gió mạnh.",
          tip:"BÀI TEST TỜ GIẤY: Giữ 1 tờ giấy ăn mỏng cách miệng 5cm. Đọc 'pen, pay, paper' → tờ giấy PHẢI BAY MẠNH. Đọc 'ben, bay' → tờ giấy hầu như đứng yên!",
          vietTrap:"Đọc 'people, pay, problem, company' không bật hơi → người Mỹ nghe thành 'beople, bay, broblem'.",
          words:[
            {w:"pay", ipa:"/peɪ/", vi:"trả tiền", a:"audio/p/ptk_w0.mp3"},
            {w:"bay", ipa:"/beɪ/", vi:"vịnh", a:"audio/p/ptk_w1.mp3"},
            {w:"people", ipa:"/ˈpiːpəl/", vi:"con người", a:"audio/p/ptk_w2.mp3"},
            {w:"paper", ipa:"/ˈpeɪpər/", vi:"giấy", a:"audio/p/ptk_w3.mp3"}
          ]
        },
        {
          sym:"/t/ vs /d/ & /k/ vs /ɡ/", name:"Bật hơi đầu lưỡi /t/ & cuống lưỡi /k/", type:"/t, k/ bật hơi · /d, ɡ/ rung cổ",
          mouth:"Miệng hơi hé tự nhiên.",
          tongue:"/t, d/: đầu lưỡi ấn chặt vào gờ lợi ngay sau răng cửa trên (KHÔNG chạm răng như chữ 't' tiếng Việt!). /k, ɡ/: cuống lưỡi ấn lên vòm mềm phía sau rồi bật ra.",
          air:"/t, k/ đầu từ bật gió mạnh làm rung tờ giấy (gần giống âm 'th/kh' rất gọn của tiếng Việt). Chú ý: sau chữ 's' (như 'stop, speak, sky') thì KHÔNG bật hơi!",
          tip:"Đặt đầu lưỡi lùi vào phần thịt lợi gồ lên sau răng trên cho /t, d/ — âm sẽ giòn và tây hơn hẳn.",
          vietTrap:"Đọc 'time' thành 'tam' (không bật hơi), 'key' thành 'ki' (nghe gần giống 'ghi').",
          words:[
            {w:"time", ipa:"/taɪm/", vi:"thời gian", a:"audio/p/ptk_w4.mp3"},
            {w:"dime", ipa:"/daɪm/", vi:"đồng 10 xu", a:"audio/p/ptk_w5.mp3"},
            {w:"coat", ipa:"/koʊt/", vi:"áo khoác", a:"audio/p/ptk_w6.mp3"},
            {w:"goat", ipa:"/ɡoʊt/", vi:"con dê", a:"audio/p/ptk_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["pay","/peɪ/","trả tiền","audio/p/ptk_p0a.mp3","bay","/beɪ/","vịnh","audio/p/ptk_p0b.mp3"],
        ["time","/taɪm/","thời gian","audio/p/ptk_p1a.mp3","dime","/daɪm/","đồng 10 xu","audio/p/ptk_p1b.mp3"],
        ["coat","/koʊt/","áo khoác","audio/p/ptk_p2a.mp3","goat","/ɡoʊt/","con dê","audio/p/ptk_p2b.mp3"],
        ["pack","/pæk/","đóng gói","audio/p/ptk_p3a.mp3","back","/bæk/","quay lại","audio/p/ptk_p3b.mp3"]
      ],
      sentences:[
        {en:"Please put the paper on top of the table.", ipa:"/pliːz pʊt ðə ˈpeɪpər ɑːn tɑːp əv ðə ˈteɪbəl/", vi:"Hãy đặt tờ giấy lên mặt bàn.", focus:"Bật hơi mạnh ở: Put – Paper – Top – Table.", a:"audio/p/ptk_s0.mp3"},
        {en:"Can you come to the coffee shop at ten?", ipa:"/kæn ju kʌm tə ðə ˈkɔːfi ʃɑːp æt ten/", vi:"Bạn có thể đến quán cà phê lúc 10 giờ không?", focus:"Bật hơi rõ ở: Can – Come – Coffee – Ten.", a:"audio/p/ptk_s1.mp3"},
        {en:"People pay a big price for bad quality.", ipa:"/ˈpiːpəl peɪ ə bɪɡ praɪs fər bæd ˈkwɑːləti/", vi:"Mọi người trả giá đắt cho chất lượng kém.", focus:"Phân biệt /p/ bật hơi (people, pay, price) vs /b/ không bật hơi (big, bad).", a:"audio/p/ptk_s2.mp3"}
      ],
      drill:[
        "Cầm tờ giấy mỏng trước miệng 5cm, đọc: Pen – Time – Key – Paper – Coffee. Giấy phải bay rõ mỗi lần bật hơi!",
        "Đọc cặp: pay–bay, pack–back, time–dime, coat–goat. Giấy bay ở từ đầu, đứng yên ở từ sau.",
        "Thử nguyên tắc ngoại lệ sau 's': đọc 'top' (giấy bay) vs 'stop' (giấy đứng yên)."
      ]
    },

    {
      id:"th-sounds", level:3, icon:"👅", title:"Cặp âm 'th' /θ/ và /ð/ — Xóa bỏ nỗi sợ lớn nhất",
      ipa:"/θ/ (think) · /ð/ (this)",
      goal:"Đặt lưỡi chuẩn giữa 2 hàm răng để không bao giờ đọc 'think' thành 'thinh/xinh' hay 'this' thành 'dít'.",
      intro:"Âm 'th' xuất hiện trong những từ thông dụng nhất tiếng Anh (the, this, that, they, think, thank, with, month). Chỉ cần đặt đúng đầu lưỡi là giọng bạn lập tức sạch và chuyên nghiệp hơn hẳn.",
      sounds:[
        {
          sym:"/θ/", name:"Âm 'th' vô thanh (think, thank, three, month)", type:"Vô thanh — chỉ có gió",
          mouth:"Miệng hơi hé, môi thả lỏng.",
          tongue:"Đưa ĐẦU LƯỠI thè nhẹ ra khoảng 2–3mm, kẹp nhẹ giữa hàm răng trên và dưới (không cắn chặt!).",
          air:"Thổi luồng hơi đi qua khe hở giữa đầu lưỡi và răng cửa trên — nghe tiếng gió 'xì' nhẹ, cổ họng KHÔNG rung.",
          tip:"Đặt tay lên cổ họng (không rung) + soi gương phải THẤY ĐẦU LƯỠI lộ ra giữa 2 hàm răng!",
          vietTrap:"Đọc 'think' thành 'thinh' (âm 'th' tiếng Việt không thè lưỡi) hoặc 'xinh/sình'; đọc 'three' thành 'tree' (cây).",
          words:[
            {w:"think", ipa:"/θɪŋk/", vi:"suy nghĩ", a:"audio/p/th_w0.mp3"},
            {w:"thank", ipa:"/θæŋk/", vi:"cảm ơn", a:"audio/p/th_w1.mp3"},
            {w:"three", ipa:"/θriː/", vi:"số 3", a:"audio/p/th_w2.mp3"},
            {w:"month", ipa:"/mʌnθ/", vi:"tháng", a:"audio/p/th_w3.mp3"}
          ]
        },
        {
          sym:"/ð/", name:"Âm 'th' hữu thanh (the, this, that, mother, with)", type:"Hữu thanh — rung cổ họng",
          mouth:"Y hệt âm /θ/.",
          tongue:"Đầu lưỡi vẫn kẹp nhẹ giữa 2 hàm răng.",
          air:"Giữ lưỡi ở đó và BẬT TIẾNG RUNG CỔ HỌNG (cảm giác đầu lưỡi hơi tê tê vì rung).",
          tip:"Đọc 'the, this, that, they': KHÔNG BAO GIỜ đọc thành 'dơ, dít, dát, dây'! Lưỡi phải chạm răng trên và rung.",
          vietTrap:"Đọc 'this' thành 'dít', 'they' thành 'dây', 'brother' thành 'bờ-ra-dơ'.",
          words:[
            {w:"this", ipa:"/ðɪs/", vi:"cái này", a:"audio/p/th_w4.mp3"},
            {w:"that", ipa:"/ðæt/", vi:"cái kia", a:"audio/p/th_w5.mp3"},
            {w:"they", ipa:"/ðeɪ/", vi:"họ", a:"audio/p/th_w6.mp3"},
            {w:"together", ipa:"/təˈɡeðər/", vi:"cùng nhau", a:"audio/p/th_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["think","/θɪŋk/","suy nghĩ","audio/p/th_p0a.mp3","sink","/sɪŋk/","bồn rửa / chìm","audio/p/th_p0b.mp3"],
        ["thank","/θæŋk/","cảm ơn","audio/p/th_p1a.mp3","tank","/tæŋk/","xe tăng / bể","audio/p/th_p1b.mp3"],
        ["three","/θriː/","số 3","audio/p/th_p2a.mp3","tree","/triː/","cái cây","audio/p/th_p2b.mp3"],
        ["they","/ðeɪ/","họ","audio/p/th_p3a.mp3","day","/deɪ/","ngày","audio/p/th_p3b.mp3"],
        ["breathe","/briːð/","thở (động từ)","audio/p/th_p4a.mp3","breeze","/briːz/","gió nhẹ","audio/p/th_p4b.mp3"]
      ],
      sentences:[
        {en:"I think this is the third time this month.", ipa:"/aɪ θɪŋk ðɪs ɪz ðə θɜːrd taɪm ðɪs mʌnθ/", vi:"Tôi nghĩ đây là lần thứ ba trong tháng này.", focus:"Thè lưỡi nhẹ cho cả 6 từ: think – this – the – third – this – month.", a:"audio/p/th_s0.mp3"},
        {en:"Thank you for working together with them.", ipa:"/θæŋk ju fər ˈwɜːrkɪŋ təˈɡeðər wɪð ðem/", vi:"Cảm ơn bạn đã làm việc cùng với họ.", focus:"Thank (/θ/ gió) vs together – with – them (/ð/ rung).", a:"audio/p/th_s1.mp3"},
        {en:"They live near those three tall trees.", ipa:"/ðeɪ lɪv nɪr ðoʊz θriː tɔːl triːz/", vi:"Họ sống gần ba cái cây cao kia.", focus:"Phân biệt rõ 'three' (thè lưỡi) và 'trees' (lưỡi ở lợi trên).", a:"audio/p/th_s2.mp3"}
      ],
      drill:[
        "Soi gương tập thổi gió /θ/ kéo dài 5 giây, rồi bật rung cổ /ð/ kéo dài 5 giây (đầu lưỡi luôn lộ nhẹ giữa 2 hàm răng).",
        "Đọc chậm 5 lần bộ 3 dễ nhầm: three – tree – free; think – sink – tink.",
        "Ghi âm 3 câu mẫu, lưu ý tuyệt đối không biến 'this/that/they' thành chữ 'd' tiếng Việt."
      ]
    },

    {
      id:"sibilants", level:3, icon:"🌬️", title:"Nhóm âm gió & tắc xát: /s, z, ʃ, ʒ, tʃ, dʒ/",
      ipa:"/s, z/ · /ʃ, ʒ/ · /tʃ, dʒ/",
      goal:"Phân biệt rõ 'see/she', 'cheap/sheep', 'job/chop', 'measure' bằng đúng vị trí môi (cười vs chu tròn).",
      intro:"Nhóm 6 âm gió này là lý do nhiều người Việt nói tiếng Anh nghe bị 'dính chữ'. Chỉ cần nhớ 1 mẹo hình dáng môi: /s, z/ thì MÔI BẸT CƯỜI, còn /ʃ, ʒ, tʃ, dʒ/ thì MÔI CHU TRÒN!",
      sounds:[
        {
          sym:"/s/ vs /z/", name:"Âm gió môi bẹt (see/zoo, price/prize)", type:"/s/ vô thanh · /z/ hữu thanh",
          mouth:"Kéo nhẹ 2 khóe miệng sang ngang (môi bẹt, KHÔNG chu môi).",
          tongue:"Đầu lưỡi gần sát gờ lợi trên (không chạm hẳn), tạo khe hẹp cho gió rít qua.",
          air:"/s/: tiếng xì sắc như rắn kêu (cổ im). /z/: giữ nguyên miệng, bật rung cổ như tiếng ong bay zzzzz.",
          tip:"Từ có chữ 's' đứng giữa 2 nguyên âm hoặc cuối từ thường đọc là /z/: busy (/ˈbɪzi/), easy (/ˈiːzi/), please (/pliːz/).",
          vietTrap:"Đọc 'please, easy, busy, music' thành /s/ hoặc nuốt mất âm /z/ cuối từ.",
          words:[
            {w:"see", ipa:"/siː/", vi:"nhìn thấy", a:"audio/p/sib_w0.mp3"},
            {w:"zoo", ipa:"/zuː/", vi:"sở thú", a:"audio/p/sib_w1.mp3"},
            {w:"please", ipa:"/pliːz/", vi:"làm ơn", a:"audio/p/sib_w2.mp3"},
            {w:"easy", ipa:"/ˈiːzi/", vi:"dễ dàng", a:"audio/p/sib_w3.mp3"}
          ]
        },
        {
          sym:"/ʃ/ vs /ʒ/", name:"Âm 'suỵt' chu môi (she, English / vision, usually)", type:"/ʃ/ vô thanh · /ʒ/ hữu thanh",
          mouth:"CHU TRÒN hai môi ra phía trước giống như khi ra hiệu 'Suỵt! Im lặng nào!'",
          tongue:"Đầu lưỡi lùi sâu vào trong hơn /s/ một chút, thân lưỡi nâng lên gần vòm miệng.",
          air:"/ʃ/: thổi hơi mạnh, êm, dày (cổ im). /ʒ/: giữ nguyên môi chu tròn, rung cổ họng.",
          tip:"Đọc 'she, English, finish, special, nation' phải thấy môi CHU RA. Nếu môi bẹt là thành /s/ ('see').",
          vietTrap:"Đọc 'she' giống 'see', 'English' thành 'Inh-lít' (mất /ʃ/ cuối), 'usually' thành 'diu-su-li'.",
          words:[
            {w:"she", ipa:"/ʃiː/", vi:"cô ấy", a:"audio/p/sib_w4.mp3"},
            {w:"English", ipa:"/ˈɪŋɡlɪʃ/", vi:"tiếng Anh", a:"audio/p/sib_w5.mp3"},
            {w:"usually", ipa:"/ˈjuːʒuəli/", vi:"thường xuyên", a:"audio/p/sib_w6.mp3"},
            {w:"decision", ipa:"/dɪˈsɪʒən/", vi:"quyết định", a:"audio/p/sib_w7.mp3"}
          ]
        },
        {
          sym:"/tʃ/ vs /dʒ/", name:"Âm bật chu môi (check, watch / job, manager)", type:"/tʃ/ vô thanh · /dʒ/ hữu thanh",
          mouth:"CHU TRÒN môi giống /ʃ/.",
          tongue:"Bắt đầu bằng việc ấn đầu lưỡi lên lợi trên (như /t, d/) để chặn hơi, rồi bật nhanh ra thành /ʃ, ʒ/.",
          air:"/tʃ/: bật hơi mạnh, gọn (như 'ch' mạnh có chu môi). /dʒ/: bật rung cổ họng mạnh (job, June, change, manager).",
          tip:"Đọc 'job' (/dʒɑːb/) và 'change' (/tʃeɪndʒ/) phải chu môi + bật dứt khoát, không đọc nhẹ hều thành 'dóp, chen'.",
          vietTrap:"Nhầm 'cheap' (/tʃiːp/) với 'sheep' (/ʃiːp/), đọc 'job' thành 'dóp', 'project' thành 'pờ-rô-dếch'.",
          words:[
            {w:"check", ipa:"/tʃek/", vi:"kiểm tra", a:"audio/p/sib_w8.mp3"},
            {w:"cheap", ipa:"/tʃiːp/", vi:"rẻ", a:"audio/p/sib_w9.mp3"},
            {w:"job", ipa:"/dʒɑːb/", vi:"công việc", a:"audio/p/sib_w10.mp3"},
            {w:"manager", ipa:"/ˈmænɪdʒər/", vi:"quản lý", a:"audio/p/sib_w11.mp3"}
          ]
        }
      ],
      pairs:[
        ["see","/siː/","nhìn thấy","audio/p/sib_p0a.mp3","she","/ʃiː/","cô ấy","audio/p/sib_p0b.mp3"],
        ["cheap","/tʃiːp/","rẻ","audio/p/sib_p1a.mp3","sheep","/ʃiːp/","con cừu","audio/p/sib_p1b.mp3"],
        ["price","/praɪs/","giá cả","audio/p/sib_p2a.mp3","prize","/praɪz/","giải thưởng","audio/p/sib_p2b.mp3"],
        ["chop","/tʃɑːp/","chặt, thái","audio/p/sib_p3a.mp3","job","/dʒɑːb/","công việc","audio/p/sib_p3b.mp3"]
      ],
      sentences:[
        {en:"She usually speaks English very well.", ipa:"/ʃi ˈjuːʒuəli spiːks ˈɪŋɡlɪʃ ˈveri wel/", vi:"Cô ấy thường nói tiếng Anh rất tốt.", focus:"Chu môi ở She (/ʃ/), u-SU-ally (/ʒ/), Eng-liSH (/ʃ/).", a:"audio/p/sib_s0.mp3"},
        {en:"Please check the change with the project manager.", ipa:"/pliːz tʃek ðə tʃeɪndʒ wɪð ðə ˈprɑːdʒekt ˈmænɪdʒər/", vi:"Hãy kiểm tra thay đổi với quản lý dự án.", focus:"Bật chu môi rõ ở check – change – project – manager.", a:"audio/p/sib_s1.mp3"},
        {en:"It is easy to make a smart decision.", ipa:"/ɪt ɪz ˈiːzi tə meɪk ə smɑːrt dɪˈsɪʒən/", vi:"Thật dễ để đưa ra một quyết định thông minh.", focus:"Rung cổ cho is – easy (/z/) và de-ci-sion (/ʒ/).", a:"audio/p/sib_s2.mp3"}
      ],
      drill:[
        "Soi gương: đọc 'see' (môi bẹt) → 'she' (môi chu tròn) → 'cheap' (chặn lưỡi rồi bật chu môi).",
        "Luyện 4 từ hay dùng trong công việc: English, usually, manager, decision.",
        "Làm Quiz luyện tai ở tab 'Cặp âm dễ nhầm' cho đến khi nghe phát nhận ra ngay."
      ]
    },

    {
      id:"r-l-n-ng", level:3, icon:"🔄", title:"Âm /r/ Mỹ, Dark L (/l/ cuối) và /n, ŋ/",
      ipa:"/r/ · /l/ (Light & Dark) · /n/ · /ŋ/",
      goal:"Phát âm /r/ Mỹ không rung lưỡi như tiếng Việt, làm chủ Dark L (feel, call, people) và âm mũi /ŋ/ (working, think).",
      intro:"Âm /r/ của tiếng Anh-Mỹ hoàn toàn khác 'r' rung của tiếng Việt, và âm /l/ ở cuối từ (Dark L) cũng KHÔNG đọc thành 'n' (nhiều người Việt đọc 'call' thành 'con', 'feel' thành 'phiu').",
      sounds:[
        {
          sym:"/r/", name:"Âm /r/ cong lưỡi Mỹ (không rung, không chạm)", type:"Hữu thanh",
          mouth:"CHU NHẸ hai môi về phía trước.",
          tongue:"Đầu lưỡi CUỘN CONG về phía sau, lơ lửng giữa miệng — TUYỆT ĐỐI KHÔNG chạm vào lợi hay vòm miệng!",
          air:"Rung cổ họng mượt mà, không rung đầu lưỡi 'rờ-rờ'.",
          tip:"Thử nói 'right, really, report': môi hơi chu tròn trước, lưỡi cuộn lùi vào trong rồi mới mở ra nguyên âm.",
          vietTrap:"Đọc /r/ thành 'd' (right → dai) hoặc rung lưỡi quá mạnh kiểu 'rờ'; quên đọc /r/ ở cuối từ (car, work, more).",
          words:[
            {w:"right", ipa:"/raɪt/", vi:"đúng, phải", a:"audio/p/rln_w0.mp3"},
            {w:"really", ipa:"/ˈriːəli/", vi:"thực sự", a:"audio/p/rln_w1.mp3"},
            {w:"ready", ipa:"/ˈredi/", vi:"sẵn sàng", a:"audio/p/rln_w2.mp3"},
            {w:"career", ipa:"/kəˈrɪr/", vi:"sự nghiệp", a:"audio/p/rln_w3.mp3"}
          ]
        },
        {
          sym:"/l/ (Light & Dark)", name:"L sáng đầu từ & L tối (Dark L) cuối từ", type:"Hữu thanh",
          mouth:"Môi thả lỏng tự nhiên.",
          tongue:"Light L (đầu từ: light, like): đầu lưỡi chạm gọn lên gờ lợi trên rồi thả xuống. Dark L (cuối từ: feel, call, people, will): nâng cuống lưỡi lên + đưa đầu lưỡi chạm nhẹ lợi trên, nghe hơi có âm 'ồ/ưồ' trầm ở cuối.",
          air:"Hơi thoát ra hai bên cạnh lưỡi.",
          tip:"Đọc 'feel, call, will, email': đừng biến thành 'phiu, con, uyn, i-meo'! Đưa đầu lưỡi chạm lên sau răng cửa trên ở cuối từ.",
          vietTrap:"Đọc 'call' thành 'con', 'small' thành 'sờ-mon', 'people' thành 'pi-pồ' (quên đưa lưỡi lên).",
          words:[
            {w:"light", ipa:"/laɪt/", vi:"ánh sáng", a:"audio/p/rln_w4.mp3"},
            {w:"feel", ipa:"/fiːl/", vi:"cảm thấy", a:"audio/p/rln_w5.mp3"},
            {w:"email", ipa:"/ˈiːmeɪl/", vi:"thư điện tử", a:"audio/p/rln_w6.mp3"},
            {w:"people", ipa:"/ˈpiːpəl/", vi:"mọi người", a:"audio/p/rln_w7.mp3"}
          ]
        },
        {
          sym:"/n/ vs /ŋ/", name:"Âm mũi đầu lưỡi /n/ vs cuống lưỡi /ŋ/ (-ng)", type:"Âm mũi hữu thanh",
          mouth:"Miệng hơi mở.",
          tongue:"/n/: đầu lưỡi chạm gờ lợi trên. /ŋ/ (như 'ng' tiếng Việt): đầu lưỡi hạ xuống, CUỐNG LƯỠI nâng lên chạm vòm mềm, hơi đi ra đường mũi.",
          air:"Rung mũi (bịt mũi lại sẽ không đọc được!). Với đuôi -ing (working, meeting), KHÔNG bật âm /g/ ở cuối (đừng đọc 'uốc-kinh-gờ').",
          tip:"So sánh: 'sin' (đầu lưỡi chạm trên) vs 'sing' (đầu lưỡi nằm dưới, cuống lưỡi chạm sau).",
          vietTrap:"Đọc 'working' thành 'uốc-kin' (/n/) hoặc thêm /g/ nặng ở cuối; nhầm 'thin' và 'thing'.",
          words:[
            {w:"thin", ipa:"/θɪn/", vi:"mỏng, gầy", a:"audio/p/rln_w8.mp3"},
            {w:"thing", ipa:"/θɪŋ/", vi:"thứ, điều", a:"audio/p/rln_w9.mp3"},
            {w:"working", ipa:"/ˈwɜːrkɪŋ/", vi:"đang làm việc", a:"audio/p/rln_w10.mp3"},
            {w:"meeting", ipa:"/ˈmiːtɪŋ/", vi:"cuộc họp", a:"audio/p/rln_w11.mp3"}
          ]
        }
      ],
      pairs:[
        ["right","/raɪt/","đúng","audio/p/rln_p0a.mp3","light","/laɪt/","ánh sáng","audio/p/rln_p0b.mp3"],
        ["correct","/kəˈrekt/","chính xác","audio/p/rln_p1a.mp3","collect","/kəˈlekt/","thu thập","audio/p/rln_p1b.mp3"],
        ["thin","/θɪn/","mỏng","audio/p/rln_p2a.mp3","thing","/θɪŋ/","thứ, vật","audio/p/rln_p2b.mp3"],
        ["feel","/fiːl/","cảm thấy","audio/p/rln_p3a.mp3","fear","/fɪr/","nỗi sợ","audio/p/rln_p3b.mp3"]
      ],
      sentences:[
        {en:"I really feel ready for the right role.", ipa:"/aɪ ˈriːəli fiːl ˈredi fər ðə raɪt roʊl/", vi:"Tôi thực sự cảm thấy sẵn sàng cho vị trí phù hợp.", focus:"Cong lưỡi /r/ ở really – ready – right – role; Dark L ở feel – role.", a:"audio/p/rln_s0.mp3"},
        {en:"Please call me or send an email after the meeting.", ipa:"/pliːz kɔːl mi ɔːr send ən ˈiːmeɪl ˈæftər ðə ˈmiːtɪŋ/", vi:"Hãy gọi hoặc gửi email cho tôi sau cuộc họp.", focus:"Dark L ở call – email; âm mũi /ŋ/ ở meeting.", a:"audio/p/rln_s1.mp3"},
        {en:"Learning a new skill takes real effort.", ipa:"/ˈlɜːrnɪŋ ə nuː skɪl teɪks riːl ˈefərt/", vi:"Học một kỹ năng mới đòi hỏi nỗ lực thật sự.", focus:"Đọc chuẩn: learn-ing (/ŋ/), skill – real (Dark L), effort (/r/).", a:"audio/p/rln_s2.mp3"}
      ],
      drill:[
        "Đọc chậm 5 lần: right – light, correct – collect (nhìn gương: /r/ môi hơi chu + lưỡi không chạm; /l/ đầu lưỡi chạm sau răng trên).",
        "Luyện Dark L: feel – call – email – skill – people (cảm nhận đầu lưỡi chạm nhẹ lên lợi ở cuối từ).",
        "Ghi âm 3 câu mẫu và nghe lại xem 'meeting, learning' có bị đọc thành /n/ không."
      ]
    },

    {
      id:"s-ed-endings", level:3, icon:"📐", title:"Quy tắc phát âm đuôi -s/-es và đuôi -ed",
      ipa:"/-s, -z, -ɪz/ · /-t, -d, -ɪd/",
      goal:"Đọc đúng 100% số nhiều, động từ ngôi thứ 3 và thì quá khứ — tuyệt đối không đọc mọi đuôi -ed thành 'ít/đờ'.",
      intro:"Đây là quy tắc 'học 5 phút, dùng cả đời' và dựa hoàn toàn vào kiến thức Hữu thanh / Vô thanh ở Bài 2. Rất nhiều người Việt đọc 'worked' thành 'uốc-kịt' hay 'played' thành 'pờ-lây-ịt' — sửa được lỗi này giọng bạn sạch lên ngay!",
      sounds:[
        {
          sym:"Đuôi -s / -es", name:"3 cách đọc: /ɪz/, /s/, /z/", type:"Phụ thuộc vào âm cuối của từ gốc",
          mouth:"Chỉ phát thêm 1 âm gió nhẹ (/s/ hoặc /z/), KHÔNG thêm âm tiết mới (trừ nhóm /ɪz/).",
          tongue:"1) Sau âm gió /s, z, ʃ, ʒ, tʃ, dʒ/ → đọc /ɪz/ (watches, finishes, changes). 2) Sau âm vô thanh /p, t, k, f, θ/ → đọc /s/ (works, stops, months). 3) Còn lại (hữu thanh & nguyên âm) → đọc /z/ (calls, plays, days, jobs).",
          air:"Nhớ mẹo: Vô thanh đi với vô thanh (/s/), Hữu thanh đi với hữu thanh (/z/).",
          tip:"'works' = /wɜːrks/ (xì nhẹ), 'jobs' = /dʒɑːbz/ (rung nhẹ), 'changes' = /ˈtʃeɪndʒɪz/ (thêm 1 nhịp /ɪz/).",
          vietTrap:"Quên đọc luôn đuôi -s/-es (nói 10 câu mất cả 10 âm cuối), hoặc đọc mọi từ thành /s/.",
          words:[
            {w:"works", ipa:"/wɜːrks/", vi:"làm việc (/s/)", a:"audio/p/sed_w0.mp3"},
            {w:"jobs", ipa:"/dʒɑːbz/", vi:"các công việc (/z/)", a:"audio/p/sed_w1.mp3"},
            {w:"changes", ipa:"/ˈtʃeɪndʒɪz/", vi:"những thay đổi (/ɪz/)", a:"audio/p/sed_w2.mp3"},
            {w:"finishes", ipa:"/ˈfɪnɪʃɪz/", vi:"hoàn thành (/ɪz/)", a:"audio/p/sed_w3.mp3"}
          ]
        },
        {
          sym:"Đuôi -ed", name:"3 cách đọc: /ɪd/, /t/, /d/ (KHÔNG đọc 'ịt' bừa bãi!)", type:"Chỉ thêm âm tiết sau /t, d/",
          mouth:"CHỈ KHI từ gốc kết thúc bằng âm /t/ hoặc /d/ mới đọc thêm 1 nhịp /ɪd/ (wanted, needed, decided).",
          tongue:"1) Sau /t, d/ → /ɪd/ (needed, started). 2) Sau âm vô thanh /p, k, f, s, ʃ, tʃ/ → đọc /t/ (worked = /wɜːrkt/, helped, watched, finished). 3) Còn lại (hữu thanh & nguyên âm) → đọc /d/ (called = /kɔːld/, lived, played, learned).",
          air:"'worked' chỉ có 1 âm tiết (/wɜːrkt/), KHÔNG phải 'uốc-kịt' (2 âm tiết)!",
          tip:"Mẹo nhớ nhanh: Đuôi -ed chỉ đọc thành 'ịt' (/ɪd/) sau T và D (Tiền Đô). Tất cả các từ khác chỉ bật nhẹ /t/ hoặc /d/ ở cuối!",
          vietTrap:"Đọc 'worked, helped, finished, called, lived' thành 'uốc-kịt, hép-pịt, phi-nít-sịt, con-lịt' — lỗi nặng nhất của tiếng Anh bồi!",
          words:[
            {w:"needed", ipa:"/ˈniːdɪd/", vi:"đã cần (/ɪd/)", a:"audio/p/sed_w4.mp3"},
            {w:"worked", ipa:"/wɜːrkt/", vi:"đã làm việc (/t/)", a:"audio/p/sed_w5.mp3"},
            {w:"finished", ipa:"/ˈfɪnɪʃt/", vi:"đã xong (/t/)", a:"audio/p/sed_w6.mp3"},
            {w:"called", ipa:"/kɔːld/", vi:"đã gọi (/d/)", a:"audio/p/sed_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["work","/wɜːrk/","làm việc (hiện tại)","audio/p/sed_p0a.mp3","worked","/wɜːrkt/","đã làm việc (quá khứ)","audio/p/sed_p0b.mp3"],
        ["call","/kɔːl/","gọi","audio/p/sed_p1a.mp3","called","/kɔːld/","đã gọi","audio/p/sed_p1b.mp3"],
        ["change","/tʃeɪndʒ/","thay đổi (1 nhịp)","audio/p/sed_p2a.mp3","changes","/ˈtʃeɪndʒɪz/","các thay đổi (2 nhịp)","audio/p/sed_p2b.mp3"],
        ["need","/niːd/","cần (1 nhịp)","audio/p/sed_p3a.mp3","needed","/ˈniːdɪd/","đã cần (2 nhịp)","audio/p/sed_p3b.mp3"]
      ],
      sentences:[
        {en:"I worked late and finished all my tasks.", ipa:"/aɪ wɜːrkt leɪt ænd ˈfɪnɪʃt ɔːl maɪ tæsks/", vi:"Tôi đã làm muộn và hoàn thành hết nhiệm vụ.", focus:"worked (/t/), finished (/t/ — chỉ 2 nhịp, không đọc phi-nít-sịt!), tasks (/s/).", a:"audio/p/sed_s0.mp3"},
        {en:"She called me and explained the changes.", ipa:"/ʃi kɔːld mi ænd ɪkˈspleɪnd ðə ˈtʃeɪndʒɪz/", vi:"Cô ấy đã gọi và giải thích những thay đổi.", focus:"called (/d/), explained (/d/), changes (/ɪz/).", a:"audio/p/sed_s1.mp3"},
        {en:"We needed more time, so we started early.", ipa:"/wi ˈniːdɪd mɔːr taɪm soʊ wi ˈstɑːrtɪd ˈɜːrli/", vi:"Chúng tôi cần thêm thời gian nên đã bắt đầu sớm.", focus:"needed (/ɪd/) và started (/ɪd/) — có âm /d, t/ trước nên đọc thêm 1 nhịp.", a:"audio/p/sed_s2.mp3"}
      ],
      drill:[
        "Đọc to 6 từ quá khứ hay dùng nhất khi phỏng vấn: worked (/t/), helped (/t/), managed (/d/), improved (/d/), created (/ɪd/), decided (/ɪd/).",
        "Đếm số âm tiết bằng cách vỗ tay: worked (1 vỗ), finished (2 vỗ), called (1 vỗ), needed (2 vỗ).",
        "Ghi âm 3 câu mẫu và tự kiểm tra không có từ nào bị đọc thừa 'ịt'."
      ]
    },

    // ==================== CẤP 4: NÂNG CAO ====================
    {
      id:"word-stress", level:4, icon:"🎵", title:"Trọng âm từ (Word Stress) — Linh hồn của từ",
      ipa:"Dấu ˈ đứng TRƯỚC âm tiết được nhấn",
      goal:"Nhấn đúng trọng âm bằng đủ 3 yếu tố (To hơn – Dài hơn – Cao hơn) để Tây nghe 1 phát hiểu ngay.",
      intro:"Tiếng Anh là ngôn ngữ trọng âm. Nếu bạn đọc sai trọng âm (ví dụ đọc 'de-VE-lop' thành 'DE-ve-lop' hay 'ho-TEL' thành 'HO-tel'), dù bạn phát âm từng chữ cái đúng, người bản xứ vẫn có thể KHÔNG hiểu bạn nói từ gì!",
      sounds:[
        {
          sym:"3 yếu tố nhấn", name:"TO hơn · DÀI hơn · CAO hơn", type:"Âm không nhấn phải hạ thấp & lướt nhanh",
          mouth:"Âm tiết có dấu ˈ mở miệng rõ nhất, đầy đủ nguyên âm nhất.",
          tongue:"Các âm tiết KHÔNG nhấn sẽ hạ giọng, đọc ngắn lại và thường biến thành âm Schwa /ə/.",
          air:"Tưởng tượng như nhịp nhạc: 'important' = im-POR-tant (da-DA-da), 'company' = COM-pa-ny (DA-da-da).",
          tip:"Mẹo cực dễ: vỗ tay hoặc gật đầu nhẹ đúng vào âm tiết có dấu ˈ khi luyện đọc!",
          vietTrap:"Đọc các âm tiết đều bằng nhau (như tiếng Việt) hoặc nhấn sai vào âm tiết đầu: 'ho-TEL', 'po-LICE', 'ca-REER', 'de-VE-lop', 'e-VENT'.",
          words:[
            {w:"develop", ipa:"/dɪˈveləp/", vi:"phát triển (nhấn 2)", a:"audio/p/ws_w0.mp3"},
            {w:"career", ipa:"/kəˈrɪr/", vi:"sự nghiệp (nhấn 2)", a:"audio/p/ws_w1.mp3"},
            {w:"important", ipa:"/ɪmˈpɔːrtənt/", vi:"quan trọng (nhấn 2)", a:"audio/p/ws_w2.mp3"},
            {w:"experience", ipa:"/ɪkˈspɪriəns/", vi:"kinh nghiệm (nhấn 2)", a:"audio/p/ws_w3.mp3"}
          ]
        },
        {
          sym:"Quy tắc vàng", name:"Đuôi -tion/-sion/-ic & Cặp Danh từ vs Động từ", type:"Đoán đúng 80% từ dài",
          mouth:"1) Từ kết thúc bằng -tion, -sion, -ic: trọng âm LUÔN rơi vào âm tiết NGAY TRƯỚC nó (in-for-MA-tion, de-CI-sion, e-co-NO-mic).",
          tongue:"2) Từ 2 âm tiết vừa là Danh từ vừa là Động từ: DANH từ nhấn âm 1 (PRE-sent, RE-cord, PRO-ject), ĐỘNG từ nhấn âm 2 (pre-SENT, re-CORD, pro-JECT).",
          air:"Thay đổi trọng âm làm thay đổi cả nghĩa lẫn nguyên âm!",
          tip:"Ví dụ: 'a PRE-sent' (món quà) vs 'to pre-SENT' (thuyết trình); 'a RE-cord' (hồ sơ) vs 'to re-CORD' (ghi âm).",
          vietTrap:"Đọc 'information' thành in-fo-mây-sần (đều nhau) thay vì in-for-MA-tion.",
          words:[
            {w:"information", ipa:"/ˌɪnfərˈmeɪʃən/", vi:"thông tin (trước -tion)", a:"audio/p/ws_w4.mp3"},
            {w:"quality", ipa:"/ˈkwɑːləti/", vi:"chất lượng (nhấn 1)", a:"audio/p/ws_w5.mp3"},
            {w:"present (n.)", ipa:"/ˈprezənt/", vi:"món quà / hiện tại", a:"audio/p/ws_w6.mp3"},
            {w:"present (v.)", ipa:"/prɪˈzent/", vi:"thuyết trình", a:"audio/p/ws_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["present (noun)","/ˈprezənt/","món quà (nhấn 1)","audio/p/ws_p0a.mp3","present (verb)","/prɪˈzent/","thuyết trình (nhấn 2)","audio/p/ws_p0b.mp3"],
        ["record (noun)","/ˈrekərd/","hồ sơ, kỷ lục (nhấn 1)","audio/p/ws_p1a.mp3","record (verb)","/rɪˈkɔːrd/","ghi âm (nhấn 2)","audio/p/ws_p1b.mp3"],
        ["progress (noun)","/ˈprɑːɡres/","tiến độ (nhấn 1)","audio/p/ws_p2a.mp3","progress (verb)","/prəˈɡres/","tiến bộ (nhấn 2)","audio/p/ws_p2b.mp3"]
      ],
      sentences:[
        {en:"I want to develop my career in quality management.", ipa:"/aɪ wɑːnt tə dɪˈveləp maɪ kəˈrɪr ɪn ˈkwɑːləti ˈmænɪdʒmənt/", vi:"Tôi muốn phát triển sự nghiệp trong quản lý chất lượng.", focus:"Nhấn rõ: de-VE-lop, ca-REER, QUA-li-ty, MA-nage-ment.", a:"audio/p/ws_s0.mp3"},
        {en:"Today I will present the project progress.", ipa:"/təˈdeɪ aɪ wɪl prɪˈzent ðə ˈprɑːdʒekt ˈprɑːɡres/", vi:"Hôm nay tôi sẽ thuyết trình về tiến độ dự án.", focus:"pre-SENT (động từ nhấn 2) – PRO-ject (nhấn 1) – PRO-gress (nhấn 1).", a:"audio/p/ws_s1.mp3"},
        {en:"This experience gave me very important information.", ipa:"/ðɪs ɪkˈspɪriəns ɡeɪv mi ˈveri ɪmˈpɔːrtənt ˌɪnfərˈmeɪʃən/", vi:"Trải nghiệm này cho tôi thông tin rất quan trọng.", focus:"ex-PE-rience – im-POR-tant – in-for-MA-tion.", a:"audio/p/ws_s2.mp3"}
      ],
      drill:[
        "Gõ nhịp tay xuống bàn đúng vào âm tiết nhấn khi đọc 5 từ: de-VE-lop, ca-REER, ex-PE-rience, im-POR-tant, in-for-MA-tion.",
        "Đọc cặp Danh/Động từ: PRE-sent / pre-SENT; RE-cord / re-CORD.",
        "Ghi âm 3 câu mẫu và nghe xem từ dài đã có 'lên xuống' tự nhiên chưa."
      ]
    },

    {
      id:"sentence-rhythm", level:4, icon:"🥁", title:"Trọng âm câu, Nhịp điệu & Dạng yếu (Weak Forms)",
      ipa:"Content Words (Nhấn) vs Function Words (Lướt /ə/)",
      goal:"Nghe và nói có nhịp điệu tự nhiên, biết tại sao người bản xứ nói nhanh mà vẫn nghe rất rõ ý chính.",
      intro:"Khi nói câu dài, người Mỹ KHÔNG đọc rõ mọi từ. Họ nhấn mạnh TỪ NỘI DUNG (danh, động, tính, trạng từ, từ phủ định) và lướt cực nhanh TỪ CHỨC NĂNG (to, for, of, and, can, at, the, a) bằng âm Schwa /ə/. Đây cũng là lý do bạn nghe Tây hay bị 'mất chữ'!",
      sounds:[
        {
          sym:"Từ nhấn vs Từ lướt", name:"Nhấn từ mang nghĩa, lướt từ ngữ pháp", type:"Tạo nhạc điệu câu nói",
          mouth:"Từ nội dung: đọc chậm hơn, rõ hơn, cao hơn. Từ chức năng: nói nhỏ, ngắn, nhanh gấp đôi.",
          tongue:"Ví dụ: 'I WANT to GO to the OF-fice' → chỉ nhấn WANT – GO – OF-fice.",
          air:"Khoảng cách thời gian giữa các từ nhấn gần như đều nhau (tạo nhịp điệu như trống).",
          tip:"Thử chỉ đọc các từ IN HOA: 'WORK – HARD – GET – GOOD – JOB' → người nghe vẫn hiểu 90% câu! Các từ nối ở giữa chỉ cần lướt nhẹ.",
          vietTrap:"Đọc rõ mồn một 'to, for, and, can, of' như đọc chính tả khiến câu nói nghe gãy vụn, mệt mỏi và thiếu tự nhiên.",
          words:[
            {w:"to → /tə/", ipa:"go to work → /ɡoʊ tə wɜːrk/", vi:"đọc 'tơ' thay vì 'tu'", a:"audio/p/sr_w0.mp3"},
            {w:"for → /fər/", ipa:"wait for me → /weɪt fər mi/", vi:"đọc 'phơr' thay vì 'pho'", a:"audio/p/sr_w1.mp3"},
            {w:"and → /ən/", ipa:"black and white → /blæk ən waɪt/", vi:"đọc 'ần' thay vì 'en-đờ'", a:"audio/p/sr_w2.mp3"},
            {w:"can → /kən/", ipa:"I can do it → /aɪ kən duː ɪt/", vi:"đọc 'cần' (còn can't đọc rõ /kænt/)", a:"audio/p/sr_w3.mp3"}
          ]
        }
      ],
      pairs:[
        ["I can do it","/aɪ kən ˈduː ɪt/","Tôi làm được (can lướt nhẹ)","audio/p/sr_p0a.mp3","I can't do it","/aɪ ˈkænt ˈduː ɪt/","Tôi không làm được (can't nhấn mạnh!)","audio/p/sr_p0b.mp3"],
        ["cup of tea","/ˈkʌp əv ˈtiː/","tách trà (of → əv)","audio/p/sr_p1a.mp3","cup of coffee","/ˈkʌp əv ˈkɔːfi/","tách cà phê","audio/p/sr_p1b.mp3"]
      ],
      sentences:[
        {en:"I have to go to a meeting at ten.", ipa:"/aɪ ˈhæf tə ˈɡoʊ tə ə ˈmiːtɪŋ ət ˈten/", vi:"Tôi phải đi họp lúc 10 giờ.", focus:"Chỉ nhấn: HAVE – GO – MEE-ting – TEN. Lướt nhanh: to (/tə/), at (/ət/).", a:"audio/p/sr_s0.mp3"},
        {en:"Thanks for coming to the interview today.", ipa:"/ˈθæŋks fər ˈkʌmɪŋ tə ði ˈɪntərvjuː təˈdeɪ/", vi:"Cảm ơn bạn đã đến buổi phỏng vấn hôm nay.", focus:"Nhấn: THANKS – CO-ming – IN-terview – to-DAY. Lướt: for (/fər/), to (/tə/).", a:"audio/p/sr_s1.mp3"},
        {en:"I can solve this problem for you.", ipa:"/aɪ kən ˈsɑːlv ðɪs ˈprɑːbləm fər ju/", vi:"Tôi có thể giải quyết vấn đề này cho bạn.", focus:"can → /kən/, for → /fər/; nhấn mạnh SOLVE và PROB-lem.", a:"audio/p/sr_s2.mp3"}
      ],
      drill:[
        "Phân biệt sống còn trong giao tiếp: đọc 'I can do it' (lướt 'kən', nhấn DO) vs 'I can't do it' (nhấn mạnh 'KÆNT').",
        "Đọc 3 câu mẫu và vỗ tay đúng vào các từ mang nghĩa chính, lướt thật nhanh các từ nối ở giữa.",
        "Ghi âm và so sánh tốc độ/nhịp điệu với giọng mẫu."
      ]
    },

    {
      id:"linking", level:4, icon:"🔗", title:"Nối âm (Linking) — Nói mượt không bị vấp",
      ipa:"C+V · V+V (/w/, /j/) · C+C",
      goal:"Hiểu và áp dụng 3 kiểu nối âm phổ biến nhất để nói liền mạch và nghe hiểu người bản xứ khi họ nói nhanh.",
      intro:"Người bản xứ không dừng lại giữa các từ trong cùng 1 cụm ý — họ nối đuôi từ trước vào đầu từ sau. Nhờ đó miệng đỡ tốn sức hơn và câu nói nghe cực kỳ trôi chảy!",
      sounds:[
        {
          sym:"Phụ âm + Nguyên âm", name:"Kiểu nối phổ biến nhất (chiếm 70%)", type:"C + V",
          mouth:"Chuyển phụ âm cuối của từ trước sang ghép với nguyên âm đầu của từ sau.",
          tongue:"Ví dụ: 'turn it off' → đọc liền như 'tur-ni-toff' (/tɜːr-nɪ-tɔːf/); 'work in a' → 'wor-ki-na'; 'check it out' → 'che-ki-tout'.",
          air:"Giữ hơi liên tục, không ngắt giữa chừng.",
          tip:"Đây là cách tuyệt vời nhất để KHÔNG BAO GIỜ quên âm cuối, vì âm cuối đã biến thành âm đầu của từ sau!",
          vietTrap:"Đọc rời rạc 'turn – it – off' hoặc nuốt mất âm cuối 'tur – i – o'.",
          words:[
            {w:"turn it off", ipa:"/tɜːr nɪ tɔːf/", vi:"tắt nó đi", a:"audio/p/lnk_w0.mp3"},
            {w:"check it out", ipa:"/tʃe kɪ taʊt/", vi:"xem thử đi", a:"audio/p/lnk_w1.mp3"},
            {w:"speak English", ipa:"/spiː ˈkɪŋɡlɪʃ/", vi:"nói tiếng Anh", a:"audio/p/lnk_w2.mp3"},
            {w:"an hour", ipa:"/ə ˈnaʊər/", vi:"một tiếng đồng hồ", a:"audio/p/lnk_w3.mp3"}
          ]
        },
        {
          sym:"Nguyên âm + Nguyên âm", name:"Chèn âm lướt /w/ hoặc /j/ tự nhiên", type:"V + V",
          mouth:"Sau nguyên âm tròn môi (/uː, oʊ, aʊ/) + nguyên âm → tự nhiên chèn /w/ (go out → go-wout, do it → do-wit).",
          tongue:"Sau nguyên âm bẹt (/iː, eɪ, aɪ, ɔɪ/) + nguyên âm → tự nhiên chèn /j/ (I am → I-yam, see it → see-yit).",
          air:"Hơi không bị khựng lại ở cổ họng (glottal stop).",
          tip:"Đừng cố đọc mạnh chữ 'w/y', chỉ cần giữ hơi liền mạch khi chuyển khẩu hình là nó tự xuất hiện!",
          vietTrap:"Ngắt hơi khựng ở cổ giữa 'go | out' hoặc 'I | am'.",
          words:[
            {w:"go out", ipa:"/ɡoʊ waʊt/", vi:"đi ra ngoài (chèn /w/)", a:"audio/p/lnk_w4.mp3"},
            {w:"do it", ipa:"/duː wɪt/", vi:"làm đi (chèn /w/)", a:"audio/p/lnk_w5.mp3"},
            {w:"I am", ipa:"/aɪ jæm/", vi:"tôi là (chèn /j/)", a:"audio/p/lnk_w6.mp3"},
            {w:"be able", ipa:"/biː ˈjeɪbəl/", vi:"có thể (chèn /j/)", a:"audio/p/lnk_w7.mp3"}
          ]
        },
        {
          sym:"2 Phụ âm giống nhau", name:"Giữ 1 lần, kéo dài nhẹ rồi bật", type:"C + C",
          mouth:"Khi 2 phụ âm giống nhau đứng cạnh nhau (black coffee, good day, next time), KHÔNG bật 2 lần!",
          tongue:"Giữ khẩu hình phụ âm đó lâu hơn 1 chút rồi bật ra 1 lần duy nhất: 'black_coffee', 'good_day', 'next_time'.",
          air:"Tiết kiệm hơi và nghe tự nhiên hơn hẳn.",
          tip:"Ví dụ: 'want to' (/t+t/) giữ lưỡi 1 nhịp rồi bật; 'part-time' giữ /t/ 1 lần.",
          vietTrap:"Đọc tách 'blách-cờ cóp-phi' nghe rất nặng và chậm.",
          words:[
            {w:"black coffee", ipa:"/blækːɔːfi/", vi:"cà phê đen", a:"audio/p/lnk_w8.mp3"},
            {w:"good day", ipa:"/ɡʊdːeɪ/", vi:"ngày tốt lành", a:"audio/p/lnk_w9.mp3"},
            {w:"next time", ipa:"/neksːtaɪm/", vi:"lần sau", a:"audio/p/lnk_w10.mp3"},
            {w:"part-time", ipa:"/pɑːrtːaɪm/", vi:"bán thời gian", a:"audio/p/lnk_w11.mp3"}
          ]
        }
      ],
      pairs:[
        ["an aim","/ə neɪm/","một mục tiêu","audio/p/lnk_p0a.mp3","a name","/ə neɪm/","một cái tên (đọc nối giống hệt nhau!)","audio/p/lnk_p0b.mp3"],
        ["ice cream","/aɪs kriːm/","kem","audio/p/lnk_p1a.mp3","I scream","/aɪ skriːm/","tôi hét lên","audio/p/lnk_p1b.mp3"]
      ],
      sentences:[
        {en:"I work in an office and speak English every day.", ipa:"/aɪ wɜːr-kɪ-nə-nɑːfɪs ən spiː-kɪŋɡlɪʃ ˈevri deɪ/", vi:"Tôi làm ở văn phòng và nói tiếng Anh mỗi ngày.", focus:"Nối liền: wor-ki-nə-noffice, spea-kEnglish.", a:"audio/p/lnk_s0.mp3"},
        {en:"Let's check it out and talk about it next time.", ipa:"/lets tʃe-kɪ-taʊt ən tɔː-kə-baʊ-tɪt neks-taɪm/", vi:"Hãy xem thử và nói về nó vào lần sau.", focus:"che-ki-tout, ta-kə-bou-tit, nex-time.", a:"audio/p/lnk_s1.mp3"},
        {en:"I am ready to go out for a black coffee.", ipa:"/aɪ-jæm ˈredi tə ɡoʊ-waʊt fə-rə blæk-kɔːfi/", vi:"Tôi sẵn sàng ra ngoài uống một ly cà phê đen.", focus:"I-yam, go-wout, fo-rə, blac-coffee.", a:"audio/p/lnk_s2.mp3"}
      ],
      drill:[
        "Đọc chậm rồi tăng tốc dần 4 cụm nối kinh điển: turn_it_off, check_it_out, speak_English, work_in_an_office.",
        "Ghi âm 3 câu luyện đọc ở trên — chú ý không để hơi bị đứt giữa các từ có gạch nối."
      ]
    },

    {
      id:"american-t-elision", level:4, icon:"🇺🇸", title:"Âm T kiểu Mỹ (Flap T) & Nuốt âm / Biến âm",
      ipa:"Flap T /ɾ/ · T câm · gonna/wanna · didja",
      goal:"Nghe hiểu dễ dàng giọng Mỹ tốc độ thật và biết cách phát âm tự nhiên những từ như 'water, better, meeting, interview'.",
      intro:"Tại sao người Mỹ đọc 'water' nghe giống 'wa-đơr', 'better' nghe giống 'be-đơr', 'interview' nghe giống 'in-nơr-view'? Không phải họ nói sai — đó là quy tắc chuẩn của tiếng Anh-Mỹ!",
      sounds:[
        {
          sym:"Flap T /ɾ/", name:"Âm T biến thành 'đ' siêu nhẹ (water, better, meeting)", type:"Khi T đứng giữa 2 nguyên âm (âm sau không nhấn)",
          mouth:"Miệng giữ nguyên mở tự nhiên.",
          tongue:"Đầu lưỡi chỉ QUẸT NHANH 1 cái lên gờ lợi trên (nhanh hơn chữ /d/ bình thường — giống âm 'r' nhẹ hoặc 'đ' lướt).",
          air:"Rất mềm, không bật hơi mạnh.",
          tip:"Áp dụng cực hay khi nối từ: 'get it' → 'ge-dit', 'a lot of' → 'a lo-dəv', 'what about' → 'wha-də-bout'.",
          vietTrap:"Đọc 'water, better, meeting' với âm /t/ quá cứng, hoặc khi nghe Tây đọc 'wa-đơr' thì không nhận ra là từ 'water'.",
          words:[
            {w:"water", ipa:"/ˈwɔːɾər/", vi:"nước", a:"audio/p/amt_w0.mp3"},
            {w:"better", ipa:"/ˈbeɾər/", vi:"tốt hơn", a:"audio/p/amt_w1.mp3"},
            {w:"meeting", ipa:"/ˈmiːɾɪŋ/", vi:"cuộc họp", a:"audio/p/amt_w2.mp3"},
            {w:"a lot of", ipa:"/ə ˈlɑːɾəv/", vi:"rất nhiều", a:"audio/p/amt_w3.mp3"}
          ]
        },
        {
          sym:"T câm & Biến âm", name:"Nuốt T sau N (interview, internet) & Nối biến âm", type:"Tiếng Anh nói thực tế",
          mouth:"1) Trong giọng Mỹ, T đứng sau N ở âm tiết không nhấn thường BỎ LUÔN: interview (/ˈɪnərvjuː/), internet (/ˈɪnərnet/), twenty (/ˈtweni/).",
          tongue:"2) T + Y → /tʃ/ (don't you → don-chu, nice to meet you → mee-chu); D + Y → /dʒ/ (did you → di-ju, could you → cou-ju).",
          air:"3) Rút gọn thông dụng trong giao tiếp thân mật: going to → gonna, want to → wanna (lưu ý: trong phỏng vấn trang trọng nên giữ rõ hơn một chút, nhưng PHẢI NGHE HIỂU được).",
          tip:"Nghe cụm 'What did you do?' thực tế người Mỹ nói rất nhanh thành 'Wha-di-ju do?'.",
          vietTrap:"Không biết biến âm nên nghe 'didja, meechu, innerview' bị đơ không hiểu gì dù toàn từ siêu dễ.",
          words:[
            {w:"interview", ipa:"/ˈɪnərvjuː/", vi:"phỏng vấn (T rất nhẹ/câm)", a:"audio/p/amt_w4.mp3"},
            {w:"internet", ipa:"/ˈɪnərnet/", vi:"mạng internet", a:"audio/p/amt_w5.mp3"},
            {w:"nice to meet you", ipa:"/naɪs tə ˈmiːtʃu/", vi:"rất vui gặp bạn (t+y → ch)", a:"audio/p/amt_w6.mp3"},
            {w:"did you", ipa:"/ˈdɪdʒu/", vi:"bạn đã... chưa? (d+y → j)", a:"audio/p/amt_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["matter","/ˈmæɾər/","vấn đề","audio/p/amt_p0a.mp3","madder","/ˈmædər/","giận hơn (nghe gần giống nhau ở giọng Mỹ)","audio/p/amt_p0b.mp3"],
        ["writer","/ˈraɪɾər/","nhà văn","audio/p/amt_p1a.mp3","rider","/ˈraɪdər/","người lái xe","audio/p/amt_p1b.mp3"]
      ],
      sentences:[
        {en:"I have a lot of meetings, so I need better data.", ipa:"/aɪ hæv ə ˈlɑːɾəv ˈmiːɾɪŋz soʊ aɪ niːd ˈbeɾər ˈdeɪɾə/", vi:"Tôi có rất nhiều cuộc họp nên cần dữ liệu tốt hơn.", focus:"Flap T mềm ở: a lo-t of, mee-tings, be-tter, da-ta.", a:"audio/p/amt_s0.mp3"},
        {en:"Nice to meet you! Did you prepare for the interview?", ipa:"/naɪs tə ˈmiːtʃu ˈdɪdʒu prɪˈper fər ði ˈɪnərvjuː/", vi:"Rất vui được gặp bạn! Bạn đã chuẩn bị cho buổi phỏng vấn chưa?", focus:"mee-chu, di-ju, in-ner-view.", a:"audio/p/amt_s1.mp3"},
        {en:"What are you going to do about it?", ipa:"/ˈwʌɾər ju ˈɡʌnə duː əˈbaʊɾɪt/", vi:"Bạn định làm gì về việc đó?", focus:"Wha-t are (Flap T), going to (gonna), abou-t it (Flap T).", a:"audio/p/amt_s2.mp3"}
      ],
      drill:[
        "Đọc mềm lưỡi 5 lần: water – better – meeting – data – a lot of – get it.",
        "Luyện 3 cụm phỏng vấn tự nhiên: Nice to meet you (mee-chu), Could you explain... (cou-ju), Thank you for the interview (in-ner-view).",
        "Ghi âm 3 câu mẫu và so sánh độ mượt với giọng Mỹ."
      ]
    },

    {
      id:"intonation", level:4, icon:"📈", title:"Ngữ điệu (Intonation) & Ngắt cụm ý (Chunking)",
      ipa:"↘ Xuống giọng · ↗ Lên giọng · | Ngắt cụm",
      goal:"Nói có cảm xúc, chuyên nghiệp, thuyết phục trong phỏng vấn và biết cách ngắt nghỉ lấy hơi khi nói dài 5–60 phút.",
      intro:"Ngữ điệu là 'nhạc nền' thể hiện thái độ của bạn (tự tin, lịch sự, hào hứng hay chán nản). Rất nhiều người Việt nói tiếng Anh đều đều một tông (monotone) khiến nhà tuyển dụng thấy thiếu tự tin dù nội dung rất tốt.",
      sounds:[
        {
          sym:"↘ vs ↗", name:"4 quy tắc ngữ điệu cốt lõi", type:"Lên / Xuống giọng ở cuối câu",
          mouth:"1) Câu khẳng định & Câu hỏi Wh- (What, Why, How): XUỐNG giọng ở cuối (↘) → thể hiện sự chắc chắn, tự tin.",
          tongue:"2) Câu hỏi Yes/No (Do you...?, Can you...?): LÊN giọng ở cuối (↗) → thể hiện đang chờ xác nhận.",
          air:"3) Liệt kê nhiều ý: LÊN nhẹ ở các ý trước, XUỐNG dứt khoát ở ý cuối (A ↗, B ↗, and C ↘). 4) Chưa nói xong câu: hơi LÊN nhẹ ở dấu phẩy để người nghe biết bạn còn nói tiếp.",
          tip:"Trong phỏng vấn: LUÔN XUỐNG GIỌNG dứt khoát ở cuối câu trả lời! Nếu lên giọng ở cuối câu khẳng định, bạn sẽ nghe như đang hỏi ngược lại hoặc thiếu chắc chắn.",
          vietTrap:"Nói ngang phè không lên xuống, hoặc vô tình lên giọng ở cuối câu kể chuyện khiến nghe ngập ngừng.",
          words:[
            {w:"Where do you work? ↘", ipa:"Câu hỏi Wh- → xuống giọng", vi:"Bạn làm việc ở đâu?", a:"audio/p/int_w0.mp3"},
            {w:"Do you like your job? ↗", ipa:"Câu hỏi Yes/No → lên giọng", vi:"Bạn có thích công việc không?", a:"audio/p/int_w1.mp3"},
            {w:"I'm a quality engineer. ↘", ipa:"Khẳng định → xuống chắc chắn", vi:"Tôi là kỹ sư chất lượng.", a:"audio/p/int_w2.mp3"},
            {w:"First ↗, second ↗, and third ↘.", ipa:"Liệt kê → lên, lên, xuống", vi:"Thứ nhất, thứ hai và thứ ba.", a:"audio/p/int_w3.mp3"}
          ]
        },
        {
          sym:"| Chunking", name:"Ngắt cụm ý (Thought Groups) để nói dài không hụt hơi", type:"Kỹ thuật nói dài 5–60 phút",
          mouth:"Chia câu dài thành từng cụm 3–6 từ mang 1 ý trọn vẹn, nghỉ nhẹ 0.3 giây giữa các cụm (KHÔNG ngắt giữa cụm).",
          tongue:"Trong mỗi cụm, chọn đúng 1 TỪ ĐẮT NHẤT để nhấn cao hơn hẳn (Focus Word).",
          air:"Nghỉ giữa các cụm để lấy hơi và suy nghĩ ý tiếp theo — nghe cực kỳ đĩnh đạc, chuyên nghiệp (tốt hơn nhiều so với nói ào ào rồi 'ờ... à...').",
          tip:"Ví dụ: 'In my current role | as a quality engineer | I focus on reducing defects | and improving team processes.'",
          vietTrap:"Ngắt hơi sai chỗ hoặc cố nói một lèo không nghỉ rồi bí từ, phải kéo dài 'ưm... ờm...'.",
          words:[
            {w:"In my current role,", ipa:"Cụm 1 (hơi lên nhẹ ↗)", vi:"Trong vai trò hiện tại,", a:"audio/p/int_w4.mp3"},
            {w:"I focus on quality,", ipa:"Cụm 2 (hơi lên nhẹ ↗)", vi:"tôi tập trung vào chất lượng,", a:"audio/p/int_w5.mp3"},
            {w:"efficiency,", ipa:"Cụm 3 (hơi lên nhẹ ↗)", vi:"hiệu suất,", a:"audio/p/int_w6.mp3"},
            {w:"and customer trust. ↘", ipa:"Cụm cuối (xuống dứt khoát ↘)", vi:"và niềm tin khách hàng.", a:"audio/p/int_w7.mp3"}
          ]
        }
      ],
      pairs:[
        ["Really? ↗","/ˈriːəli↗/","Thật không? (hỏi ngạc nhiên)","audio/p/int_p0a.mp3","Really. ↘","/ˈriːəli↘/","Thật đấy. (khẳng định)","audio/p/int_p0b.mp3"],
        ["You finished it. ↘","/ju ˈfɪnɪʃt ɪt↘/","Bạn đã làm xong. (khẳng định)","audio/p/int_p1a.mp3","You finished it? ↗","/ju ˈfɪnɪʃt ɪt↗/","Bạn làm xong rồi á? (ngạc nhiên)","audio/p/int_p1b.mp3"]
      ],
      sentences:[
        {en:"In my current role, | I focus on quality, | efficiency, | and customer trust.", ipa:"Lên nhẹ ↗ ở role, quality, efficiency → xuống dứt khoát ↘ ở trust.", vi:"Trong vai trò hiện tại, tôi tập trung vào chất lượng, hiệu suất và niềm tin khách hàng.", focus:"Ngắt đúng 4 cụm ý, nhấn mạnh từ cuối mỗi cụm.", a:"audio/p/int_s0.mp3"},
        {en:"Could you tell me more about the team? ↗", ipa:"Lên giọng lịch sự ở cuối 'team'.", vi:"Bạn có thể kể thêm cho tôi về đội ngũ không?", focus:"Câu hỏi Yes/No lịch sự → lên giọng nhẹ ở cuối.", a:"audio/p/int_s1.mp3"},
        {en:"Why do you want to work here? ↘ Because I love solving real problems. ↘", ipa:"Cả câu hỏi Wh- và câu trả lời đều xuống giọng chắc chắn ở cuối.", vi:"Tại sao bạn muốn làm ở đây? Vì tôi thích giải quyết các vấn đề thực tế.", focus:"Xuống giọng dứt khoát ở 'here' và 'problems' để tạo sự tự tin.", a:"audio/p/int_s2.mp3"}
      ],
      drill:[
        "Luyện 3 câu mẫu với biểu cảm khuôn mặt (nhướng mày nhẹ khi nhấn từ quan trọng, hạ giọng dứt khoát ở cuối câu).",
        "Ghi âm 30 giây tự giới thiệu công việc của bạn, áp dụng ngắt cụm ý (Chunking) thay vì 'ờ... à...'.",
        "Nghe lại bản ghi âm: nếu nghe giọng đều đều, hãy cố tình nói 'lố' độ lên xuống hơn 20% — khi thu vào mic sẽ vừa đẹp!"
      ]
    }
  ]
};
