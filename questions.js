/**
 * Bộ 15 câu hỏi trắc nghiệm trải nghiệm Máy in 3D dành cho Học sinh Cấp 2 (THCS)
 * Kèm gợi ý hình ảnh (media/q01..q15), video mô phỏng offline 60fps và ví dụ dễ hiểu.
 *
 * Mẹo cho người tổ chức:
 * - Muốn chèn video MP4 quay máy in 3D thật của bạn? Chép tệp vào thư mục media/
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
  }
];
