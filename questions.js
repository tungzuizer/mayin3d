/**
 * Kho 100 câu hỏi trắc nghiệm trải nghiệm Máy in 3D dành cho Học sinh Cấp 2 (THCS)
 * Ngôn ngữ đơn giản, kèm ví dụ dễ hiểu, 100 hình ảnh gợi ý (media/q01..q100) và video mô phỏng 60fps.
 *
 * Trường `difficulty` quyết định câu hỏi thuộc nhiệm vụ nào:
 * - "Dễ"                     → Nhiệm vụ Dễ  (mỗi lượt 10 câu, kho 40 câu)
 * - "Vừa sức" / "Thử thách"  → Nhiệm vụ Khó (mỗi lượt 20 câu, kho 60 câu)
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
  },
  {
    id: 41,
    category: "Cấu tạo máy",
    difficulty: "Dễ",
    question: "Mặt phẳng nằm dưới đầu phun, nơi sản phẩm in 3D được dựng lên từng lớp, có tên là gì?",
    options: [
      "Bộ nguồn",
      "Bàn in",
      "Cuộn nhựa",
      "Màn hình điều khiển"
    ],
    correctIndex: 1,
    explanation:
      "Bàn in là 'mặt đất' để lớp nhựa đầu tiên bám vào. Sau đó các lớp tiếp theo cứ thế chồng lên trên.",
    example:
      "Giống như chiếc đế xoay của thợ làm bánh kem: bánh được dựng lên từ mặt đế đó!",
    hintImage: "media/q41.svg",
    hintAlt: "Máy in 3D với mũi tên chỉ vào mặt phẳng nằm dưới sản phẩm",
    hintCaption: "Mũi tên đang chỉ vào mặt phẳng đỡ sản phẩm. Theo em nó tên là gì?",
    hintAnim: "layers",
    videoSrc: "",
    youtubeSearch: "3d printer parts explained for beginners"
  },
  {
    id: 42,
    category: "Cấu tạo máy",
    difficulty: "Dễ",
    question: "Trong lúc máy in 3D chạy, cuộn sợi nhựa được đặt ở đâu để sợi được kéo ra trơn tru?",
    options: [
      "Nằm sát trên mặt bàn in đang nóng",
      "Bên trong quạt làm mát của đầu phun",
      "Trong khe cắm thẻ nhớ của máy",
      "Trên giá treo để cuộn nhựa quay được"
    ],
    correctIndex: 3,
    explanation:
      "Cuộn nhựa được treo trên giá có trục quay. Máy kéo sợi tới đâu thì cuộn nhả ra tới đó, không bị rối hay kẹt.",
    example:
      "Giống cuộn giấy vệ sinh trên giá treo: kéo nhẹ là cuộn quay và giấy ra đều!",
    hintImage: "media/q42.svg",
    hintAlt: "Cuộn sợi nhựa màu cam treo trên giá, sợi được kéo sang đầu phun",
    hintCaption: "Để ý cách cuộn nhựa được treo và chiều mũi tên quay của nó.",
    hintAnim: "spool",
    videoSrc: "",
    youtubeSearch: "how to load 3d printer filament spool"
  },
  {
    id: 43,
    category: "Nguyên liệu",
    difficulty: "Dễ",
    question: "Sợi nhựa in 3D phổ biến nhất hiện nay có đường kính (độ to của sợi) khoảng bao nhiêu?",
    options: [
      "1,75 mm",
      "1,75 cm",
      "17,5 cm",
      "0,01 mm"
    ],
    correctIndex: 0,
    explanation:
      "Đa số máy in 3D để bàn dùng sợi nhựa 1,75 mm. Một số máy khác dùng sợi to hơn, cỡ 2,85 mm.",
    example:
      "Sợi nhựa này mảnh hơn que tăm (khoảng 2 mm) một chút xíu thôi!",
    hintImage: "media/q43.svg",
    hintAlt: "Sợi nhựa in 3D màu cam đặt cạnh một chiếc que tăm dày khoảng 2 mm",
    hintCaption: "Que tăm dày khoảng 2 mm. Sợi nhựa màu cam mảnh hơn que tăm một chút.",
    hintAnim: "filament_size",
    videoSrc: "",
    youtubeSearch: "3d printer filament 1.75mm explained"
  },
  {
    id: 44,
    category: "Quy trình in",
    difficulty: "Dễ",
    question: "Sau khi chuẩn bị xong file in trên máy tính, em đưa file đó sang máy in 3D bằng cách nào?",
    options: [
      "Đọc to tên file cho máy in nghe",
      "Chụp màn hình rồi dán lên máy in",
      "Dùng thẻ nhớ, USB hoặc gửi qua Wi-Fi",
      "Đặt máy tính lên trên bàn in"
    ],
    correctIndex: 2,
    explanation:
      "Tùy từng loại máy, file in được chép qua thẻ nhớ, USB hoặc gửi không dây qua Wi-Fi.",
    example:
      "Giống như em chép bài thuyết trình vào USB, hoặc gửi ảnh cho bạn qua mạng!",
    hintImage: "media/q44.svg",
    hintAlt: "Máy tính xách tay gửi file sang máy in 3D qua sóng Wi-Fi và USB",
    hintCaption: "Nhìn hai con đường nối từ máy tính sang máy in 3D.",
    hintAnim: "send_file",
    videoSrc: "",
    youtubeSearch: "how to send file to 3d printer sd card wifi"
  },
  {
    id: 45,
    category: "An toàn",
    difficulty: "Dễ",
    question: "Khi in 3D trong lớp học, vì sao nên mở cửa sổ hoặc bật quạt thông gió?",
    options: [
      "Để sản phẩm in ra có màu sắc tươi sáng hơn",
      "Để máy in 3D chạy mà không tốn nhiều điện",
      "Để mùi và khí từ nhựa nóng thoát ra ngoài",
      "Để gió giúp cuộn nhựa quay nhanh hơn"
    ],
    correctIndex: 2,
    explanation:
      "Nhựa khi nung nóng có thể tỏa mùi và các hạt rất nhỏ. Phòng thoáng khí giúp mọi người hít thở dễ chịu và an toàn hơn.",
    example:
      "Giống như khi mẹ chiên cá, mình bật máy hút mùi và mở cửa bếp cho thoáng!",
    hintImage: "media/q45.svg",
    hintAlt: "Máy in 3D đặt cạnh cửa sổ mở, làn khói nhẹ bay ra ngoài",
    hintCaption: "Quan sát làn hơi bay từ máy in ra phía nào nhé!",
    hintAnim: "vent_air",
    videoSrc: "",
    youtubeSearch: "3d printing ventilation safety classroom"
  },
  {
    id: 46,
    category: "An toàn",
    difficulty: "Dễ",
    question: "Nếu thấy máy in 3D bốc khói hoặc có mùi khét lạ, em nên làm gì trước tiên?",
    options: [
      "Đứng xa máy, báo ngay thầy cô ngắt điện",
      "Đổ ngay một cốc nước vào máy cho hết khói",
      "Thò tay kéo sợi nhựa ra khỏi đầu phun",
      "Cứ chờ cho máy in xong rồi mới báo thầy cô"
    ],
    correctIndex: 0,
    explanation:
      "Máy in 3D dùng điện và có bộ phận rất nóng. Em cần giữ khoảng cách, báo người lớn ngắt điện và tuyệt đối không đổ nước vào thiết bị điện.",
    example:
      "Giống khi ổ cắm ở nhà tóe lửa: không tự chạm vào, gọi ngay người lớn!",
    hintImage: "media/q46.svg",
    hintAlt: "Máy in 3D bốc khói, bên cạnh là phích cắm điện được rút ra và biển cảnh báo",
    hintCaption: "Nhìn làn khói xám và chiếc phích cắm điện trong hình.",
    hintAnim: "stop_unplug",
    videoSrc: "",
    youtubeSearch: "3d printer fire safety tips"
  },
  {
    id: 47,
    category: "An toàn",
    difficulty: "Dễ",
    question: "Vì sao bạn có tóc dài nên buộc gọn tóc khi đứng gần máy in 3D đang chạy?",
    options: [
      "Vì tóc dài làm máy in 3D chạy chậm lại",
      "Vì tóc rơi vào làm sợi nhựa bị đổi màu",
      "Vì máy in 3D chỉ nhận ra người tóc ngắn",
      "Vì tóc dễ bị cuốn vào dây đai đang chạy"
    ],
    correctIndex: 3,
    explanation:
      "Đầu phun, dây đai và bánh xe của máy di chuyển liên tục. Tóc, dây áo hoặc khăn quàng có thể bị kẹt vào các bộ phận đó.",
    example:
      "Giống như khi đi xe máy, mình phải vén gọn tà áo để không bị cuốn vào bánh xe!",
    hintImage: "media/q47.svg",
    hintAlt: "Dây đai và hai bánh răng của máy in 3D đang quay cùng biển cảnh báo",
    hintCaption: "Các bánh răng và dây đai này quay liên tục khi máy in chạy.",
    hintAnim: "belt_drive",
    videoSrc: "",
    youtubeSearch: "3d printer belt and pulley movement"
  },
  {
    id: 48,
    category: "Ứng dụng đời thật",
    difficulty: "Dễ",
    question: "Trước một ca mổ khó, bác sĩ có thể in 3D mô hình trái tim hoặc xương của bệnh nhân để làm gì?",
    options: [
      "Làm quà lưu niệm tặng cho bệnh nhân",
      "Quan sát kỹ và tập dượt trước khi mổ",
      "Thay cho việc phải khám và chụp phim",
      "Trang trí phòng khám cho thêm sinh động"
    ],
    correctIndex: 1,
    explanation:
      "Từ ảnh chụp cắt lớp, máy tính dựng lại mô hình 3D rồi in ra. Bác sĩ cầm trên tay để tìm cách mổ tốt nhất.",
    example:
      "Giống như xem trước sơ đồ mê cung rồi mới bước vào, mình sẽ ít bị lạc hơn!",
    hintImage: "media/q48.svg",
    hintAlt: "Mô hình trái tim màu đỏ và khúc xương in 3D đặt trên bàn khám",
    hintCaption: "Hai mô hình này được in giống hệt bộ phận thật của bệnh nhân.",
    hintAnim: "real_world_3d",
    videoSrc: "",
    youtubeSearch: "3d printed heart model surgery planning"
  },
  {
    id: 49,
    category: "Sửa đồ trong nhà",
    difficulty: "Dễ",
    question: "Núm vặn của chiếc quạt cũ ở nhà bị vỡ và cửa hàng không còn bán. Máy in 3D giúp được gì?",
    options: [
      "Dán các mảnh vỡ lại bằng ánh sáng cực tím",
      "Biến chiếc quạt cũ thành một chiếc quạt mới",
      "Tự lên mạng đặt mua chiếc núm giống hệt",
      "Đo kích thước rồi vẽ và in chiếc núm mới"
    ],
    correctIndex: 3,
    explanation:
      "Chỉ cần đo đúng kích thước và vẽ lại trên máy tính, em có thể in một chi tiết thay thế để dùng tiếp đồ cũ, không phải vứt đi.",
    example:
      "Nắp hộp pin điều khiển tivi bị mất cũng có thể in lại được đó!",
    hintImage: "media/q49.svg",
    hintAlt: "Chiếc núm vặn cũ bị vỡ bên trái và núm vặn mới in 3D màu xanh bên phải",
    hintCaption: "So sánh chiếc núm bị nứt bên trái với chiếc núm mới bên phải.",
    hintAnim: "workflow_3step",
    videoSrc: "",
    youtubeSearch: "3d print replacement knob repair"
  },
  {
    id: 50,
    category: "Tự thiết kế 3D",
    difficulty: "Dễ",
    question: "Trên Tinkercad, muốn ghép nhanh một ngôi nhà đơn giản, em dùng hai khối nào?",
    options: [
      "Hai khối cầu to đặt cạnh nhau",
      "Khối nón úp ngược lên một khối cầu",
      "Khối hộp làm thân, khối mái làm nóc",
      "Khối trụ tròn lồng vào khối vòng xuyến"
    ],
    correctIndex: 2,
    explanation:
      "Thiết kế 3D cho người mới thường là ghép các khối cơ bản. Khối hộp đặt dưới, khối mái (hình lăng trụ tam giác) đặt lên trên là có ngay ngôi nhà.",
    example:
      "Giống như chơi xếp gỗ hồi nhỏ, chỉ khác là em kéo thả khối trên màn hình!",
    hintImage: "media/q50.svg",
    hintAlt: "Khối hộp màu xanh và khối lăng trụ tam giác màu cam ghép thành ngôi nhà",
    hintCaption: "Nhìn hai khối rời bên trái rồi xem hình ghép bên phải.",
    hintAnim: "tinkercad_cad",
    videoSrc: "",
    youtubeSearch: "tinkercad house tutorial for beginners"
  },
  {
    id: 51,
    category: "Tự thiết kế 3D",
    difficulty: "Dễ",
    question: "Khi thiết kế đồ vật để in 3D, người ta thường dùng đơn vị đo nào?",
    options: [
      "Ki-lô-mét (km)",
      "Mi-li-mét (mm)",
      "Ki-lô-gam (kg)",
      "Lít (l)"
    ],
    correctIndex: 1,
    explanation:
      "Đồ in 3D thường nhỏ và cần chính xác, nên các phần mềm thiết kế và cắt lớp hay dùng mi-li-mét.",
    example:
      "Trên thước kẻ của em, mỗi vạch nhỏ nhất chính là 1 mm!",
    hintImage: "media/q51.svg",
    hintAlt: "Thước kẻ đặt dưới một khối nhựa màu cam để đo chiều dài",
    hintCaption: "Quan sát các vạch chia nhỏ nhất trên cây thước.",
    hintAnim: "ruler_mm",
    videoSrc: "",
    youtubeSearch: "how to measure with calipers for 3d printing"
  },
  {
    id: 52,
    category: "Kích thước bàn in",
    difficulty: "Dễ",
    question: "Bàn in của máy là hình vuông, mỗi cạnh dài 22 cm. Vật nào dưới đây in vừa trong một lần?",
    options: [
      "Hộp bút dài 20 cm",
      "Thước dài 50 cm",
      "Cây chổi dài 1 m",
      "Mặt bàn học dài 1,2 m"
    ],
    correctIndex: 0,
    explanation:
      "Vật in phải nằm gọn trong bàn in. Hộp bút dài 20 cm ngắn hơn cạnh 22 cm nên vừa, còn các vật kia phải chia nhỏ rồi ghép lại.",
    example:
      "Giống như bánh pizza phải nhỏ hơn khay nướng thì mới cho vào lò được!",
    hintImage: "media/q52.svg",
    hintAlt: "Bàn in vuông cạnh 22 cm nhìn từ trên xuống",
    hintCaption: "Bàn in chỉ rộng 22 cm mỗi cạnh. Em so sánh với từng vật nhé!",
    hintAnim: "bed_fit",
    videoSrc: "",
    youtubeSearch: "3d printer build volume explained"
  },
  {
    id: 53,
    category: "Quan sát sản phẩm",
    difficulty: "Dễ",
    question: "Nhìn gần một món đồ in 3D, em thấy có nhiều đường vân ngang nhỏ xíu. Các đường đó là gì?",
    options: [
      "Vết xước do món đồ đã dùng lâu ngày",
      "Dấu nối giữa các lớp nhựa chồng nhau",
      "Dấu vân tay của người bấm máy in",
      "Dòng chữ ẩn của nhà sản xuất để lại"
    ],
    correctIndex: 1,
    explanation:
      "Máy in đắp từng lớp một, nên chỗ hai lớp gặp nhau để lại đường vân mờ. Lớp càng mỏng thì vân càng khó thấy.",
    example:
      "Giống như nhìn cạnh bên của một xấp giấy, em thấy rất nhiều đường kẻ ngang!",
    hintImage: "media/q53.svg",
    hintAlt: "Kính lúp soi vào thành chiếc cốc in 3D, thấy rõ các đường vân ngang",
    hintCaption: "Chiếc kính lúp đang phóng to thành cốc. Em thấy gì nào?",
    hintAnim: "layers",
    videoSrc: "",
    youtubeSearch: "3d print layer lines close up"
  },
  {
    id: 54,
    category: "Sáng tạo hằng ngày",
    difficulty: "Dễ",
    question: "So với mua móc khóa làm sẵn ngoài cửa hàng, tự in 3D móc khóa có điểm gì hay?",
    options: [
      "Móc khóa in ra có thể tự phát nhạc",
      "Móc khóa in ra thì không bao giờ bị mất",
      "Làm được mà không cần tới nhựa hay điện",
      "Tự chọn được tên, hình dáng và màu sắc"
    ],
    correctIndex: 3,
    explanation:
      "Chỉ cần sửa bản vẽ trên máy tính là mỗi chiếc móc khóa có thể mang một cái tên hoặc hình dáng khác nhau.",
    example:
      "Cả lớp có thể in 40 chiếc móc khóa, mỗi chiếc mang tên một bạn!",
    hintImage: "media/q54.svg",
    hintAlt: "Ba chiếc móc khóa in 3D khác màu, mỗi chiếc có hình và tên khác nhau",
    hintCaption: "Ba chiếc móc khóa này có giống hệt nhau không?",
    hintAnim: "desk_gadgets",
    videoSrc: "",
    youtubeSearch: "3d printed custom name keychain"
  },
  {
    id: 55,
    category: "Dụng cụ in 3D",
    difficulty: "Dễ",
    question: "Sản phẩm nhỏ dính chặt trên bàn in đã nguội. Thầy cô thường dùng dụng cụ nào để lấy ra nhẹ nhàng?",
    options: [
      "Dao gạt mỏng, lưỡi phẳng",
      "Chiếc búa sắt đầu tròn",
      "Cây bút chì gỗ vót nhọn",
      "Cục nam châm loại lớn"
    ],
    correctIndex: 0,
    explanation:
      "Lưỡi dao gạt mỏng luồn được vào khe giữa sản phẩm và bàn in rồi nâng nhẹ lên. Hãy để người lớn làm và luôn đẩy lưỡi dao ra xa tay.",
    example:
      "Giống như dùng xẻng lật để nhấc chiếc bánh rán ra khỏi chảo!",
    hintImage: "media/q55.svg",
    hintAlt: "Dụng cụ có cán cam và lưỡi thép mỏng đang luồn dưới một ngôi sao nhựa",
    hintCaption: "Để ý phần lưỡi mỏng đang luồn dưới sản phẩm.",
    hintAnim: "flex_plate",
    videoSrc: "",
    youtubeSearch: "how to remove 3d print from bed scraper"
  },
  {
    id: 56,
    category: "Màu sắc",
    difficulty: "Dễ",
    question: "Máy in 3D của lớp chỉ gắn được một cuộn nhựa. Muốn in con cá màu xanh, em làm thế nào?",
    options: [
      "Đổ mực nước màu xanh vào đầu phun",
      "Đổi hình nền máy tính sang màu xanh",
      "Lắp cuộn sợi nhựa màu xanh vào máy",
      "Chiếu đèn xanh vào máy khi đang in"
    ],
    correctIndex: 2,
    explanation:
      "Màu của sản phẩm chính là màu của sợi nhựa. Muốn đổi màu, em thay cuộn nhựa khác.",
    example:
      "Giống như muốn vẽ trời xanh thì phải cầm cây bút màu xanh!",
    hintImage: "media/q56.svg",
    hintAlt: "Cuộn nhựa màu xanh dương cạnh chú cá in 3D cùng màu",
    hintCaption: "So sánh màu của cuộn nhựa với màu của chú cá.",
    hintAnim: "multicolor_ams",
    videoSrc: "",
    youtubeSearch: "how to change filament color 3d printer"
  },
  {
    id: 57,
    category: "Mẹo in 3D",
    difficulty: "Dễ",
    question: "Vì sao nên đứng xem kỹ máy in 3D trong vài phút đầu tiên?",
    options: [
      "Vì sau vài phút máy sẽ tự động tắt điện",
      "Vì chỉ có lớp đầu tiên mới được in màu",
      "Vì lớp đầu bám chắc thì cả mẫu mới vững",
      "Vì máy cần có người đứng cạnh mới chạy"
    ],
    correctIndex: 2,
    explanation:
      "Lớp đầu tiên là nền móng. Nếu nó bị bong hoặc lệch, em có thể dừng máy sớm để khỏi phí nhựa và thời gian.",
    example:
      "Giống như xây nhà: móng có chắc thì các tầng trên mới không đổ!",
    hintImage: "media/q57.svg",
    hintAlt: "Lớp nhựa đầu tiên màu cam đang được vẽ phẳng trên bàn in, bên cạnh là đôi mắt quan sát",
    hintCaption: "Lớp nhựa sát bàn in đóng vai trò giống phần nào của ngôi nhà?",
    hintAnim: "spaghetti_fail",
    videoSrc: "",
    youtubeSearch: "3d printing perfect first layer"
  },
  {
    id: 58,
    category: "Ứng dụng đời thật",
    difficulty: "Dễ",
    question: "Kiến trúc sư thường dùng máy in 3D để làm việc gì?",
    options: [
      "In mô hình thu nhỏ của tòa nhà để xem trước",
      "In tiền giấy để mua vật liệu xây dựng",
      "Đo chiều cao của những tòa nhà đã xây xong",
      "Quét sơn tự động cho tường nhà mới xây"
    ],
    correctIndex: 0,
    explanation:
      "Mô hình thu nhỏ giúp khách hàng nhìn thấy ngôi nhà từ mọi phía trước khi xây thật, nên dễ góp ý và sửa sớm.",
    example:
      "Giống như ngắm thử mô hình trường mình đặt gọn trên bàn trước khi trường được xây!",
    hintImage: "media/q58.svg",
    hintAlt: "Mô hình tòa nhà thu nhỏ màu trắng cam đặt trên tấm bản vẽ",
    hintCaption: "Tòa nhà này nhỏ đến mức đặt vừa trên tấm bản vẽ.",
    hintAnim: "mini_factory",
    videoSrc: "",
    youtubeSearch: "3d printed architecture model"
  },
  {
    id: 59,
    category: "Làm đẹp sản phẩm",
    difficulty: "Dễ",
    question: "In xong, em muốn món đồ mịn hơn và nhiều màu hơn. Cách nào phù hợp nhất?",
    options: [
      "Cho vào nồi nước sôi luộc qua đêm",
      "Ném mạnh xuống sàn vài lần",
      "Để vào ngăn đá tủ lạnh một tuần",
      "Chà nhẹ bằng giấy nhám rồi tô sơn"
    ],
    correctIndex: 3,
    explanation:
      "Giấy nhám làm mòn bớt các đường vân lớp. Sau đó em tô màu acrylic hoặc sơn mô hình để món đồ đẹp như ngoài tiệm.",
    example:
      "Giống như bác thợ mộc chà nhám chiếc ghế gỗ rồi mới quét sơn!",
    hintImage: "media/q59.svg",
    hintAlt: "Miếng giấy nhám chà lên khối nhựa gồ ghề, bên cạnh là cọ và lọ màu",
    hintCaption: "Có hai dụng cụ trong hình: một để làm mịn, một để tô màu.",
    hintAnim: "sanding",
    videoSrc: "",
    youtubeSearch: "how to sand and paint 3d prints"
  },
  {
    id: 60,
    category: "Tự thiết kế 3D",
    difficulty: "Vừa sức",
    question: "Trên Tinkercad, em muốn khoét một lỗ tròn trên móc khóa để xỏ dây. Cách làm đúng là gì?",
    options: [
      "Tô một chấm tròn màu đen lên mặt chiếc móc khóa",
      "Đặt khối trụ chế độ 'Lỗ' xuyên qua rồi bấm Nhóm",
      "Xóa cả chiếc móc khóa đi rồi vẽ lại từ đầu",
      "Đặt khối cầu ngay bên cạnh móc khóa rồi lưu file"
    ],
    correctIndex: 1,
    explanation:
      "Trong Tinkercad, khối ở chế độ Lỗ sẽ 'ăn mất' phần nó đè lên khi em bấm Nhóm. Nhờ vậy ta khoét được lỗ, rãnh hay chữ chìm.",
    example:
      "Giống như dùng khuôn tròn ấn vào bột bánh quy, nhấc ra là có một lỗ tròn!",
    hintImage: "media/q60.svg",
    hintAlt: "Khối trụ kẻ sọc xuyên qua tấm móc khóa màu cam và kết quả là một lỗ tròn",
    hintCaption: "Khối trụ kẻ sọc đi xuyên qua móc khóa, rồi chỗ đó trở thành gì?",
    hintAnim: "hole_tool",
    videoSrc: "",
    youtubeSearch: "tinkercad hole tool group tutorial"
  },
  {
    id: 61,
    category: "Phần mềm",
    difficulty: "Vừa sức",
    question: "Phần mềm cắt lớp tạo ra một file gồm hàng nghìn dòng lệnh chỉ đường cho máy in. File đó gọi là gì?",
    options: [
      "JPEG",
      "MP3",
      "PowerPoint",
      "G-code"
    ],
    correctIndex: 3,
    explanation:
      "G-code là danh sách lệnh như: đi tới đâu, chạy nhanh bao nhiêu, đẩy bao nhiêu nhựa, nung nóng mấy độ. Máy in đọc và làm theo từng dòng.",
    example:
      "Giống như tờ hướng dẫn 'đi thẳng 5 bước, rẽ trái 2 bước' trong trò chơi tìm kho báu!",
    hintImage: "media/q61.svg",
    hintAlt: "Các dòng lệnh trên màn hình bên trái và đường đi tương ứng của đầu phun bên phải",
    hintCaption: "Mỗi dòng lệnh ở bên trái ứng với một đoạn đường ở bên phải.",
    hintAnim: "gcode_path",
    videoSrc: "",
    youtubeSearch: "what is gcode 3d printing explained"
  },
  {
    id: 62,
    category: "Bí mật bên trong",
    difficulty: "Vừa sức",
    question: "Trong phần mềm cắt lớp, em chỉnh độ đặc ruột (Infill) là 20%. Con số đó nghĩa là gì?",
    options: [
      "Máy chỉ chạy bằng 20% tốc độ bình thường",
      "Sản phẩm bị thu nhỏ còn 20% kích thước",
      "Khoảng 20% phần ruột được lấp bằng nhựa",
      "Sản phẩm đã in xong được 20% số lớp"
    ],
    correctIndex: 2,
    explanation:
      "Infill 0% là rỗng hoàn toàn, 100% là đặc kín. Đồ trang trí thường chỉ cần khoảng 10–20% là đủ cứng.",
    example:
      "Giống như tổ ong: toàn vách mỏng và khoảng trống mà vẫn rất chắc!",
    hintImage: "media/q62.svg",
    hintAlt: "Ba khối vuông có ruột lưới thưa, vừa và đặc dần",
    hintCaption: "Ba khối này có vỏ giống nhau, chỉ khác ở phần ruột bên trong.",
    hintAnim: "infill_percent",
    videoSrc: "",
    youtubeSearch: "infill percentage explained 3d printing"
  },
  {
    id: 63,
    category: "Độ bền",
    difficulty: "Vừa sức",
    question: "Em in móc treo ba lô và muốn nó chịu lực tốt hơn. Nên chỉnh gì trong phần mềm cắt lớp?",
    options: [
      "Giảm độ đặc ruột về mức 0% cho nhẹ",
      "Tăng số lớp vỏ (thành) và độ đặc ruột",
      "Đổi sang cuộn nhựa có màu đậm hơn",
      "Tăng tốc độ in lên mức cao nhất"
    ],
    correctIndex: 1,
    explanation:
      "Lớp vỏ dày và ruột đặc hơn giúp vật chịu lực tốt hơn. Đổi lại máy in lâu hơn và tốn nhựa hơn.",
    example:
      "Giống như chiếc hộp bìa cứng hai lớp luôn khó bẹp hơn hộp bìa mỏng một lớp!",
    hintImage: "media/q63.svg",
    hintAlt: "Hai chiếc móc treo cắt ngang, một chiếc vỏ mỏng ruột thưa và một chiếc vỏ dày ruột đặc",
    hintCaption: "So sánh độ dày của vỏ và ruột ở hai chiếc móc.",
    hintAnim: "infill_percent",
    videoSrc: "",
    youtubeSearch: "stronger 3d prints walls vs infill"
  },
  {
    id: 64,
    category: "Cấu tạo máy",
    difficulty: "Vừa sức",
    question: "Bộ phận có bánh răng kẹp lấy sợi nhựa rồi đẩy đều xuống đầu phun gọi là gì?",
    options: [
      "Bộ đùn (Extruder)",
      "Quạt tản nhiệt",
      "Bàn in",
      "Công tắc hành trình"
    ],
    correctIndex: 0,
    explanation:
      "Bánh răng của bộ đùn cắn nhẹ vào sợi nhựa và quay từng chút, nhờ đó lượng nhựa chảy ra luôn vừa đủ.",
    example:
      "Giống như hai ngón tay em bóp đều tuýp kem đánh răng để kem ra liên tục!",
    hintImage: "media/q64.svg",
    hintAlt: "Hai bánh răng kẹp sợi nhựa màu cam và đẩy xuống dưới",
    hintCaption: "Hai bánh răng đang làm gì với sợi nhựa màu cam?",
    hintAnim: "extruder_gear",
    videoSrc: "",
    youtubeSearch: "3d printer extruder gears how it works"
  },
  {
    id: 65,
    category: "Cấu tạo máy",
    difficulty: "Vừa sức",
    question: "Loại động cơ nào giúp máy in 3D di chuyển chính xác từng bước nhỏ?",
    options: [
      "Động cơ xăng",
      "Động cơ bước",
      "Động cơ hơi nước",
      "Động cơ phản lực"
    ],
    correctIndex: 1,
    explanation:
      "Động cơ bước quay theo từng nấc rất nhỏ, thường là 200 nấc cho một vòng. Nhờ vậy máy biết chính xác đầu phun đang ở đâu.",
    example:
      "Giống như kim giây đồng hồ nhích từng nấc, chứ không quay vù vù như cánh quạt!",
    hintImage: "media/q65.svg",
    hintAlt: "Động cơ hình vuông có trục bánh răng kéo dây đai, quanh trục có các vạch chia nấc",
    hintCaption: "Để ý các vạch chia quanh trục: động cơ quay từng nấc một.",
    hintAnim: "belt_drive",
    videoSrc: "",
    youtubeSearch: "stepper motor how it works 3d printer"
  },
  {
    id: 66,
    category: "Cấu tạo máy",
    difficulty: "Vừa sức",
    question: "Ở đầu phun có một cảm biến nhiệt nhỏ xíu. Nhiệm vụ của nó là gì?",
    options: [
      "Đếm xem máy đã in được bao nhiêu lớp",
      "Báo cho máy biết cuộn nhựa màu gì",
      "Cân xem sản phẩm nặng bao nhiêu",
      "Đo nhiệt độ để máy giữ đúng mức đã cài"
    ],
    correctIndex: 3,
    explanation:
      "Cảm biến liên tục báo nhiệt độ. Thấy nguội thì máy tăng nhiệt, thấy nóng quá thì giảm bớt, nên nhựa luôn chảy đều.",
    example:
      "Giống như tủ lạnh hoặc nồi cơm điện tự biết lúc nào cần bật, lúc nào cần ngắt!",
    hintImage: "media/q66.svg",
    hintAlt: "Đầu phun gắn cảm biến nối với đồng hồ nhiệt độ",
    hintCaption: "Dây cảm biến từ đầu phun nối tới chiếc đồng hồ gì?",
    hintAnim: "thermo_sensor",
    videoSrc: "",
    youtubeSearch: "3d printer thermistor explained"
  },
  {
    id: 67,
    category: "Lỗi hay gặp",
    difficulty: "Vừa sức",
    question: "Dấu hiệu nào cho thấy đầu phun của máy in 3D đang bị tắc?",
    options: [
      "Nhựa ra rất ít hoặc đứt quãng khi đang in",
      "Nhựa chảy ra nhanh và nhiều gấp đôi",
      "Bàn in tự nâng lên cao hơn mức bình thường",
      "Sản phẩm in ra bóng và mịn hơn mọi khi"
    ],
    correctIndex: 0,
    explanation:
      "Bụi hoặc nhựa cháy khét có thể kẹt trong lỗ phun chỉ rộng 0,4 mm. Khi đó cần nhờ thầy cô thông hoặc thay đầu phun.",
    example:
      "Giống như ống hút trà sữa bị viên trân châu to chặn lại, hút mãi mà không ra!",
    hintImage: "media/q67.svg",
    hintAlt: "Đầu phun có cục cặn màu đen kẹt bên trong, đường nhựa in ra bị đứt quãng",
    hintCaption: "Nhìn vệt nhựa trên bàn in: nó liền mạch hay đứt đoạn?",
    hintAnim: "nozzle_clog",
    videoSrc: "",
    youtubeSearch: "3d printer clogged nozzle symptoms fix"
  },
  {
    id: 68,
    category: "Lỗi hay gặp",
    difficulty: "Vừa sức",
    question: "In xong hai tòa tháp cạnh nhau, em thấy giữa chúng có nhiều sợi nhựa mảnh như mạng nhện. Vì sao?",
    options: [
      "Bàn in được lau quá sạch trước khi in",
      "Có một con nhện nhỏ làm tổ trong máy in",
      "Nhựa rỉ ra khi đầu phun đi qua khoảng trống",
      "Hai tòa tháp được in với chiều cao quá thấp"
    ],
    correctIndex: 2,
    explanation:
      "Lỗi này gọi là 'kéo tơ' (Stringing). Nhựa trong đầu phun còn nóng nên rỉ ra thành sợi khi di chuyển giữa hai chỗ.",
    example:
      "Giống như khi em nhấc miếng pizza lên, phô mai nóng kéo thành sợi dài!",
    hintImage: "media/q68.svg",
    hintAlt: "Hai tòa tháp màu cam với nhiều sợi tơ nhựa mảnh vắt ngang ở giữa",
    hintCaption: "Các sợi tơ nằm đúng đoạn đường đầu phun bay qua lại.",
    hintAnim: "stringing",
    videoSrc: "",
    youtubeSearch: "3d print stringing problem explained"
  },
  {
    id: 69,
    category: "Lỗi hay gặp",
    difficulty: "Vừa sức",
    question: "Đang in dở, phần trên của mẫu bỗng lệch hẳn sang một bên so với phần dưới. Nguyên nhân nào hay gặp nhất?",
    options: [
      "Cuộn nhựa đang dùng có màu quá nhạt",
      "Mẫu in có quá nhiều góc được bo tròn",
      "Dây đai lỏng hoặc đầu phun va vào mẫu",
      "Quạt làm mát chạy êm hơn bình thường"
    ],
    correctIndex: 2,
    explanation:
      "Lỗi này gọi là 'lệch lớp' (Layer shift). Khi dây đai trượt răng hoặc đầu phun bị va, máy vẽ tiếp ở vị trí sai mà không hề biết.",
    example:
      "Giống như đang viết thì bạn bên cạnh huých tay, nửa sau dòng chữ bị lệch đi!",
    hintImage: "media/q69.svg",
    hintAlt: "Tòa tháp in 3D có nửa trên lệch hẳn sang phải so với nửa dưới",
    hintCaption: "Phần trên của tòa tháp không còn nằm thẳng với phần dưới.",
    hintAnim: "layer_shift",
    videoSrc: "",
    youtubeSearch: "3d print layer shift causes"
  },
  {
    id: 70,
    category: "Vật liệu",
    difficulty: "Vừa sức",
    question: "Vì sao không nên để món đồ in bằng nhựa PLA trong ô tô đỗ ngoài nắng trưa hè?",
    options: [
      "Vì PLA mềm ở khoảng 60°C nên dễ bị cong",
      "Vì PLA gặp ánh nắng sẽ tan thành nước",
      "Vì PLA gặp nóng sẽ cứng lại và nặng hơn",
      "Vì PLA sẽ hút hết hơi mát ở trong xe"
    ],
    correctIndex: 0,
    explanation:
      "Trong ô tô đóng kín phơi nắng, nhiệt độ có thể lên rất cao. PLA bắt đầu mềm ở khoảng 60°C nên dễ bị méo.",
    example:
      "Giống như thanh sô-cô-la để quên trong cặp ngày nắng, lấy ra đã cong queo!",
    hintImage: "media/q70.svg",
    hintAlt: "Chiếc ô tô dưới mặt trời gay gắt và món đồ nhựa bị cong mềm trên bảng điều khiển",
    hintCaption: "Mặt trời làm bên trong xe nóng lên. Chuyện gì xảy ra với món đồ màu cam?",
    hintAnim: "heat_bend",
    videoSrc: "",
    youtubeSearch: "PLA melting in hot car 3d print"
  },
  {
    id: 71,
    category: "Vật liệu",
    difficulty: "Vừa sức",
    question: "Nhựa ABS (loại dùng làm viên gạch LEGO) có ưu điểm gì so với nhựa PLA?",
    options: [
      "Dễ in hơn và không có mùi",
      "Làm từ tinh bột ngô nên ăn được",
      "Hòa tan nhanh trong nước lạnh",
      "Chịu nóng và chịu va đập tốt hơn"
    ],
    correctIndex: 3,
    explanation:
      "ABS bền và chịu nhiệt tốt hơn PLA, nhưng khó in hơn vì dễ cong vênh và có mùi khi nung nóng, nên cần chỗ thoáng khí.",
    example:
      "Viên gạch LEGO bị giẫm lên bao nhiêu lần mà vẫn lắp khít là nhờ nhựa ABS đó!",
    hintImage: "media/q71.svg",
    hintAlt: "Viên gạch đồ chơi màu đỏ làm bằng ABS cạnh búa cao su và nhiệt kế",
    hintCaption: "Viên gạch đồ chơi này rơi hoài mà vẫn chưa vỡ!",
    hintAnim: "brick_drop",
    videoSrc: "",
    youtubeSearch: "PLA vs ABS strength test"
  },
  {
    id: 72,
    category: "Toán & In 3D",
    difficulty: "Vừa sức",
    question: "Một mô hình cao 20 mm, mỗi lớp nhựa dày 0,2 mm. Máy cần in bao nhiêu lớp?",
    options: [
      "40 lớp",
      "100 lớp",
      "10 lớp",
      "200 lớp"
    ],
    correctIndex: 1,
    explanation:
      "Lấy chiều cao chia cho độ dày mỗi lớp: 20 : 0,2 = 100 lớp.",
    example:
      "Cứ 1 mm cần 5 lớp, vậy 20 mm cần 20 × 5 = 100 lớp!",
    hintImage: "media/q72.svg",
    hintAlt: "Khối nhựa cao 20 mm với hình phóng to một lớp dày 0,2 mm",
    hintCaption: "Chiều cao cả khối là 20 mm, một lớp dày 0,2 mm. Em làm phép chia nhé!",
    hintAnim: "layer_count",
    videoSrc: "",
    youtubeSearch: "3d printing layer height explained"
  },
  {
    id: 73,
    category: "Toán & In 3D",
    difficulty: "Vừa sức",
    question: "Mỗi chiếc móc khóa cần 10 g nhựa. Một cuộn nhựa 1 kg in được tối đa bao nhiêu chiếc (coi như không hao hụt)?",
    options: [
      "10 chiếc",
      "50 chiếc",
      "1000 chiếc",
      "100 chiếc"
    ],
    correctIndex: 3,
    explanation:
      "1 kg = 1000 g. Lấy 1000 : 10 = 100 chiếc. Trên thực tế sẽ ít hơn một chút vì có nhựa thừa và mẫu in lỗi.",
    example:
      "Một cuộn nhựa đủ cho hơn 2 lớp học, mỗi bạn một chiếc móc khóa!",
    hintImage: "media/q73.svg",
    hintAlt: "Cuộn nhựa ghi 1 kg và chiếc móc khóa ghi 10 g",
    hintCaption: "Nhớ đổi 1 kg ra gam trước khi chia.",
    hintAnim: "weigh_math",
    videoSrc: "",
    youtubeSearch: "how many prints from 1kg filament"
  },
  {
    id: 74,
    category: "Toán & In 3D",
    difficulty: "Vừa sức",
    question: "Một tòa tháp thật cao 100 m. Em in mô hình theo tỉ lệ 1 : 1000 thì mô hình cao bao nhiêu?",
    options: [
      "1 cm",
      "50 cm",
      "10 cm",
      "1 m"
    ],
    correctIndex: 2,
    explanation:
      "Đổi 100 m = 10 000 cm, rồi chia cho 1000 được 10 cm.",
    example:
      "Giống như tỉ lệ bản đồ trong môn Địa lý: vật thật được thu nhỏ đi 1000 lần!",
    hintImage: "media/q74.svg",
    hintAlt: "Tòa tháp thật cao 100 m bên trái và mô hình thu nhỏ có dấu hỏi bên phải",
    hintCaption: "Đổi mét ra xăng-ti-mét trước, rồi chia cho 1000.",
    hintAnim: "scale_ratio",
    videoSrc: "",
    youtubeSearch: "scale model 3d printing explained"
  },
  {
    id: 75,
    category: "Tự thiết kế 3D",
    difficulty: "Vừa sức",
    question: "Em thiết kế một chiếc hộp có nắp đậy. Giữa nắp và hộp nên chừa khe hở khoảng bao nhiêu để đậy vừa khít?",
    options: [
      "Không chừa khe nào, bằng nhau tuyệt đối",
      "Khoảng 0,2 – 0,4 mm",
      "Khoảng 5 – 10 mm",
      "Khoảng 2 – 3 cm"
    ],
    correctIndex: 1,
    explanation:
      "Nhựa in ra thường hơi phình hơn bản vẽ một chút. Nếu vẽ bằng nhau tuyệt đối thì nắp sẽ kẹt, còn chừa quá rộng thì nắp lỏng lẻo.",
    example:
      "Giống như mua giày: phải rộng hơn bàn chân một chút xíu mới xỏ vào được!",
    hintImage: "media/q75.svg",
    hintAlt: "Hình cắt ngang nắp hộp màu xanh đậy lên thân hộp màu cam với khe hở nhỏ",
    hintCaption: "Khe hở giữa phần xanh và phần cam rất nhỏ, nhưng không phải bằng 0.",
    hintAnim: "fit_gap",
    videoSrc: "",
    youtubeSearch: "3d printing tolerance clearance lid box"
  },
  {
    id: 76,
    category: "Mẹo in 3D",
    difficulty: "Vừa sức",
    question: "Khi in mô hình kim tự tháp, em nên đặt nó thế nào trên bàn in?",
    options: [
      "Đáy vuông rộng nằm úp xuống bàn in",
      "Đỉnh nhọn chúc thẳng xuống bàn in",
      "Đứng nghiêng tựa trên một cạnh đáy",
      "Treo lơ lửng cách bàn in khoảng 1 cm"
    ],
    correctIndex: 0,
    explanation:
      "Đặt mặt phẳng rộng nhất xuống dưới giúp mẫu bám chắc và không cần cột chống đỡ, vừa đẹp vừa tiết kiệm nhựa.",
    example:
      "Em thử dựng chiếc nón lá bằng chóp nhọn xem, nó đổ ngay!",
    hintImage: "media/q76.svg",
    hintAlt: "Kim tự tháp đặt úp đáy xuống bàn in và một kim tự tháp khác chúc đỉnh xuống",
    hintCaption: "Hình nào đứng vững hơn trên bàn in?",
    hintAnim: "orient_pyramid",
    videoSrc: "",
    youtubeSearch: "best orientation for 3d printing"
  },
  {
    id: 77,
    category: "3 Trục X · Y · Z",
    difficulty: "Vừa sức",
    question: "Ở loại máy in 3D có đầu phun chạy trái – phải và bàn in chạy tới – lui, bàn in di chuyển theo trục nào?",
    options: [
      "Trục X",
      "Trục Y",
      "Trục Z",
      "Cả ba trục cùng lúc"
    ],
    correctIndex: 1,
    explanation:
      "Ở loại máy này, đầu phun chạy trái – phải theo trục X, bàn in chạy tới – lui theo trục Y, còn trục Z là lên – xuống.",
    example:
      "Giống như vẽ trên tờ giấy: tay em đưa bút sang ngang, còn tay kia kéo tờ giấy tới lui!",
    hintImage: "media/q77.svg",
    hintAlt: "Bàn in có mũi tên tới lui, đầu phun có mũi tên trái phải ghi chữ X",
    hintCaption: "Trái – phải đã là trục X, lên – xuống là trục Z. Vậy còn tới – lui?",
    hintAnim: "bed_slinger",
    videoSrc: "",
    youtubeSearch: "bed slinger 3d printer xyz axis explained"
  },
  {
    id: 78,
    category: "Mẹo in 3D",
    difficulty: "Vừa sức",
    question: "Trước khi in, nên lau bàn in bằng gì để lớp nhựa đầu tiên bám tốt?",
    options: [
      "Khăn thấm dầu ăn",
      "Kem dưỡng da tay",
      "Giấy vụn dính keo sữa",
      "Khăn sạch thấm cồn"
    ],
    correctIndex: 3,
    explanation:
      "Dấu vân tay để lại dầu trên bàn in làm nhựa khó bám. Cồn (loại IPA) lau sạch dầu và bay hơi rất nhanh.",
    example:
      "Giống như phải lau khô, sạch bụi ở tường thì miếng dán mới dính chắc được!",
    hintImage: "media/q78.svg",
    hintAlt: "Bàn tay cầm khăn trắng lau bàn in, bên cạnh là chai xịt trong suốt",
    hintCaption: "Các vết dầu tay trên bàn in cần được lau sạch.",
    hintAnim: "wipe_bed",
    videoSrc: "",
    youtubeSearch: "clean 3d printer bed isopropyl alcohol"
  },
  {
    id: 79,
    category: "Chuẩn bị máy",
    difficulty: "Vừa sức",
    question: "Việc 'cân bàn in' trước khi in nhằm mục đích gì?",
    options: [
      "Để đầu phun cách mặt bàn đều ở mọi chỗ",
      "Để biết sản phẩm in ra nặng bao nhiêu gam",
      "Để hai bên chân máy in nặng bằng nhau",
      "Để bàn in nóng lên nhanh hơn khi bật máy"
    ],
    correctIndex: 0,
    explanation:
      "Nếu bàn in bị nghiêng, một góc nhựa sẽ bị ép quá sát còn góc kia lại hở. Nhiều máy đời mới tự dò và cân bàn được.",
    example:
      "Giống như kê chiếc bàn học cho khỏi bập bênh, viết chữ mới đều!",
    hintImage: "media/q79.svg",
    hintAlt: "Bàn in bị nghiêng có khe hở hai bên khác nhau, bên cạnh là bàn in đã cân đều",
    hintCaption: "So sánh khe hở ở hai đầu bàn in trong mỗi hình.",
    hintAnim: "bed_level",
    videoSrc: "",
    youtubeSearch: "3d printer bed leveling explained"
  },
  {
    id: 80,
    category: "Ứng dụng đời thật",
    difficulty: "Vừa sức",
    question: "Vì sao các phi hành gia mang máy in 3D lên Trạm Vũ trụ Quốc tế (ISS)?",
    options: [
      "Để in thêm không khí cho phi hành gia thở",
      "Để in giấy ghi chép công việc hằng ngày",
      "Để tự in dụng cụ, khỏi chờ chở từ Trái Đất",
      "Để sưởi ấm cho toàn bộ trạm vũ trụ"
    ],
    correctIndex: 2,
    explanation:
      "Chở đồ lên vũ trụ rất tốn kém và phải chờ lâu. Năm 2014, trạm ISS đã in được một chiếc cờ lê từ file gửi lên từ Trái Đất.",
    example:
      "Giống như thầy cô gửi file bài tập qua mạng, em tự in ra ở nhà chứ không cần chờ bưu điện!",
    hintImage: "media/q80.svg",
    hintAlt: "Trạm vũ trụ bay trên Trái Đất và chiếc cờ lê màu cam in 3D lơ lửng",
    hintCaption: "Từ Trái Đất chỉ gửi lên một file, còn chiếc cờ lê được tạo ra ở đâu?",
    hintAnim: "space_iss",
    videoSrc: "",
    youtubeSearch: "3d printer international space station wrench"
  },
  {
    id: 81,
    category: "Bản quyền số",
    difficulty: "Vừa sức",
    question: "Em tải mô hình 3D của người khác trên mạng về in để dự triển lãm ở trường. Việc nào là đúng?",
    options: [
      "Nói với mọi người là do em tự thiết kế",
      "Xóa tên tác giả rồi đăng lại lên mạng",
      "Đọc quy định sử dụng và ghi tên tác giả",
      "In ra bán thật nhiều mà không cần hỏi"
    ],
    correctIndex: 2,
    explanation:
      "Mỗi mô hình trên mạng thường có giấy phép: có loại cho dùng tự do, có loại cấm bán. Ghi tên tác giả là cách tôn trọng công sức của họ.",
    example:
      "Giống như khi trích một bài thơ vào bài văn, em phải ghi tên nhà thơ!",
    hintImage: "media/q81.svg",
    hintAlt: "Trang tải mô hình 3D có tên tác giả và biểu tượng giấy phép được khoanh tròn",
    hintCaption: "Trên trang tải mô hình, em nên để ý phần nào?",
    hintAnim: "license_card",
    videoSrc: "",
    youtubeSearch: "creative commons license 3d models explained"
  },
  {
    id: 82,
    category: "Sống xanh 3D",
    difficulty: "Vừa sức",
    question: "So với cách đục đẽo từ một khối đặc, cách làm của máy in 3D có lợi gì về vật liệu?",
    options: [
      "Ít vụn thừa hơn vì chỉ đắp vào chỗ cần",
      "Không bao giờ tạo ra một chút rác nào",
      "Sản phẩm làm ra luôn cứng hơn cả thép",
      "Dùng được mọi loại rác để làm nguyên liệu"
    ],
    correctIndex: 0,
    explanation:
      "Đục đẽo là bỏ bớt vật liệu, còn in 3D là đắp thêm vật liệu. Tuy vậy in 3D vẫn có nhựa thừa từ cột chống và mẫu lỗi.",
    example:
      "Giống như nặn tượng đất sét từng chút một, thay vì mua tảng đá to rồi đục bỏ gần hết!",
    hintImage: "media/q82.svg",
    hintAlt: "Bên trái là khối gỗ bị đục với nhiều vụn, bên phải là sản phẩm được đắp từng lớp",
    hintCaption: "Đếm thử vụn thừa ở hai bên xem bên nào nhiều hơn.",
    hintAnim: "add_vs_cut",
    videoSrc: "",
    youtubeSearch: "additive vs subtractive manufacturing for kids"
  },
  {
    id: 83,
    category: "Lịch sử in 3D",
    difficulty: "Thử thách",
    question: "Ai được cấp bằng sáng chế công nghệ in 3D bằng nhựa lỏng (SLA) năm 1986 và lập ra công ty in 3D đầu tiên?",
    options: [
      "Thomas Edison",
      "Steve Jobs",
      "Alexander Graham Bell",
      "Chuck Hull"
    ],
    correctIndex: 3,
    explanation:
      "Kỹ sư người Mỹ Chuck Hull dùng tia cực tím làm cứng từng lớp nhựa lỏng. Ông cũng góp phần tạo ra định dạng file .STL mà ta dùng đến ngày nay.",
    example:
      "Công nghệ in 3D ra đời từ những năm 1980, tức là có thể còn nhiều tuổi hơn ba mẹ em!",
    hintImage: "media/q83.svg",
    hintAlt: "Dòng thời gian với chiếc máy in 3D cổ dùng nhựa lỏng năm 1986",
    hintCaption: "Ông là một kỹ sư người Mỹ. Ba người còn lại nổi tiếng với bóng đèn, máy tính và điện thoại.",
    hintAnim: "resin_uv",
    videoSrc: "",
    youtubeSearch: "Chuck Hull inventor of 3d printing"
  },
  {
    id: 84,
    category: "Công nghệ in",
    difficulty: "Thử thách",
    question: "Máy in 3D trong trường học thường nung chảy sợi nhựa rồi đùn ra từng lớp. Công nghệ này viết tắt là gì?",
    options: [
      "SLA",
      "FDM",
      "SLS",
      "CNC"
    ],
    correctIndex: 1,
    explanation:
      "FDM (còn gọi là FFF) là đắp lớp bằng sợi nhựa nóng chảy. SLA dùng nhựa lỏng, SLS dùng bột, còn CNC là máy cắt gọt chứ không phải in 3D.",
    example:
      "Cứ thấy máy có cuộn sợi nhựa và đầu phun nóng thì gần như chắc chắn đó là máy FDM!",
    hintImage: "media/q84.svg",
    hintAlt: "Bốn biểu tượng: sợi nhựa và đầu phun, bể nhựa lỏng, bột với tia laser, dao phay",
    hintCaption: "Hình được khoanh có cuộn sợi và đầu phun nóng.",
    hintAnim: "glue_nozzle",
    videoSrc: "",
    youtubeSearch: "FDM vs SLA vs SLS 3d printing explained"
  },
  {
    id: 85,
    category: "Công nghệ in",
    difficulty: "Thử thách",
    question: "Công nghệ in 3D SLS tạo ra đồ vật bằng cách nào?",
    options: [
      "Đùn sợi nhựa nóng chảy qua một đầu phun nhỏ",
      "Chiếu tia cực tím làm cứng lớp nhựa lỏng",
      "Dùng dao quay gọt bớt một khối nhựa đặc",
      "Dùng tia laser làm dính các hạt bột từng lớp"
    ],
    correctIndex: 3,
    explanation:
      "Máy SLS trải một lớp bột mỏng, laser nung cho các hạt dính vào nhau, rồi lại trải lớp bột mới. Bột xung quanh tự đỡ vật nên thường không cần cột chống.",
    example:
      "Giống như vẽ bằng keo lên đĩa kim tuyến: chỗ nào có keo thì hạt dính lại, chỗ khác vẫn rời!",
    hintImage: "media/q85.svg",
    hintAlt: "Tia laser đỏ chiếu xuống mặt bột trắng, vẽ thành hình ngôi sao",
    hintCaption: "Vật liệu trong khay ở dạng hạt mịn và có một tia sáng đỏ chiếu xuống.",
    hintAnim: "sls_laser",
    videoSrc: "",
    youtubeSearch: "SLS 3d printing laser powder explained"
  },
  {
    id: 86,
    category: "Mẹo in 3D",
    difficulty: "Thử thách",
    question: "Phần nhô ra của mẫu in nghiêng quá khoảng bao nhiêu độ so với phương thẳng đứng thì thường cần cột chống đỡ?",
    options: [
      "Khoảng 5°",
      "Khoảng 15°",
      "Khoảng 45°",
      "Khoảng 85°"
    ],
    correctIndex: 2,
    explanation:
      "Khi nghiêng tới khoảng 45°, mỗi lớp mới vẫn còn tựa được một phần lên lớp dưới. Nghiêng hơn nữa thì nhựa bị hẫng và võng xuống.",
    example:
      "Chữ Y có hai nhánh nghiêng vừa phải nên dễ in, còn chữ T có hai cánh nằm ngang thì cần cột chống!",
    hintImage: "media/q86.svg",
    hintAlt: "Ba thanh nhựa nghiêng dần ra ngoài kèm thước đo góc",
    hintCaption: "Góc cần tìm bằng đúng một nửa góc vuông.",
    hintAnim: "overhang_angle",
    videoSrc: "",
    youtubeSearch: "45 degree rule 3d printing overhang"
  },
  {
    id: 87,
    category: "Mẹo in 3D",
    difficulty: "Thử thách",
    question: "Tính năng 'rút sợi' (Retraction) giúp giảm lỗi kéo tơ bằng cách nào?",
    options: [
      "Tăng nhiệt độ đầu phun lên thật cao khi đổi chỗ",
      "Kéo ngược sợi nhựa lên một chút khi đổi chỗ",
      "Hạ thấp bàn in xuống sau mỗi lớp nhựa",
      "Cuộn lại toàn bộ sợi nhựa sau khi in xong"
    ],
    correctIndex: 1,
    explanation:
      "Kéo ngược sợi nhựa làm giảm sức ép trong đầu phun, nên nhựa không rỉ ra trên đường đi. Tới chỗ mới, máy lại đẩy sợi xuống và in tiếp.",
    example:
      "Giống như em hút nhẹ ống hút trước khi nhấc ra khỏi cốc để nước không nhỏ xuống bàn!",
    hintImage: "media/q87.svg",
    hintAlt: "Đầu phun có mũi tên hướng lên khi di chuyển giữa hai tòa tháp sạch sẽ",
    hintCaption: "Để ý hướng mũi tên của sợi nhựa lúc đầu phun bay qua khoảng trống.",
    hintAnim: "retraction",
    videoSrc: "",
    youtubeSearch: "3d printer retraction explained"
  },
  {
    id: 88,
    category: "Toán & In 3D",
    difficulty: "Thử thách",
    question: "Em phóng to một khối lập phương in đặc lên gấp 2 lần ở cả ba chiều. Lượng nhựa cần dùng tăng lên mấy lần?",
    options: [
      "8 lần",
      "2 lần",
      "4 lần",
      "6 lần"
    ],
    correctIndex: 0,
    explanation:
      "Thể tích bằng dài × rộng × cao. Mỗi chiều gấp 2 thì thể tích gấp 2 × 2 × 2 = 8 lần.",
    example:
      "Muốn xếp khối rubik to gấp đôi mỗi cạnh, em cần tới 8 khối nhỏ!",
    hintImage: "media/q88.svg",
    hintAlt: "Một khối lập phương nhỏ cạnh khối lập phương to gấp đôi mỗi cạnh",
    hintCaption: "Thử đếm xem cần bao nhiêu khối nhỏ để xếp thành khối to, nhớ cả các khối bị che khuất.",
    hintAnim: "cube_scale",
    videoSrc: "",
    youtubeSearch: "volume scaling cube doubled"
  },
  {
    id: 89,
    category: "Độ bền",
    difficulty: "Thử thách",
    question: "Một chiếc móc in bằng máy FDM khi bị kéo mạnh thường dễ gãy nhất ở đâu?",
    options: [
      "Ở giữa một sợi nhựa liền mạch",
      "Ở chỗ nối giữa hai lớp nhựa",
      "Ở chỗ có màu đậm nhất",
      "Ở mọi chỗ đều bền như nhau"
    ],
    correctIndex: 1,
    explanation:
      "Nhựa trong cùng một lớp rất chắc, nhưng chỗ hai lớp dính vào nhau thì yếu hơn. Vì vậy nên xoay mẫu để lực kéo không tách các lớp ra.",
    example:
      "Giống như thanh gỗ: chẻ dọc theo thớ thì dễ, chặt ngang thớ thì khó hơn nhiều!",
    hintImage: "media/q89.svg",
    hintAlt: "Hai chiếc móc: một chiếc bị tách theo đường lớp, một chiếc in nằm nên còn nguyên",
    hintCaption: "Vết nứt chạy theo hướng nào so với các đường vân lớp?",
    hintAnim: "layer_split",
    videoSrc: "",
    youtubeSearch: "3d print layer adhesion strength orientation"
  },
  {
    id: 90,
    category: "Cấu tạo máy",
    difficulty: "Thử thách",
    question: "Có hai kiểu đẩy sợi nhựa: Direct Drive và Bowden. Kiểu Bowden có đặc điểm gì?",
    options: [
      "Bộ đùn gắn ngay sát phía trên đầu phun",
      "Đầu phun không cần nung nóng sợi nhựa",
      "Máy dùng nhựa lỏng thay cho sợi nhựa",
      "Bộ đùn đặt xa, đẩy sợi qua một ống dài"
    ],
    correctIndex: 3,
    explanation:
      "Bowden giúp đầu phun nhẹ và chạy nhanh. Direct Drive có bộ đùn nằm ngay trên đầu phun nên in nhựa dẻo TPU dễ hơn.",
    example:
      "Đẩy sợi mì mềm qua một ống dài sẽ khó hơn đẩy qua ống ngắn, nên nhựa dẻo hợp với Direct Drive!",
    hintImage: "media/q90.svg",
    hintAlt: "Bộ đùn gắn trên khung máy nối với đầu phun bằng một ống trắng cong dài",
    hintCaption: "Ống trắng dài nối hai bộ phận nào với nhau?",
    hintAnim: "bowden_tube",
    videoSrc: "",
    youtubeSearch: "bowden vs direct drive extruder explained"
  },
  {
    id: 91,
    category: "Toán & In 3D",
    difficulty: "Thử thách",
    question: "Đầu phun chạy với tốc độ 60 mm/giây. Nó cần bao lâu để vẽ một đường thẳng dài 30 cm?",
    options: [
      "5 giây",
      "2 giây",
      "0,5 giây",
      "50 giây"
    ],
    correctIndex: 0,
    explanation:
      "Đổi 30 cm = 300 mm. Thời gian = quãng đường : vận tốc = 300 : 60 = 5 giây.",
    example:
      "Đây chính là công thức t = s : v trong môn Khoa học tự nhiên!",
    hintImage: "media/q91.svg",
    hintAlt: "Đầu phun bắt đầu vẽ một đường thẳng dài 30 cm, bên trên ghi 60 mm mỗi giây",
    hintCaption: "Nhớ đổi 30 cm ra mi-li-mét trước khi tính nhé!",
    hintAnim: "speed_line",
    videoSrc: "",
    youtubeSearch: "3d printer print speed mm/s explained"
  },
  {
    id: 92,
    category: "Vật liệu",
    difficulty: "Thử thách",
    question: "Nhựa PLA thường in ở khoảng 190–220°C. Còn nhựa PETG thường cần đầu phun nóng khoảng bao nhiêu?",
    options: [
      "Khoảng 60 – 80°C",
      "Khoảng 100 – 120°C",
      "Khoảng 230 – 250°C",
      "Khoảng 500 – 600°C"
    ],
    correctIndex: 2,
    explanation:
      "PETG chịu nhiệt tốt hơn PLA nên cần nung nóng hơn một chút. Luôn xem nhãn trên cuộn nhựa để cài đúng nhiệt độ.",
    example:
      "Giống như sô-cô-la chảy ngay trên tay, còn đường thì phải đun trên bếp mới chảy!",
    hintImage: "media/q92.svg",
    hintAlt: "Hai nhiệt kế cạnh nhau: PLA ở mức 210°C và PETG có dấu hỏi",
    hintCaption: "PETG cần nóng hơn PLA một chút, chứ không phải gấp đôi.",
    hintAnim: "petg_temp",
    videoSrc: "",
    youtubeSearch: "PETG vs PLA printing temperature"
  },
  {
    id: 93,
    category: "Vật liệu",
    difficulty: "Thử thách",
    question: "Loại nhựa nào tan được trong nước nên hay dùng làm cột chống đỡ cho mẫu in phức tạp?",
    options: [
      "PLA",
      "ABS",
      "PVA",
      "TPU"
    ],
    correctIndex: 2,
    explanation:
      "Máy có hai đầu phun hoặc bộ đổi sợi có thể in mẫu bằng PLA và cột chống bằng PVA. In xong ngâm nước, cột chống tan đi mà mẫu vẫn nguyên.",
    example:
      "Nhiều loại keo nước trong suốt của học sinh cũng chứa PVA, nên dính tay chỉ cần rửa nước là sạch!",
    hintImage: "media/q93.svg",
    hintAlt: "Mẫu in màu cam ngâm trong chậu nước, cột chống màu trắng đang tan dần",
    hintCaption: "Phần màu trắng đang biến mất dần trong nước.",
    hintAnim: "dissolve_support",
    videoSrc: "",
    youtubeSearch: "PVA dissolvable support 3d print timelapse"
  },
  {
    id: 94,
    category: "Lỗi hay gặp",
    difficulty: "Thử thách",
    question: "Vài lớp dưới cùng của mẫu bị phình to ra như bàn chân voi. Nguyên nhân nào hợp lý nhất?",
    options: [
      "Đầu phun quá sát bàn hoặc bàn quá nóng",
      "Quạt thổi quá mạnh vào các lớp trên cùng",
      "Sợi nhựa bị đứt giữa chừng khi đang in",
      "Phần ruột ở bên trong mẫu in quá rỗng"
    ],
    correctIndex: 0,
    explanation:
      "Lớp đầu bị ép quá mạnh hoặc còn mềm do bàn nóng, lại phải đỡ sức nặng phía trên nên bè ra. Lỗi này tên là 'chân voi' (Elephant's foot).",
    example:
      "Giống như chiếc bánh kem đặt lên lớp kem còn mềm, phần kem dưới cùng bị ép phình ra!",
    hintImage: "media/q94.svg",
    hintAlt: "Khối trụ màu cam có phần chân phình rộng ra sát bàn in",
    hintCaption: "Phần bị phình nằm ngay sát bàn in, vậy lỗi đến từ đâu?",
    hintAnim: "elephant_foot",
    videoSrc: "",
    youtubeSearch: "elephant foot 3d print fix"
  },
  {
    id: 95,
    category: "Lỗi hay gặp",
    difficulty: "Thử thách",
    question: "Vì sao các góc của mẫu in lớn hay bị cong vênh lên khỏi bàn in?",
    options: [
      "Vì nhựa nở to ra khi nguội đi",
      "Vì đầu phun hút ngược nhựa lên trên",
      "Vì không khí trong phòng đẩy từ dưới lên",
      "Vì nhựa co lại khi nguội và kéo các góc lên"
    ],
    correctIndex: 3,
    explanation:
      "Hầu hết nhựa co lại một chút khi nguội. Lớp trên co kéo lớp dưới, nên các góc bị nhấc lên. Bàn in ấm và viền Brim giúp giảm lỗi này.",
    example:
      "Giống như miếng khô mực trên bếp nướng: co lại là các mép tự cong lên!",
    hintImage: "media/q95.svg",
    hintAlt: "Tấm nhựa màu cam có hai góc cong lên, các mũi tên hướng vào giữa",
    hintCaption: "Các mũi tên cho thấy nhựa đang co vào hay nở ra?",
    hintAnim: "heated_bed",
    videoSrc: "",
    youtubeSearch: "3d print warping explained shrinkage"
  },
  {
    id: 96,
    category: "Ứng dụng đời thật",
    difficulty: "Thử thách",
    question: "Các hãng máy bay in 3D một số chi tiết kim loại của động cơ. Lợi ích lớn nhất là gì?",
    options: [
      "Chi tiết không bao giờ cần kiểm tra an toàn",
      "Gộp nhiều mảnh thành một khối nhẹ hơn mà vẫn bền",
      "Chi tiết tự liền lại khi bị nứt",
      "Máy bay không cần dùng nhiên liệu nữa"
    ],
    correctIndex: 1,
    explanation:
      "Có vòi phun nhiên liệu trước đây ghép từ khoảng 20 mảnh, nay in thành một khối và nhẹ hơn khoảng 25%. Máy bay nhẹ hơn thì tốn ít nhiên liệu hơn.",
    example:
      "Giống như chiếc ghế nhựa đúc liền: không có ốc vít nên không lo bị lỏng!",
    hintImage: "media/q96.svg",
    hintAlt: "Nhiều mảnh kim loại rời bên trái và một chi tiết liền khối bên phải",
    hintCaption: "So sánh số mảnh ở bên trái và bên phải.",
    hintAnim: "merge_parts",
    videoSrc: "",
    youtubeSearch: "GE 3d printed fuel nozzle jet engine"
  },
  {
    id: 97,
    category: "Y học tương lai",
    difficulty: "Thử thách",
    question: "Các nhà khoa học đang nghiên cứu 'in sinh học' để tạo mô da, sụn. Loại 'mực' họ dùng là gì?",
    options: [
      "Sợi nhựa PLA có màu giống da",
      "Bột kim loại được nghiền siêu mịn",
      "Mực in giấy pha loãng với nước",
      "Tế bào sống trộn trong gel mềm"
    ],
    correctIndex: 3,
    explanation:
      "Gel giữ cho tế bào nằm đúng chỗ và được nuôi sống. Hiện đã in được các mẫu mô nhỏ, còn cả một cơ quan hoàn chỉnh để ghép thì vẫn đang nghiên cứu.",
    example:
      "Giống như những hạt é nằm lơ lửng trong thạch rau câu, chỉ khác là mỗi 'hạt' là một tế bào sống!",
    hintImage: "media/q97.svg",
    hintAlt: "Đầu phun nhỏ đang vẽ lưới gel màu hồng có các chấm tròn tế bào bên trong",
    hintCaption: "Trong lớp gel hồng có rất nhiều chấm tròn nhỏ. Chúng là gì?",
    hintAnim: "bioprint_cells",
    videoSrc: "",
    youtubeSearch: "bioprinting explained living cells"
  },
  {
    id: 98,
    category: "Chất lượng in",
    difficulty: "Thử thách",
    question: "Máy đang gắn đầu phun lỗ 0,4 mm. Độ dày lớp nào dưới đây KHÔNG nên chọn?",
    options: [
      "0,28 mm",
      "0,2 mm",
      "0,6 mm",
      "0,12 mm"
    ],
    correctIndex: 2,
    explanation:
      "Độ dày lớp nên nhỏ hơn đường kính lỗ phun, thường tối đa khoảng 75–80% (tức là cỡ 0,3 mm). Lớp dày 0,6 mm sẽ không ép dính được vào lớp dưới.",
    example:
      "Giống như bôi bơ bằng con dao nhỏ mà muốn lớp bơ dày cả đốt ngón tay, bơ sẽ rơi ra hết!",
    hintImage: "media/q98.svg",
    hintAlt: "Đầu phun lỗ 0,4 mm và bốn vạch độ dày lớp khác nhau",
    hintCaption: "Lớp nhựa phải mỏng hơn lỗ phun thì mới được ép dính xuống dưới.",
    hintAnim: "layer_height",
    videoSrc: "",
    youtubeSearch: "max layer height 0.4 nozzle"
  },
  {
    id: 99,
    category: "Phần mềm",
    difficulty: "Thử thách",
    question: "Trong G-code có dòng lệnh: G1 X50 Y20. Máy in sẽ làm gì khi đọc dòng này?",
    options: [
      "Nung đầu phun lên 50°C và bàn in lên 20°C",
      "Đưa đầu phun tới vị trí X = 50 mm, Y = 20 mm",
      "In 50 sản phẩm trong vòng 20 phút",
      "Phóng to mẫu in 50 lần theo chiều cao"
    ],
    correctIndex: 1,
    explanation:
      "G1 là lệnh di chuyển theo đường thẳng. X50 và Y20 là tọa độ điểm đến, tính bằng mi-li-mét.",
    example:
      "Giống như tìm điểm A(50; 20) trên mặt phẳng tọa độ trong giờ Toán!",
    hintImage: "media/q99.svg",
    hintAlt: "Mặt phẳng tọa độ X Y với một điểm được đánh dấu ở X bằng 50, Y bằng 20",
    hintCaption: "Hãy nghĩ đến mặt phẳng tọa độ trong môn Toán.",
    hintAnim: "gcode_path",
    videoSrc: "",
    youtubeSearch: "read gcode G1 command explained"
  },
  {
    id: 100,
    category: "Mẹo in 3D",
    difficulty: "Thử thách",
    question: "Chế độ 'bình hoa' (Vase mode) trong phần mềm cắt lớp in sản phẩm theo cách nào?",
    options: [
      "Vỏ mỏng chạy xoắn ốc liền mạch, ruột rỗng",
      "Ruột đặc 100% để bình đựng được nhiều nước",
      "In từng cánh hoa rời rồi dán lại bằng keo",
      "In ngược từ miệng bình xuống tới đáy bình"
    ],
    correctIndex: 0,
    explanation:
      "Đầu phun đi lên từ từ theo đường xoắn ốc, không dừng giữa các lớp. Bình in rất nhanh, nhẹ và không có vết nối dọc thân.",
    example:
      "Giống như gọt vỏ táo thành một dải dài không đứt, rồi cuộn dải vỏ đó lại thành hình quả táo!",
    hintImage: "media/q100.svg",
    hintAlt: "Chiếc bình hoa màu xanh có đường xoắn ốc liền mạch từ đáy lên miệng",
    hintCaption: "Lần theo đường màu cam từ đáy lên miệng bình xem nó có bị đứt không.",
    hintAnim: "vase_spiral",
    videoSrc: "",
    youtubeSearch: "3d printing vase mode timelapse"
  }
];
