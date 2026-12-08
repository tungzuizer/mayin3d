/**
 * Kho 40 câu hỏi trắc nghiệm trải nghiệm Máy in 3D dành cho Học sinh Cấp 2 (THCS)
 * Ngôn ngữ đơn giản, kèm ví dụ dễ hiểu, 40 hình ảnh gợi ý (media/q01..q40) và 40 cảnh video mô phỏng 60fps.
 *
 * Mỗi lượt chơi hoặc mỗi lần bấm "Chơi lại" sẽ tự động chọn & xáo ngẫu nhiên,
 * ưu tiên các câu học sinh CHƯA gặp để chơi nhiều lượt liên tiếp không bị lặp!
 *
 * Mẹo cho người tổ chức:
 * - Muốn chèn video MP4 quay máy in 3D thật? Chép tệp vào thư mục media/
 *   rồi điền đường dẫn vào trường `videoSrc`, ví dụ: videoSrc: "media/clip01.mp4".
 */

window.QUIZ_QUESTIONS = [
  {
    id: 1,
    category: "Khám phá",
    difficulty: "Dễ",
    question: "Máy in 3D tạo ra một đồ vật (như móc khóa, mô hình xe hơi) bằng cách nào?",
    options: [
      "Đục đẽo từ một cục nhựa to giống như tạc tượng gỗ",
      "Xếp chồng từng lớp nhựa siêu mỏng từ dưới lên trên",
      "Đổ nhựa lỏng vào khuôn có sẵn giống như làm rau câu",
      "Dùng máy photo chụp ảnh rồi in ra giấy dày"
    ],
    correctIndex: 1,
    explanation:
      "Máy in 3D tạo đồ vật bằng cách đắp từng lớp nhựa siêu mỏng nối tiếp nhau từ đáy lên đỉnh, gọi là công nghệ in bồi đắp.",
    example:
      "Giống hệt cách các bạn xếp từng viên LEGO từ tầng 1 lên mái nhà, hoặc thợ bánh kem bắt từng vòng kem chồng lên nhau!",
    hintImage: "media/q01.jpg",
    hintAlt: "Máy in 3D đang in một chiếc xe đồ chơi màu cam từng lớp từ dưới lên",
    hintCaption: "Quan sát kỹ các đường ngang xếp chồng trên thân chiếc xe đồ chơi màu cam đang được in.",
    hintAnim: "layers",
    videoSrc: "",
    youtubeSearch: "3d printer timelapse printing layers"
  },
  {
    id: 2,
    category: "Khái niệm 3D",
    difficulty: "Dễ",
    question: "Khác với máy in giấy bình thường (in 2D chỉ có chiều dài và chiều rộng), máy in 3D có thêm chiều thứ ba nào để cầm nắm được đồ vật?",
    options: [
      "Chiều cao (độ dày nổi lên thành khối thật)",
      "Chiều phát ra âm thanh",
      "Chiều tự di chuyển quanh phòng",
      "Chiều tự đổi mùi hương"
    ],
    correctIndex: 0,
    explanation:
      "Chữ '3D' nghĩa là 3 chiều trong không gian: Dài – Rộng – Cao, nhờ vậy ta có thể cầm nắm sản phẩm thật trên tay.",
    example:
      "Hình con mèo in trên giấy là 2D (phẳng lì), còn tượng chú mèo bằng nhựa đặt trên bàn học là 3D (có đủ chiều cao và hình khối).",
    hintImage: "media/q02.jpg",
    hintAlt: "So sánh tranh vẽ con mèo trên giấy phẳng bên trái và tượng con mèo in 3D đứng trên bàn bên phải",
    hintCaption: "So sánh bức tranh con mèo phẳng trên giấy bên trái với chú mèo nhựa đứng nổi lên bên phải.",
    hintAnim: "2d_vs_3d",
    videoSrc: "",
    youtubeSearch: "2d vs 3d printing explained for kids"
  },
  {
    id: 3,
    category: "Nguyên liệu",
    difficulty: "Dễ",
    question: "Loại máy in 3D phổ biến nhất trong trường học dùng 'mực in' có hình dạng giống thứ gì?",
    options: [
      "Lọ mực nước giống bút máy",
      "Cuộn sợi nhựa tròn dài giống như cuộn dây cước",
      "Hộp phấn viết bảng nghiền nhỏ",
      "Tờ giấy màu cắt thành từng mảnh"
    ],
    correctIndex: 1,
    explanation:
      "Máy in 3D sợi nhựa sẽ kéo sợi nhựa từ cuộn lớn vào đầu phun, nung chảy ra rồi vẽ thành từng lớp.",
    example:
      "Các bạn cứ hình dung cuộn sợi nhựa giống cuộn dây câu cá hoặc cuộn len cỡ vừa, có đủ màu từ đỏ, xanh, vàng đến dạ quang phát sáng trong tối!",
    hintImage: "media/q03.jpg",
    hintAlt: "Các cuộn sợi nhựa in 3D nhiều màu sắc đặt cạnh máy in 3D để bàn",
    hintCaption: "Nhìn các cuộn nhiều màu đặt bên cạnh chiếc máy in 3D — chúng có dạng sợi quấn tròn rất gọn!",
    hintAnim: "spool",
    videoSrc: "",
    youtubeSearch: "3d printer filament spool loading"
  },
  {
    id: 4,
    category: "Vật liệu xanh",
    difficulty: "Dễ",
    question: "Loại sợi nhựa phổ biến và thân thiện nhất cho học sinh là nhựa PLA. Em có biết nhựa PLA được làm từ nguyên liệu thiên nhiên nào không?",
    options: [
      "Tinh bột thực vật như ngô (bắp) hoặc mía",
      "Cát biển trộn với muối",
      "Sắt vụn nấu chảy",
      "Vỏ ốc nghiền nhỏ"
    ],
    correctIndex: 0,
    explanation:
      "Nhựa PLA có nguồn gốc sinh học từ tinh bột ngô, mía nên rất an toàn, ít mùi, dễ in và thân thiện với môi trường hơn nhựa thường.",
    example:
      "Nhiều chiếc ống hút hay hộp đựng đồ ăn phân hủy sinh học ngoài siêu thị cũng làm từ nhựa PLA giống hệt cuộn nhựa trên máy in 3D!",
    hintImage: "media/q04.jpg",
    hintAlt: "Bắp ngô vàng và cây mía xanh chuyển hóa thành cuộn sợi nhựa in 3D thân thiện môi trường",
    hintCaption: "Nhìn hai loại cây nông sản quen thuộc ở bên trái hình gợi ý nhé!",
    hintAnim: "corn_pla",
    videoSrc: "",
    youtubeSearch: "how PLA 3d printing filament is made from corn"
  },
  {
    id: 5,
    category: "Cấu tạo máy",
    difficulty: "Dễ",
    question: "Bộ phận làm nóng chảy sợi nhựa rồi phun ra từng nét nhỏ trên máy in 3D hoạt động giống món đồ quen thuộc nào nhất?",
    options: [
      "Súng bắn keo nến",
      "Máy sấy tóc",
      "Quạt điện",
      "Đèn pin học bài"
    ],
    correctIndex: 0,
    explanation:
      "Đầu phun (Nozzle) nung chảy sợi nhựa cứng thành dòng nhựa dẻo rồi vẽ chính xác theo bản vẽ từ máy tính.",
    example:
      "Giống hệt súng bắn keo nến làm đồ thủ công STEM, chỉ khác là máy in 3D có cánh tay robot điều khiển siêu chuẩn từng mi-li-mét!",
    hintImage: "media/q05.jpg",
    hintAlt: "So sánh súng bắn keo nến đang chảy keo bên trái với đầu phun máy in 3D bên phải",
    hintCaption: "Đồ vật bên trái và đầu phun bên phải đều có điểm chung: làm nóng chảy thanh/sợi rồi vẽ ra đường mềm!",
    hintAnim: "glue_nozzle",
    videoSrc: "",
    youtubeSearch: "3d printer nozzle close up melting filament"
  },
  {
    id: 6,
    category: "An toàn",
    difficulty: "Dễ",
    question: "Khi máy in 3D đang chạy, đầu phun nóng tới khoảng 200°C (nóng gấp đôi nước sôi!). Quy tắc an toàn số 1 khi đứng xem là gì?",
    options: [
      "Sờ thử tay vào đầu phun xem nhựa đã chảy chưa",
      "Thổi thật mạnh vào đầu phun cho mau nguội",
      "Không đưa tay chạm vào đầu phun và mặt bàn in khi máy đang chạy",
      "Đổ nước lạnh lên máy cho mát"
    ],
    correctIndex: 2,
    explanation:
      "Đầu phun nóng khoảng 200°C và bàn in cũng ấm nóng khoảng 60°C để giữ nhựa bám chặt, chạm tay vào rất dễ bị bỏng.",
    example:
      "Nước sôi pha mì tôm chỉ 100°C đã làm bỏng tay, còn đầu phun máy in 3D nóng tới 200°C — nên mình chỉ quan sát bằng mắt khi máy đang chạy nhé!",
    hintImage: "media/q06.jpg",
    hintAlt: "Đầu phun máy in 3D đang tỏa hơi nóng cùng biển cảnh báo màu vàng bên cạnh ấm nước sôi",
    hintCaption: "Nhìn biển cảnh báo màu vàng và hơi nóng bốc lên — đầu phun còn nóng hơn cả ấm nước sôi!",
    hintAnim: "hot_200c",
    videoSrc: "",
    youtubeSearch: "3d printer safety tips for students"
  },
  {
    id: 7,
    category: "Quy trình in",
    difficulty: "Dễ",
    question: "Để tự làm một chiếc móc khóa in tên em bằng máy in 3D, thứ tự 3 bước đúng là gì?",
    options: [
      "Vẽ hoặc tải file 3D → Cắt lớp trên phần mềm → Đưa vào máy in 3D",
      "Bật máy in trước → Chụp ảnh tờ giấy trắng → Tắt máy",
      "Viết tên lên bảng → Gõ bàn phím → Đợi máy tự đoán hình",
      "Mua móc khóa ngoài tiệm → Đặt lên bàn in → Bấm nút tắt"
    ],
    correctIndex: 0,
    explanation:
      "Mọi món đồ in 3D đều cần 3 bước: có tệp mô hình 3D (thường là tệp .STL), dùng phần mềm cắt lớp tạo lệnh, rồi gửi sang máy in.",
    example:
      "Học sinh cấp 2 có thể tự thiết kế móc khóa tên mình trên trang web miễn phí Tinkercad bằng cách ghép các khối vuông, tròn, chữ cái chỉ trong 5 phút!",
    hintImage: "media/q07.jpg",
    hintAlt: "Quy trình 3 bước từ trái sang phải: vẽ móc khóa 3D trên máy tính, cắt lớp lưới, và in trên máy in 3D",
    hintCaption: "Nhìn theo chiều mũi tên từ trái sang phải: Máy tính thiết kế → Cắt lớp → Máy in tạo sản phẩm thật.",
    hintAnim: "workflow_3step",
    videoSrc: "",
    youtubeSearch: "tinkercad keychain 3d printing tutorial"
  },
  {
    id: 8,
    category: "Phần mềm",
    difficulty: "Vừa sức",
    question: "Trước khi in, ta đưa mô hình 3D vào phần mềm 'cắt lớp' (Slicer). Phần mềm này làm việc gì giống như đầu bếp?",
    options: [
      "'Thái lát' mô hình 3D thành hàng trăm lớp mỏng và vẽ bản đồ đường đi cho máy in",
      "Nấu chín sợi nhựa ngay trên màn hình máy tính",
      "Tự đổi nhựa màu trắng thành cầu vồng 7 màu",
      "Phát nhạc giúp máy in chạy nhanh gấp 10 lần"
    ],
    correctIndex: 0,
    explanation:
      "Máy in 3D không tự hiểu cả khối hình lớn, nên phần mềm cắt lớp sẽ chia vật thể thành hàng trăm lớp mỏng và hướng dẫn đầu phun chạy từng bước.",
    example:
      "Hãy tưởng tượng em cắt một ổ bánh mì gối thành 50 lát thật mỏng — máy in 3D sẽ in lần lượt từ lát số 1 đến lát số 50 để ghép lại thành ổ bánh!",
    hintImage: "media/q08.jpg",
    hintAlt: "Ổ bánh mì cắt thành nhiều lát mỏng so sánh với mô hình tên lửa 3D được chia thành các lớp ngang mỏng",
    hintCaption: "Nhìn cách ổ bánh mì và chiếc tên lửa 3D đều được chia thành hàng loạt lát thật đều nhau!",
    hintAnim: "slicer_bread",
    videoSrc: "",
    youtubeSearch: "3d printing slicer layer preview animation"
  },
  {
    id: 9,
    category: "Bí mật bên trong",
    difficulty: "Vừa sức",
    question: "Nếu cắt đôi một chú khủng long đồ chơi in 3D, em sẽ thấy bên trong KHÔNG đặc kín nhựa mà rỗng theo ô lưới. Vì sao người ta làm vậy?",
    options: [
      "Vì máy in bị lỗi hết nhựa giữa chừng",
      "Để tiết kiệm nhựa, in nhanh hơn mà đồ chơi vẫn nhẹ và cứng cáp",
      "Để nhét bánh kẹo vào trong trước khi in xong",
      "Vì nhựa đặc sẽ tự bốc hơi biến mất"
    ],
    correctIndex: 1,
    explanation:
      "Phần lưới rỗng bên trong gọi là độ đặc (Infill), thường chỉ đặt 15%–20% để sản phẩm nhẹ, bền và tiết kiệm rất nhiều thời gian lẫn sợi nhựa.",
    example:
      "Giống hệt tổ ong mật ngoài thiên nhiên hay xương chim — bên trong có các ô rỗng dạng lưới nhưng chịu lực cực khỏe và rất nhẹ!",
    hintImage: "media/q09.jpg",
    hintAlt: "Mặt cắt chú khủng long in 3D lộ cấu trúc lưới lục giác rỗng bên trong cạnh tổ ong tự nhiên",
    hintCaption: "Bên trong chú khủng long có cấu trúc ô lục giác giống hệt tổ ong — vừa nhẹ lại vừa vững chắc!",
    hintAnim: "honeycomb_infill",
    videoSrc: "",
    youtubeSearch: "3d printing honeycomb infill pattern timelapse"
  },
  {
    id: 10,
    category: "Mẹo in 3D",
    difficulty: "Vừa sức",
    question: "Giả sử em muốn in tượng một siêu nhân đang dang ngang hai cánh tay trên không. Vì nhựa nóng không thể tự bay lơ lửng, máy cần in thêm gì?",
    options: [
      "Các cột chống đỡ tạm thời (Support), in xong thì bẻ bỏ",
      "Đôi cánh bằng giấy để đỡ cánh tay",
      "Nam châm gắn trên trần nhà để hút tay siêu nhân lên",
      "Một lớp băng dính trong suốt"
    ],
    correctIndex: 0,
    explanation:
      "Với những phần nhô ra ngoài khoảng không, máy in 3D sẽ tự dựng các trụ chống đỡ mảnh bên dưới; khi in xong ta tách bỏ rất dễ.",
    example:
      "Y hệt giàn giáo xây nhà — thợ xây lắp giàn giáo để đổ mái hiên nhô ra ngoài, đến khi bê tông khô cứng thì tháo giàn giáo đi!",
    hintImage: "media/q10.jpg",
    hintAlt: "Tượng siêu nhân in 3D dang hai cánh tay với các cột đỡ màu xám mảnh bên dưới",
    hintCaption: "Để ý các thanh trụ màu xám mảnh đang đỡ ngay phía dưới hai cánh tay dang ngang của siêu nhân!",
    hintAnim: "support_arms",
    videoSrc: "",
    youtubeSearch: "3d printing supports removal satisfying"
  },
  {
    id: 11,
    category: "Vật liệu thú vị",
    difficulty: "Vừa sức",
    question: "Nếu em muốn in một chiếc ốp điện thoại mềm, dây đeo đồng hồ hay lốp xe đồ chơi bóp dẻo như cao su, nên chọn loại sợi nhựa nào?",
    options: [
      "Nhựa cứng trong suốt như thước kẻ",
      "Nhựa dẻo TPU",
      "Thủy tinh giòn dễ vỡ",
      "Giấy bìa cứng"
    ],
    correctIndex: 1,
    explanation:
      "Không phải đồ in 3D nào cũng cứng! Sợi nhựa TPU rất mềm dẻo, uốn cong hay thả rơi đều bật lại như cũ.",
    example:
      "Chiếc ốp điện thoại dẻo hoặc đế giày thể thao êm chân các bạn hay dùng có độ đàn hồi rất giống nhựa TPU!",
    hintImage: "media/q11.jpg",
    hintAlt: "Hai bàn tay đang uốn dẻo một chiếc ốp lưng điện thoại in 3D màu xanh ngọc cạnh lốp xe đồ chơi",
    hintCaption: "Chiếc ốp điện thoại màu xanh đang bị vặn cong mềm mại mà không hề nứt gãy!",
    hintAnim: "tpu_flex",
    videoSrc: "",
    youtubeSearch: "TPU flexible 3d printing phone case"
  },
  {
    id: 12,
    category: "Chất lượng in",
    difficulty: "Thử thách",
    question: "Khi cài đặt máy in 3D, nếu em chọn mỗi lớp nhựa CÀNG MỎNG thì sản phẩm in ra sẽ thay đổi như thế nào?",
    options: [
      "Bề mặt càng mịn đẹp hơn, nhưng thời gian chờ in sẽ lâu hơn",
      "Bề mặt mịn hơn và in xong nhanh gấp đôi",
      "Sản phẩm bị thu nhỏ lại bé bằng hạt đậu",
      "Bề mặt càng sần sùi và thô hơn"
    ],
    correctIndex: 0,
    explanation:
      "Lớp càng mỏng thì các vân xếp lớp càng nhỏ khó thấy bằng mắt thường, nhưng máy phải đi nhiều lớp hơn nên tốn thêm thời gian.",
    example:
      "Giống như xây cầu thang cao 1 mét: dùng 5 bậc to (lớp dày) thì xây rất nhanh nhưng nhìn thô; dùng 50 bậc siêu nhỏ (lớp mỏng) thì nhìn mượt như dốc trơn nhưng xây lâu hơn!",
    hintImage: "media/q12.svg",
    hintAlt: "So sánh mô hình in lớp dày thô giống bậc thang bên trái và mô hình lớp mỏng siêu mịn bên phải",
    hintCaption: "So sánh bề mặt và biểu tượng đồng hồ giữa 2 mô hình: bên trái ít lớp, bên phải rất nhiều lớp mỏng!",
    hintAnim: "layer_height",
    videoSrc: "",
    youtubeSearch: "3d printing layer height comparison 0.12 vs 0.28"
  },
  {
    id: 13,
    category: "Lỗi vui hay gặp",
    difficulty: "Vừa sức",
    question: "Nếu mặt bàn in bị bẩn hoặc dính mồ hôi tay làm lớp nhựa đầu tiên bong ra, chuyện hài hước gì hay xảy ra nhất?",
    options: [
      "Máy in tự đổi màu nhựa từ xanh sang đỏ",
      "Mẫu in bị trượt đi và máy phun thành một đống sợi rối giống 'mì Ý'",
      "Mẫu in tự nhảy xuống đất chạy mất",
      "Máy in tự chuyển sang in giấy kiểm tra"
    ],
    correctIndex: 1,
    explanation:
      "Lớp nhựa đầu tiên là 'nền móng' giữ chặt cả vật in. Khi lớp 1 bị bong, đầu phun vẫn tiếp tục bơm nhựa ra không trung tạo thành búi sợi rối.",
    example:
      "Người chơi in 3D gọi vui lỗi này là 'in ra đĩa mì Ý (Spaghetti)' — nên trước khi in luôn nhớ giữ mặt bàn sạch sẽ nhé!",
    hintImage: "media/q13.jpg",
    hintAlt: "Đống sợi nhựa màu cam rối tung trên bàn máy in 3D trông giống đĩa mì Ý",
    hintCaption: "Nhìn đống sợi nhựa màu cam rối tung trên bàn in xem nó giống món ăn nổi tiếng nào!",
    hintAnim: "spaghetti_fail",
    videoSrc: "",
    youtubeSearch: "3d printing spaghetti fail timelapse"
  },
  {
    id: 14,
    category: "Thử thách vui",
    difficulty: "Thử thách",
    question: "Cộng đồng in 3D toàn thế giới thường in thử một con thuyền đồ chơi nhỏ xíu đầu tiên để kiểm tra xem máy chạy có đẹp không. Nó tên là gì?",
    options: [
      "Thuyền Titanic Khổng Lồ",
      "Tàu Ngầm Vàng",
      "Thuyền Giấy Bay",
      "Thuyền 3DBenchy"
    ],
    correctIndex: 3,
    explanation:
      "3DBenchy là mô hình thử nghiệm nổi tiếng nhất thế giới in 3D vì nó gộp đủ chi tiết khó như mái cong, cửa sổ tròn, ống khói và chữ nhỏ.",
    example:
      "Giống như khi mới mua cây bút mới, tụi mình hay vẽ vài nét uốn lượn ra giấy nháp để kiểm tra xem bút viết có đều mực và mượt không vậy!",
    hintImage: "media/q14.svg",
    hintAlt: "Con thuyền kéo nhỏ màu cam in 3D đặt trên mặt bàn in màu đen kèm kính lúp kiểm tra độ nét",
    hintCaption: "Đây là con thuyền tí hon siêu nổi tiếng mà hầu hết máy in 3D mới đều in thử đầu tiên!",
    hintAnim: "benchy_boat",
    videoSrc: "",
    youtubeSearch: "3d benchy timelapse printing"
  },
  {
    id: 15,
    category: "Ứng dụng đời thật",
    difficulty: "Dễ",
    question: "Ngoài in đồ chơi và móc khóa, công nghệ in 3D ngày nay ĐÃ làm được điều kỳ diệu nào ngoài đời thật?",
    options: [
      "In tay giả nhẹ, đẹp và vừa khít cho các bạn nhỏ bị khuyết tật",
      "In linh kiện động cơ tên lửa bay vào vũ trụ",
      "In nguyên cả bức tường ngôi nhà bằng máy in bê tông khổng lồ",
      "Cả 3 điều kỳ diệu trên đều đã có thật ngoài đời!"
    ],
    correctIndex: 3,
    keepOrder: true,
    explanation:
      "In 3D đang giúp cuộc sống tốt đẹp hơn trong đủ mọi ngành nghề: từ y học, học tập STEM, nghệ thuật, xây dựng đến khám phá vũ trụ.",
    example:
      "Thậm chí các phi hành gia trên Trạm Vũ trụ Quốc tế (ISS) còn có hẳn máy in 3D để tự in cờ-lê và dụng cụ ngay ngoài không gian mà không cần chờ gửi từ Trái Đất!",
    hintImage: "media/q15.jpg",
    hintAlt: "Ba ứng dụng thực tế của in 3D: bàn tay giả cho trẻ em, động cơ tên lửa vũ trụ và máy in nhà bê tông",
    hintCaption: "Quan sát cả 3 khung hình bên trái, ở giữa và bên phải — tất cả đều được tạo ra từ công nghệ in 3D!",
    hintAnim: "real_world_3d",
    videoSrc: "",
    youtubeSearch: "amazing 3d printing real world house rocket prosthetic"
  },
  {
    id: 16,
    category: "Tệp tin 3D",
    difficulty: "Dễ",
    question: "Khi tải một mô hình đồ chơi 3D trên mạng (như MakerWorld, Thingiverse) để mang đi in, tên tệp thường có đuôi quen thuộc nào nhất?",
    options: [
      ".STL hoặc .3MF",
      ".MP3 (tệp âm thanh)",
      ".JPG (ảnh chụp phẳng)",
      ".DOCX (tài liệu văn bản)"
    ],
    correctIndex: 0,
    explanation:
      "Tệp .STL và .3MF chứa toàn bộ hình khối 3D bằng lưới tam giác để phần mềm cắt lớp đọc và chuyển sang máy in 3D.",
    example:
      "Bài hát có đuôi .MP3, ảnh chụp có đuôi .JPG, còn bản vẽ đồ vật 3D sẵn sàng đi in thường có đuôi .STL hoặc .3MF!",
    hintImage: "media/q16.svg",
    hintAlt: "Biểu tượng tệp có hình khối lưới 3D được gửi sang máy in 3D",
    hintCaption: "So sánh tệp nhạc bên trái với tệp chứa khối hình học 3D ở giữa đang gửi sang máy in!",
    hintAnim: "file_stl",
    videoSrc: "",
    youtubeSearch: "what is STL 3MF file 3d printing explained"
  },
  {
    id: 17,
    category: "Kích thước siêu nhỏ",
    difficulty: "Vừa sức",
    question: "Lỗ nhỏ xíu ở đầu phun máy in 3D tiêu chuẩn thường rộng khoảng 0,4 mm. Độ mảnh của sợi nhựa phun ra gần giống thứ nào nhất?",
    options: [
      "Ống hút trà sữa trân châu",
      "Ruột bút chì kim 0,5 mm (hoặc ngòi bút bi nét mảnh)",
      "Thân bút dạ viết bảng",
      "Chiếc đũa ăn cơm"
    ],
    correctIndex: 1,
    explanation:
      "Đầu phun 0,4 mm đùn ra sợi nhựa cực mảnh (nhỏ hơn nửa mi-li-mét), nhờ vậy máy in được những chi tiết chữ và hoa văn nhỏ xíu.",
    example:
      "Em thử bấm ngòi chiếc bút chì kim 0,5 mm học Toán ra xem — nét nhựa phun ra từ đầu phun 0,4 mm còn mảnh hơn cả ruột chì kim một chút!",
    hintImage: "media/q17.svg",
    hintAlt: "So sánh đầu ngòi bút chì kim siêu mảnh bên trái và lỗ đầu phun máy in 3D bên phải",
    hintCaption: "So sánh hai vòng tròn nét đứt: độ mảnh sợi nhựa phun ra tương đương ngòi dụng cụ học tập bên trái!",
    hintAnim: "nozzle_size",
    videoSrc: "",
    youtubeSearch: "0.4mm 3d printer nozzle close up macro"
  },
  {
    id: 18,
    category: "Bàn in ấm",
    difficulty: "Vừa sức",
    question: "Vì sao mặt bàn đặt sản phẩm của nhiều máy in 3D lại được làm ấm lên khoảng 55°C – 60°C trong lúc in?",
    options: [
      "Để hâm nóng đồ ăn trong lúc chờ in",
      "Để nhựa bám chắc xuống bàn và không bị cong vênh bật góc lên",
      "Để nhựa tan chảy thành nước loãng tràn ra ngoài",
      "Để đổi màu nhựa từ đỏ sang xanh"
    ],
    correctIndex: 1,
    explanation:
      "Khi nhựa nguội quá đột ngột ở đáy, các góc dễ bị co rút cong lên (warping). Bàn in ấm đều giúp lớp đáy bám phẳng lì suốt buổi in.",
    example:
      "Nhìn bên trái hình gợi ý khi bàn lạnh bị cong 2 góc, còn bên phải nhờ bàn ấm đều nên khối nhựa bám phẳng tắp!",
    hintImage: "media/q18.svg",
    hintAlt: "So sánh bàn lạnh làm mẫu cong góc bên trái và bàn ấm giữ mẫu bám phẳng chắc chắn bên phải",
    hintCaption: "Chú ý sự khác nhau ở hai góc đáy của khối nhựa giữa mặt bàn lạnh (trái) và mặt bàn ấm (phải)!",
    hintAnim: "heated_bed",
    videoSrc: "",
    youtubeSearch: "why 3d printers have heated bed warping"
  },
  {
    id: 19,
    category: "Quạt làm mát",
    difficulty: "Dễ",
    question: "Ngay cạnh đầu phun nóng 200°C luôn có một chiếc quạt gió nhỏ thổi thẳng vào chỗ nhựa vừa in ra. Chiếc quạt đó dùng để làm gì?",
    options: [
      "Làm mát cho học sinh đứng xem xung quanh",
      "Làm nguội nhanh để lớp nhựa vừa phun đông cứng lại ngay, giữ đúng hình dáng",
      "Thổi bay sản phẩm ra khỏi bàn khi đang in",
      "Tạo tiếng kêu cho máy in nghe vui tai hơn"
    ],
    correctIndex: 1,
    explanation:
      "Nhựa vừa ra khỏi đầu phun rất mềm. Quạt làm mát thổi vào giúp sợi nhựa đông cứng lại trong tích tắc để sẵn sàng đỡ lớp tiếp theo.",
    example:
      "Giống hệt lúc em thổi nhẹ vào giọt keo nến nóng hay kẹo đường đang chảy để nó mau đông cứng lại không bị chảy xệ!",
    hintImage: "media/q19.svg",
    hintAlt: "Chiếc quạt nhỏ màu xanh cạnh đầu phun thổi luồng gió mát vào lớp nhựa cam vừa in",
    hintCaption: "Xem hướng luồng gió xanh mát từ chiếc quạt thổi thẳng xuống ngay mũi đầu phun!",
    hintAnim: "cooling_fan",
    videoSrc: "",
    youtubeSearch: "3d printer part cooling fan how it works"
  },
  {
    id: 20,
    category: "3 Trục X · Y · Z",
    difficulty: "Vừa sức",
    question: "Máy in 3D di chuyển đầu phun theo 3 trục tọa độ X, Y, Z giống môn Toán. Trong đó trục Z điều khiển chuyển động nào?",
    options: [
      "Di chuyển lên cao – xuống thấp để chuyển từng lớp in",
      "Xoay tròn như cánh quạt trần",
      "Bật tắt màn hình cảm ứng",
      "Kéo sợi nhựa từ phòng khác sang"
    ],
    correctIndex: 0,
    explanation:
      "Trục X (trái–phải) và trục Y (trước–sau) giúp vẽ phẳng từng lớp, còn trục Z nâng lên từng nấc siêu nhỏ để xếp tầng cao dần.",
    example:
      "Giống như thang máy chung cư chỉ chạy lên – xuống từng tầng (trục Z), còn đi lại trên sàn nhà là ngang – dọc (trục X và Y)!",
    hintImage: "media/q20.svg",
    hintAlt: "Hệ trục 3 chiều trên bàn in với mũi tên xanh dương hướng thẳng lên trên biểu diễn trục Z",
    hintCaption: "Mũi tên xanh dương đậm ở chính giữa đang chỉ theo phương nào của chiếc tháp nhựa?",
    hintAnim: "axes_xyz",
    videoSrc: "",
    youtubeSearch: "3d printer X Y Z axis movement explained"
  },
  {
    id: 21,
    category: "In nhiều màu",
    difficulty: "Dễ",
    question: "Nhiều máy in 3D hiện đại có thể in ra chú vịt màu vàng, mỏ màu cam và mắt màu đen trong cùng một lần in. Máy làm được điều đó nhờ đâu?",
    options: [
      "Gắn nhiều cuộn sợi nhựa khác màu và có bộ tự động đổi sợi khi cần",
      "Tự pha màu nước rồi lấy cọ quét lên sản phẩm",
      "Chiếu đèn pin màu lên nhựa trắng để đổi màu vĩnh viễn",
      "Nhúng cả máy in vào thùng sơn"
    ],
    correctIndex: 0,
    explanation:
      "Hệ thống đổi sợi tự động (như AMS/MMU) giữ sẵn 4 cuộn nhựa nhiều màu trở lên, cứ đến phần màu nào thì máy rút sợi cũ và đẩy sợi màu mới vào đầu phun.",
    example:
      "Rất giống cây bút bi 4 màu các bạn hay dùng ghi bài — muốn viết màu nào thì bấm đổi ngòi sang màu đó!",
    hintImage: "media/q21.svg",
    hintAlt: "Bốn cuộn nhựa vàng, cam, đen, xanh nối dây dẫn vào một đầu in tạo thành chú vịt nhiều màu",
    hintCaption: "Nhìn 4 cuộn sợi đủ màu ở góc trên bên trái cùng dẫn sợi về một đầu phun duy nhất!",
    hintAnim: "multicolor_ams",
    videoSrc: "",
    youtubeSearch: "multicolor 3d printing timelapse AMS"
  },
  {
    id: 22,
    category: "Bảo quản nhựa",
    difficulty: "Vừa sức",
    question: "Cuộn sợi nhựa in 3D để lâu ngoài trời nồm ẩm rất dễ bị 'ngậm hơi ẩm' làm giòn gãy và in bị rỗ. Cách bảo quản đơn giản nhất là gì?",
    options: [
      "Ngâm cuộn nhựa vào chậu nước mát",
      "Cất trong túi khóa kín hoặc hộp kín kèm gói hút ẩm (Silica Gel)",
      "Phơi trực tiếp ngoài trời nắng gắt",
      "Đặt cạnh chậu cây tưới nước hằng ngày"
    ],
    correctIndex: 1,
    explanation:
      "Sợi nhựa in 3D hút hơi nước từ không khí rất nhanh. Giữ trong hộp kín kèm gói hạt chống ẩm giúp sợi nhựa luôn khô ráo, in mịn đẹp.",
    example:
      "Y hệt cách bảo quản bánh quy giòn hay snack rong biển — phải đóng kín miệng túi kèm gói hút ẩm để không bị ỉu!",
    hintImage: "media/q22.svg",
    hintAlt: "Cuộn sợi nhựa cất gọn trong hộp kín màu xanh kèm gói hạt hút ẩm chặn các giọt nước bên ngoài",
    hintCaption: "Xem cuộn nhựa đang được cất ở đâu để chặn hết các giọt ẩm màu xanh bên ngoài!",
    hintAnim: "dry_box",
    videoSrc: "",
    youtubeSearch: "how to store 3d printer filament dry box"
  },
  {
    id: 23,
    category: "Sợi nhựa đặc biệt",
    difficulty: "Dễ",
    question: "Ngoài nhựa trơn một màu thông thường, sợi nhựa in 3D ngày nay còn có những loại đặc biệt thú vị nào?",
    options: [
      "Nhựa dạ quang phát sáng lung linh trong bóng tối",
      "Nhựa bóng mịn óng ánh như kim loại hoặc lụa (Silk)",
      "Nhựa chuyển sắc cầu vồng hoặc đổi màu theo nhiệt độ",
      "Cả 3 loại sợi nhựa đặc biệt trên đều có thật!"
    ],
    correctIndex: 3,
    keepOrder: true,
    explanation:
      "Thế giới sợi nhựa in 3D cực kỳ phong phú: từ nhựa dạ quang, nhựa lụa ánh kim, nhựa cầu vồng đến cả nhựa pha bột gỗ có mùi gỗ tự nhiên!",
    example:
      "Em có thể in một ngôi sao dán trần phòng ngủ bằng nhựa dạ quang — tối tắt đèn đi ngủ là ngôi sao tự phát sáng xanh lung linh!",
    hintImage: "media/q23.svg",
    hintAlt: "Ba hiệu ứng sợi nhựa đặc biệt: ngôi sao phát sáng trong tối, bình vàng ánh lụa và cuộn nhựa cầu vồng",
    hintCaption: "Quan sát cả 3 ô mẫu: ngôi sao ban đêm, chiếc bình ánh kim và cuộn nhựa 7 sắc!",
    hintAnim: "special_filaments",
    videoSrc: "",
    youtubeSearch: "cool 3d printing filaments glow silk rainbow"
  },
  {
    id: 24,
    category: "Sống xanh 3D",
    difficulty: "Dễ",
    question: "Khi in thử bị lỗi hoặc có nhiều phần trụ đỡ nhựa thừa bẻ bỏ ra, cách xử lý thân thiện môi trường nhất là gì?",
    options: [
      "Gom nhựa thừa vào thùng phân loại riêng để tái chế hoặc tái sử dụng làm đồ thủ công",
      "Vứt bừa bãi ra sân trường",
      "Đốt cháy trực tiếp ngay trong lớp học",
      "Bỏ xuống cống thoát nước"
    ],
    correctIndex: 0,
    explanation:
      "Thu gom và phân loại nhựa thừa giúp giảm rác thải nhựa; nhiều xưởng sáng tạo có thể nghiền nhựa thừa để tái chế thành cuộn nhựa mới hoặc ép thành vật dụng hữu ích.",
    example:
      "Nhiều phòng STEM gom các mẩu nhựa in 3D nhiều màu đem ép nhiệt thành đế lót ly hoặc móc khóa vân đá loang màu cực kỳ nghệ thuật!",
    hintImage: "media/q24.svg",
    hintAlt: "Các mảnh nhựa thừa được bỏ vào thùng tái chế xanh rồi biến thành đế lót ly nhiều màu mới",
    hintCaption: "Đi theo mũi tên màu xanh lá: mẩu nhựa thừa → thùng phân loại → món đồ mới tinh!",
    hintAnim: "recycle_3d",
    videoSrc: "",
    youtubeSearch: "recycling 3d printer waste into coasters"
  },
  {
    id: 25,
    category: "Toán & Thời gian in",
    difficulty: "Dễ",
    question: "Yếu tố nào dưới đây làm thời gian chờ máy in 3D hoàn thành TĂNG LÊN NHIỀU NHẤT?",
    options: [
      "Đổi từ cuộn nhựa màu xanh sang cuộn màu vàng",
      "Phóng to kích thước mô hình lên gấp đôi (to hơn ở cả 3 chiều)",
      "Đổi tên tệp 3D cho dài hơn",
      "Đặt máy in sang góc bàn bên cạnh"
    ],
    correctIndex: 1,
    explanation:
      "Khi phóng to mô hình lên gấp đôi ở cả chiều dài, rộng, cao, lượng nhựa cần đùn ra tăng lên tới khoảng 8 lần nên thời gian in tăng rất mạnh!",
    example:
      "Áp dụng Toán hình học: tăng cạnh khối lập phương lên 2 lần thì thể tích tăng 2 × 2 × 2 = 8 lần — vì thế phóng to gấp đôi sẽ phải chờ lâu hơn rất nhiều!",
    hintImage: "media/q25.svg",
    hintAlt: "Khối lập phương nhỏ 1x cạnh đồng hồ nhỏ so với khối lập phương phóng to gấp đôi ghép từ nhiều khối kèm đồng hồ lớn",
    hintCaption: "Đếm xem khối phóng to bên phải lớn hơn khối nhỏ bên trái bao nhiêu lần nhé!",
    hintAnim: "scale_time",
    videoSrc: "",
    youtubeSearch: "3d printing scaling size vs print time"
  },
  {
    id: 26,
    category: "In nhựa lỏng UV",
    difficulty: "Thử thách",
    question: "Ngoài máy in sợi nhựa, còn có máy in 3D dùng nhựa lỏng (Resin) đông cứng bằng ánh sáng tia cực tím (UV). Điểm mạnh nổi bật của nó là gì?",
    options: [
      "In được tượng mô hình, trang sức siêu nhỏ cực kỳ sắc nét, gần như không thấy vân lớp",
      "In được cả bức tường nhà bằng bê tông",
      "Không cần cắm điện vẫn hoạt động",
      "Dùng nước lọc bình thường thay cho nhựa"
    ],
    correctIndex: 0,
    explanation:
      "Máy in nhựa lỏng (SLA/MSLA) dùng ánh sáng UV đóng rắn từng lớp mỏng bằng một phần sợi tóc, cho độ nét đáng kinh ngạc.",
    example:
      "Những bức tượng nhân vật anime mini đầy chi tiết hay khay chỉnh nha trong suốt của nha sĩ thường được in bằng công nghệ nhựa lỏng UV!",
    hintImage: "media/q26.svg",
    hintAlt: "Máy in 3D nhựa lỏng chiếu ánh sáng tím UV từ khay dưới tạo ra bức tượng nhỏ siêu mịn sắc nét",
    hintCaption: "Chú ý ánh sáng màu tím UV chiếu từ khay nhựa lỏng làm hiện lên bức tượng nhỏ bóng mịn lấp lánh!",
    hintAnim: "resin_uv",
    videoSrc: "",
    youtubeSearch: "resin 3d printer timelapse miniature UV"
  },
  {
    id: 27,
    category: "Tự thiết kế 3D",
    difficulty: "Dễ",
    question: "Học sinh cấp 2 mới tập tự thiết kế đồ 3D (như móc khóa tên mình, hộp bút, biển tên) có thể bắt đầu ngay trên web miễn phí siêu dễ nào?",
    options: [
      "Tinkercad",
      "Máy tính bỏ túi Calculator",
      "Trình nghe nhạc",
      "Microsoft Paint vẽ tranh 2D phẳng"
    ],
    correctIndex: 0,
    explanation:
      "Tinkercad (của Autodesk) chạy thẳng trên trình duyệt máy tính hoặc iPad, giúp học sinh ghép các khối hình học cơ bản thành vật 3D cực dễ.",
    example:
      "Chơi Tinkercad vui như xếp hình LEGO trên máy tính — kéo thả khối hộp, hình trụ, chữ nổi chỉ 5 phút là xuất ra tệp .STL đem đi in 3D ngay!",
    hintImage: "media/q27.svg",
    hintAlt: "Màn hình phần mềm thiết kế 3D đơn giản đang ghép khối hộp, hình trụ và hình cầu trên mặt phẳng lưới xanh",
    hintCaption: "Nhìn các khối hình học vuông, trụ, cầu đầy màu sắc đang được kéo thả ghép lại trên lưới xanh!",
    hintAnim: "tinkercad_cad",
    videoSrc: "",
    youtubeSearch: "tinkercad beginner tutorial for students"
  },
  {
    id: 28,
    category: "In liền khớp động",
    difficulty: "Vừa sức",
    question: "Em từng thấy con bạch tuộc hay rồng in 3D có nhiều khớp uốn lượn mềm mại ngay khi lấy khỏi máy mà KHÔNG cần lắp ráp chưa? Bí quyết là gì?",
    options: [
      "Thiết kế sẵn các khớp móc lồng vào nhau có khe hở nhỏ ngay trong lúc in",
      "In xong rồi dùng keo 502 dán từng khúc lại",
      "Gắn pin và mô-tơ siêu nhỏ bên trong mỗi đốt",
      "Ngâm vào nước nóng để nhựa tự nứt thành từng khúc"
    ],
    correctIndex: 0,
    explanation:
      "Kỹ thuật này gọi là Print-in-Place (in nguyên khối chuyển động): các đốt được in lồng khớp với nhau nhưng chừa khe hở siêu nhỏ nên không dính liền.",
    example:
      "Giống như sợi dây xích sắt có từng mắt xích lồng vào nhau mà vẫn đung đưa tự do — vừa lấy ra khỏi bàn in là lắc lư chơi được ngay!",
    hintImage: "media/q28.svg",
    hintAlt: "Chuỗi các mắt khớp tròn màu cam và xanh lồng vào nhau uốn lượn mềm mại ngay trên bàn in 3D",
    hintCaption: "Quan sát cách các vòng khớp móc lồng vào nhau nhưng vẫn có khe hở để chuyển động tự do!",
    hintAnim: "print_in_place",
    videoSrc: "",
    youtubeSearch: "articulated print in place 3d printed octopus dragon"
  },
  {
    id: 29,
    category: "Vị trí đặt máy",
    difficulty: "Vừa sức",
    question: "Nếu đặt máy in 3D chạy tốc độ cao lên một chiếc bàn gỗ lỏng lẻo hay rung lắc, sản phẩm in ra dễ bị lỗi gì?",
    options: [
      "Bề mặt xuất hiện các vệt gợn sóng và chi tiết bị lệch nét",
      "Sản phẩm tự phát sáng mạnh hơn",
      "Nhựa tự biến thành sắt cứng",
      "Máy in không còn tốn điện nữa"
    ],
    correctIndex: 0,
    explanation:
      "Đầu phun chuyển động đổi hướng rất nhanh nên nếu bàn đặt máy bị rung lắc, các lớp nhựa chồng lên nhau dễ bị gợn sóng hoặc lệch hàng.",
    example:
      "Giống như em ngồi viết chữ đẹp trên chiếc xe buýt đang đi qua đường xóc — bàn rung thì nét chữ bị méo và gợn sóng ngay!",
    hintImage: "media/q29.svg",
    hintAlt: "So sánh chiếc bàn nghiêng rung lắc tạo khối in méo gợn sóng bên trái và chiếc bàn vững chắc tạo khối thẳng đẹp bên phải",
    hintCaption: "So sánh thành khối nhựa bên trái (bàn rung) với thành khối nhựa bên phải (bàn vững chắc)!",
    hintAnim: "table_wobble",
    videoSrc: "",
    youtubeSearch: "3d printer ringing ghosting wobble table"
  },
  {
    id: 30,
    category: "Lấy sản phẩm",
    difficulty: "Dễ",
    question: "Sau khi máy in 3D báo 100% hoàn thành, cách lấy sản phẩm ra khỏi bàn in vừa an toàn vừa dễ nhất là gì?",
    options: [
      "Dùng búa đập mạnh ngay khi bàn in đang còn nóng",
      "Đợi bàn in nguội bớt rồi nhấc tấm lót từ tính ra uốn cong nhẹ cho mẫu tự bật lên",
      "Đổ nước đá trực tiếp lên đầu phun đang nóng",
      "Dùng kéo sắt cào thật mạnh làm xước mặt bàn"
    ],
    correctIndex: 1,
    explanation:
      "Hầu hết máy in 3D hiện đại dùng tấm lót bàn in từ tính đàn hồi (tấm PEI). Khi nguội bớt, chỉ cần uốn nhẹ tấm lót là mẫu in tách ra cực êm.",
    example:
      "Rất giống cách lấy đá viên ra khỏi khay làm đá silicon — chỉ cần vặn nhẹ khay là sản phẩm tự bật ra mà không hề bị gãy!",
    hintImage: "media/q30.svg",
    hintAlt: "Tấm lót bàn in dẻo màu đen được uốn cong nhẹ hai bên để mẫu in màu cam tự bật tách lên trên",
    hintCaption: "Nhìn cách tấm lót màu đen được uốn cong nhẹ giống khay đá để đẩy sản phẩm lên!",
    hintAnim: "flex_plate",
    videoSrc: "",
    youtubeSearch: "3d printer magnetic flex plate removing print"
  },
  {
    id: 31,
    category: "In 3D ăn được!",
    difficulty: "Dễ",
    question: "Em có tin máy in 3D còn có thể in ra đồ ăn được không? Những loại 'mực ăn được' nào đã được dùng trên máy in 3D thực phẩm?",
    options: [
      "Sô-cô-la nóng chảy, bột bánh kếp, kem trang trí bánh",
      "Sắt thép và đồng thau",
      "Sợi nhựa công nghiệp",
      "Xi măng trộn cát đá"
    ],
    correctIndex: 0,
    explanation:
      "Thay vì nung nhựa, máy in 3D thực phẩm dùng ống bơm bơm các nguyên liệu mềm ăn được như sô-cô-la, kem bơ, bột bánh hay khoai tây nghiền theo hình 3D.",
    example:
      "Nhiều tiệm bánh hiện đại dùng máy in 3D vẽ lâu đài sô-cô-la hay hình chân dung nổi trên mặt bánh sinh nhật siêu ấn tượng!",
    hintImage: "media/q31.svg",
    hintAlt: "Ống bơm máy in 3D thực phẩm đang vẽ từng vòng sô-cô-la xếp tầng thơm ngon trên đĩa trắng",
    hintCaption: "Thứ màu nâu ngọt ngào đang được bơm xếp tầng trên chiếc đĩa trắng là món ăn quen thuộc nào?",
    hintAnim: "chocolate_3d",
    videoSrc: "",
    youtubeSearch: "chocolate 3d printer making shapes"
  },
  {
    id: 32,
    category: "Chống đổ mẫu cao",
    difficulty: "Thử thách",
    question: "Khi in một vật rất cao nhưng đáy nhỏ xíu (như tháp Eiffel mini hoặc cây đũa đứng), ta hay bật viền 'Brim' (vành nhựa mỏng quanh chân đế) để làm gì?",
    options: [
      "Mở rộng diện tích bám dưới chân để mô hình đứng vững, không bị đổ ngã khi in",
      "Làm mô hình nặng gấp 10 lần",
      "Giúp mô hình tự nổi trên mặt nước",
      "Để giữ nguyên làm đồ trang trí không tháo ra"
    ],
    correctIndex: 0,
    explanation:
      "Viền Brim chỉ dày 1 lớp nhựa mỏng bao quanh chân đế giúp tăng độ bám chặt vào bàn in; sau khi in xong ta có thể bóc viền đó đi rất gọn.",
    example:
      "Giống như chân đế rộng của chiếc cúp vô địch hay đôi giày đi tuyết bản rộng giúp đứng cực vững không bị nghiêng đổ!",
    hintImage: "media/q32.svg",
    hintAlt: "So sánh tháp cao bị đổ bên trái và tháp cao đứng vững nhờ có vành tròn màu cam dưới chân bên phải",
    hintCaption: "Để ý chiếc vành mỏng màu cam bao quanh chân cột bên phải giúp nó đứng thẳng tắp!",
    hintAnim: "brim_base",
    videoSrc: "",
    youtubeSearch: "3d printing brim explained tall thin print"
  },
  {
    id: 33,
    category: "Bút in 3D vs Máy in 3D",
    difficulty: "Dễ",
    question: "Chiếc Bút in 3D (3D Pen) cầm tay hoạt động gần giống máy in 3D, nhưng khác biệt lớn nhất là gì?",
    options: [
      "Bút in 3D không cần làm nóng sợi nhựa",
      "Tay người trực tiếp điều khiển hướng vẽ tự do thay vì máy tính điều khiển tự động",
      "Bút in 3D dùng mực bút bi bình thường",
      "Bút in 3D chỉ vẽ được trên giấy phẳng 2D"
    ],
    correctIndex: 1,
    explanation:
      "Cả hai đều nung chảy sợi nhựa để tạo hình nổi, nhưng bút 3D vẽ hoàn toàn bằng sự khéo tay của người dùng còn máy in 3D chạy chính xác tự động theo bản vẽ máy tính.",
    example:
      "Bút in 3D giống cây 'bút thần' để vẽ tự do hay hàn sửa đồ nhựa nhanh, còn máy in 3D thì in được bánh răng hay đồ khớp siêu chuẩn xác!",
    hintImage: "media/q33.svg",
    hintAlt: "So sánh cây bút 3D vẽ ngôi sao tự do bên trái và máy in 3D tự động in bánh răng đều tăm tắp bên phải",
    hintCaption: "Bên trái là chiếc bút cầm tay vẽ tự do, bên phải là khung máy chạy tự động theo bản vẽ!",
    hintAnim: "pen_vs_printer",
    videoSrc: "",
    youtubeSearch: "3d pen vs 3d printer comparison"
  },
  {
    id: 34,
    category: "Máy quét 3D",
    difficulty: "Vừa sức",
    question: "Nếu em muốn sao chép chính xác một chiếc bình gốm hoặc tượng có sẵn ở nhà vào máy tính thành mô hình 3D mà KHÔNG cần tự vẽ tay, em dùng thiết bị nào?",
    options: [
      "Máy quét 3D (3D Scanner) hoặc ứng dụng quét 3D trên iPad/điện thoại",
      "Loa Bluetooth phát nhạc",
      "Máy chiếu phim lên tường",
      "Máy in ảnh màu 2D"
    ],
    correctIndex: 0,
    explanation:
      "Máy quét 3D chiếu tia sáng hoặc dùng camera chụp quanh vật thể từ nhiều góc để dựng lại đúng hình khối 3D trên máy tính, sau đó có thể đem đi in 3D!",
    example:
      "Giống như máy photocopy sao chép trang giấy phẳng, nhưng máy quét 3D giúp 'photocopy nguyên cả hình khối 3D' của đồ vật ngoài đời!",
    hintImage: "media/q34.svg",
    hintAlt: "Thiết bị quét 3D chiếu chùm tia xanh lên chiếc bình gốm thật tạo thành bản sao mô hình 3D trên màn hình iPad",
    hintCaption: "Chùm tia sáng xanh ở giữa đang quét chiếc bình thật bên trái để dựng bản sao 3D trên màn hình iPad bên phải!",
    hintAnim: "scanner_3d",
    videoSrc: "",
    youtubeSearch: "3d scanner copying object to 3d printer"
  },
  {
    id: 35,
    category: "Sáng tạo hằng ngày",
    difficulty: "Dễ",
    question: "Trong cuộc sống học sinh hằng ngày, máy in 3D giúp ích rất thiết thực ở việc nào dưới đây?",
    options: [
      "Tự thiết kế và in giá đỡ điện thoại, móc treo tai nghe, hộp bút hoặc chi tiết nhựa thay thế bị gãy",
      "Sạc đầy pin cho điện thoại và iPad",
      "Tăng tốc độ mạng Wi-Fi cho cả khu phố",
      "Thay thế tủ lạnh làm đá viên"
    ],
    correctIndex: 0,
    explanation:
      "Máy in 3D giúp ta tự chế tạo đồ dùng góc học tập đúng sở thích cá nhân và in các khớp nối, kẹp nhựa nhỏ thay thế để sửa đồ thay vì vứt bỏ.",
    example:
      "Khi chiếc chốt đèn bàn hay móc treo tai nghe bị gãy, chỉ cần đo bằng thước kẻ rồi thiết kế in đúng chi tiết đó trong 20 phút là đồ dùng lại như mới!",
    hintImage: "media/q35.svg",
    hintAlt: "Bộ ba vật dụng góc học tập in 3D: giá đỡ điện thoại, hộp đựng bút hình lục giác và giá treo tai nghe",
    hintCaption: "Nhìn 3 món đồ cực hữu ích trên bàn học trong hình gợi ý: giá đỡ máy, hộp bút và giá treo tai nghe!",
    hintAnim: "desk_gadgets",
    videoSrc: "",
    youtubeSearch: "useful 3d prints for students desk organizer"
  },
  {
    id: 36,
    category: "Nhựa bền ngoài trời",
    difficulty: "Vừa sức",
    question: "Nếu em muốn in một chậu trồng cây để ngoài ban công nắng mưa bền hơn nhựa PLA, người ta hay nâng cấp sang loại sợi nhựa nào?",
    options: [
      "Nhựa PETG",
      "Giấy ăn cuộn",
      "Sáp nến mềm",
      "Bột phấn viết bảng"
    ],
    correctIndex: 0,
    explanation:
      "Nhựa PETG chịu nước, chịu va đập và chịu nhiệt ngoài trời tốt hơn nhựa PLA, rất thích hợp cho chậu cây, móc treo đồ hay phụ kiện xe đạp.",
    example:
      "Chữ 'PET' trong nhựa PETG cùng họ với chất liệu làm chai nước suối trong suốt — vừa dẻo dai, chống thấm nước lại bền ngoài nắng mưa!",
    hintImage: "media/q36.svg",
    hintAlt: "Chậu cây in 3D màu xanh ngọc bền bỉ dưới ánh nắng mặt trời và giọt mưa đặt cạnh hình chai nước PET",
    hintCaption: "Để ý biểu tượng chai nước trong suốt đặt cạnh chậu cây chịu nắng mưa nhé!",
    hintAnim: "petg_outdoor",
    videoSrc: "",
    youtubeSearch: "PLA vs PETG 3d printing filament explained"
  },
  {
    id: 37,
    category: "In 3D & Học STEM",
    difficulty: "Dễ",
    question: "Trong các môn học ở trường cấp 2 (Khoa học Tự nhiên, Địa lý, Công nghệ), máy in 3D giúp bài học thú vị hơn bằng cách nào?",
    options: [
      "In mô hình tế bào, phân tử, núi lửa, bánh răng cơ khí hay di tích lịch sử để cầm nắm tận tay",
      "Tự làm hết bài tập về nhà thay cho học sinh",
      "Phát nhạc giải lao thay cho trống trường",
      "Tự chấm điểm bài kiểm tra giấy"
    ],
    correctIndex: 0,
    explanation:
      "Thay vì chỉ nhìn hình vẽ 2D trên sách vở, học sinh có thể tự in và chạm tận tay vào mô hình giải phẫu, phân tử hóa học, bản đồ địa hình hay cơ cấu bánh răng.",
    example:
      "Ở giờ Công nghệ hay Khoa học Tự nhiên, cả lớp có thể xoay thử bộ bánh răng in 3D để tận mắt thấy bánh răng lớn quay chậm còn bánh răng nhỏ quay nhanh!",
    hintImage: "media/q37.svg",
    hintAlt: "Các mô hình học tập STEM in 3D đặt trên bàn: mặt cắt núi lửa, mô hình phân tử và cặp bánh răng ăn khớp",
    hintCaption: "Nhìn 3 mô hình quen thuộc trong môn Địa lý, Hóa học và Công nghệ trên mặt bàn!",
    hintAnim: "stem_models",
    videoSrc: "",
    youtubeSearch: "3d printing in school STEM education models"
  },
  {
    id: 38,
    category: "Chỉnh độ cao đầu phun",
    difficulty: "Thử thách",
    question: "Khi máy bắt đầu in lớp đầu tiên, nếu đầu phun đặt QUÁ XA mặt bàn in (hở quá nhiều) thì sợi nhựa sẽ ra sao?",
    options: [
      "Sợi nhựa bám chặt quá mức không gỡ ra được",
      "Sợi nhựa rơi tròn lăn trên bàn, không dính chặt và dễ bị tuột khỏi vị trí",
      "Đầu phun cào rách mặt bàn in",
      "Sợi nhựa tự chuyển sang màu đen"
    ],
    correctIndex: 1,
    explanation:
      "Để lớp đầu tiên bám đẹp, đầu phun phải ép nhẹ sợi nhựa hơi dẹt xuống mặt bàn; nếu đặt quá cao, nhựa rơi tự do nên không kịp dính vào bàn.",
    example:
      "Giống như viết bút máy mà giơ ngòi cách mặt giấy cả xăng-ti-mét — khe hở chuẩn giữa đầu phun và bàn in chỉ mỏng cỡ đúng 1 tờ giấy A4!",
    hintImage: "media/q38.svg",
    hintAlt: "So sánh đầu phun quá cao làm nhựa rơi rời từng viên bên trái và đầu phun sát vừa khít tạo đường bám phẳng bên phải",
    hintCaption: "So sánh khoảng hở dưới đầu phun bên trái (quá cao) với bên phải (sát vừa đủ ép phẳng)!",
    hintAnim: "z_offset",
    videoSrc: "",
    youtubeSearch: "3d printer first layer z offset too high vs good"
  },
  {
    id: 39,
    category: "Kỹ thuật bắc cầu",
    difficulty: "Thử thách",
    question: "Khi đầu phun kéo một sợi nhựa nối ngang từ cột trái sang cột phải qua khoảng trống ngắn (kỹ thuật 'bắc cầu' – Bridging), máy cần làm gì để sợi nhựa không bị võng xuống?",
    options: [
      "Bật quạt làm mát hết công suất để sợi nhựa căng ngang đông cứng tức thì",
      "Tắt hết quạt để nhựa thật nóng và mềm nhũn",
      "Dừng đầu phun đứng yên giữa khoảng trống 5 phút",
      "Lắc mạnh máy in cho sợi nhựa thẳng ra"
    ],
    correctIndex: 0,
    explanation:
      "Khi đầu phun kéo sợi nhựa căng ngang qua khoảng không, luồng gió mát thổi mạnh ngay lập tức giúp sợi nhựa cứng thẳng thành 'cây cầu' trước khi kịp võng xuống.",
    example:
      "Giống như kéo một sợi kẹo đường hay phô mai ngang qua 2 chiếc đũa — làm nguội thật nhanh là sợi cứng thẳng tắp thành nhịp cầu nhỏ!",
    hintImage: "media/q39.svg",
    hintAlt: "Đầu phun kéo sợi nhựa thẳng tắp bắc ngang hai trụ cột màu cam kèm luồng gió xanh thổi mát làm cứng ngay",
    hintCaption: "Nhìn hai luồng gió xanh mát thổi vào nhịp cầu màu xanh đang nối thẳng giữa hai cột!",
    hintAnim: "bridging_cool",
    videoSrc: "",
    youtubeSearch: "3d printer bridging timelapse cooling fan"
  },
  {
    id: 40,
    category: "Nhà máy thu nhỏ",
    difficulty: "Dễ",
    question: "Vì sao nhiều người thích gọi chiếc máy in 3D là 'nhà máy thu nhỏ ngay trên bàn học'?",
    options: [
      "Vì chỉ từ một chiếc máy nhỏ gọn, em có thể biến vô số ý tưởng khác nhau thành đồ vật thật mà không cần làm khuôn đắt tiền",
      "Vì máy in 3D to bằng cả một tòa nhà chung cư",
      "Vì máy chỉ in được duy nhất 1 kiểu đồ chơi giống nhau mãi mãi",
      "Vì phải đợi tròn 1 năm mới in xong một chiếc móc khóa"
    ],
    correctIndex: 0,
    explanation:
      "Với công nghiệp truyền thống, mỗi sản phẩm mới phải tốn hàng chục triệu đồng làm khuôn kim loại. Với máy in 3D, chỉ cần đổi bản vẽ trên máy tính là in ngay món đồ hoàn toàn mới!",
    example:
      "Hôm nay em in chiếc còi cứu hộ, ngày mai in hộp bút hình tên lửa, tuần sau in bánh răng thi Khoa học Kỹ thuật — sáng tạo gần như không giới hạn!",
    hintImage: "media/q40.svg",
    hintAlt: "Một chiếc máy in 3D để bàn nhỏ gọn ở trung tâm xung quanh là tên lửa, bánh răng, móc khóa ngôi sao và robot mini",
    hintCaption: "Một chiếc máy nhỏ ở giữa nhưng có thể tạo ra đủ loại đồ vật khác nhau xung quanh!",
    hintAnim: "mini_factory",
    videoSrc: "",
    youtubeSearch: "coolest things to 3d print for beginners"
  }
];
