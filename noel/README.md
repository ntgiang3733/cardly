# Thiệp Giáng sinh cho điện thoại (màn hình dọc)

Mở `index.html` để xem danh sách mẫu. Mỗi folder `template_x` là một trang độc lập: chép riêng một folder lên hosting là chạy được.

| Folder | Mẫu | Tương tác | Nhạc |
|---|---|---|---|
| template_1 | Thiệp trượt (mèo đen) | Chạm / vuốt lật trang | Jingle Bells |
| template_2 | Lá thư niêm phong | Chạm con dấu sáp → thư trượt ra, chữ hiện dần | We Wish You a Merry Christmas |
| template_3 | Quả cầu tuyết | Lắc điện thoại / chạm / vuốt quả cầu | Silent Night |
| template_4 | Thắp sáng cây thông | Chạm 5 lần thắp 5 dây đèn, lần 6 thắp ngôi sao | Deck the Halls |
| template_5 | Hộp quà bất ngờ | Chạm 3 lần → nắp bay, pháo giấy, thiệp trồi lên | Jingle Bells |
| template_6 | Thẻ cào may mắn | Cào lớp nhũ vàng (55% là mở hết) | Joy to the World |

### Mẫu thử thách (phải vượt qua mới xem được thiệp)

| Folder | Mẫu | Thử thách | Tham số riêng |
|---|---|---|---|
| template_7 | Sổ Ngoan – Hư | Nút “Có” chạy trốn 7 lần → giữ vân tay 3 giây → báo cáo hài | — |
| template_8 | Đấu trường Noel | 5 câu quiz hài (sai mất mạng, hết mạng được tặng thêm) + câu hỏi bí mật | `q` câu hỏi, `a` đáp án |
| template_9 | Hứng quà | Mini game kéo giỏ hứng 15 điểm, than đá −2 | — |
| template_10 | Két sắt mật mã | Nhập mã; sai 3 lần có gợi ý, 4 lần báo động, 5 lần két tự khai | `pin` mã số, `hint` gợi ý |
| template_11 | Captcha chống Grinch | Chọn tuần lộc → chọn Ông già Noel → vẽ cây thông cho “AI” chấm | — |

Đáp án (`a`) và mật mã (`pin`) được mã hoá base64 trong link (tiền tố `~`). Người nhận không đọc ngay được, nhưng đây không phải bảo mật thật.
Thử thách nào cũng có “lối thoát” (gợi ý, tự cho qua) để người nhận không bị kẹt.

## Cá nhân hoá bằng link (template 2–11)

```
template_3/index.html?to=Minh%20Anh&from=Giang&msg=Chúc%20bạn...
```

- `to`: người nhận, `from`: người gửi, `msg`: lời chúc (tối đa 400 ký tự, xuống dòng được)
- `gift`: phần quà, chỉ dùng ở template_6 (để trống thì chọn ngẫu nhiên)
- `q`, `a`, `pin`, `hint`: xem bảng mẫu thử thách ở trên

Không cần tự ghép link: bấm nút **✉️ Tạo thiệp** ở góc trái, điền nội dung rồi bấm **Gửi thiệp**. Trên điện thoại sẽ hiện bảng chia sẻ (Zalo, Messenger…); trên máy tính thì link được sao chép.

## 🎟️ Lời mời đi chơi (có ở cả 11 mẫu)

Trong form **✉️ Tạo thiệp** (mẫu 1 là **🎟️ Tạo lời mời**), phần *Rủ đi chơi* gồm:

| Tham số | Ý nghĩa | Ví dụ |
|---|---|---|
| `act` | Rủ đi đâu (có nút chọn nhanh: lẩu, trà sữa, xem phim…) | `🍲 Đi ăn lẩu` |
| `when` | Khi nào: chọn bằng lịch (`2026-12-24T19:00`) hoặc gõ chữ tự do | `Tối thứ 7 này` |
| `where` | Ở đâu (người nhận bấm vào sẽ mở Google Maps) | `CGV Vincom` |
| `note` | Nhắn thêm | `Mặc ấm vào nha, mình bao! 😎` |
| `style` | Kiểu vé: để trống = 🎟️ bạn bè, `love` = 💕 hẹn hò cặp đôi | `love` |

Người nhận đọc xong lời chúc sẽ thấy nút **“🎟️ Có lời mời cho bạn!”** và mở ra tấm vé mời:
- Có dòng đếm ngược (“Còn 20 ngày nữa”) nếu chọn giờ bằng lịch.
- 3 nút **Đi luôn / Để xem lịch / Không đi**. Nút “Không đi” chạy trốn 4 lần mới cho bấm 😏
- Sau khi chọn sẽ có câu trả lời soạn sẵn (sửa được). Bấm **Gửi trả lời** để chia sẻ qua Zalo/Messenger, máy tính thì sao chép.
- **📅 Thêm vào lịch**: iPhone/Mac tải file `.ics` mở app Lịch, Android mở Google Calendar (mặc định 2 tiếng).

**💕 Vé hẹn hò (`style=love`)**: chọn “Hẹn hò (cặp đôi)” trong form. Vé tông hồng có tim bay, hỏi “Đi hẹn hò Giáng sinh với mình nhé?”, chỉ có 2 nút **Đồng ý / Không**.
Nút “Không” chạy trốn 6 lần rồi biến mất hẳn, nút “Đồng ý” to dần lên. Đồng ý thì pháo giấy hình trái tim. Có bộ gợi ý riêng: ăn tối lãng mạn, ngắm đèn Noel, xem phim đôi…

Bỏ trống `act` thì thiệp không có lời mời. Mở trang không kèm tham số nào (chế độ xem thử) sẽ hiện một lời mời mẫu.
Trang không có máy chủ nên câu trả lời không tự gửi về người mời: người nhận phải bấm “Gửi trả lời”.

## Cấu trúc mỗi folder

- `index.html`, `style.css`, `app.js`: giao diện và hiệu ứng riêng của mẫu
- `xmas-kit.js`: phần dùng chung, gồm đọc link, tuyết rơi, pháo giấy, nhạc (Web Audio, không cần file mp3) và form tạo thiệp.
  Sửa lời chúc mặc định ở `defaults` đầu file. Bài nhạc nằm trong `SONGS`.

## Lưu ý khi đăng lên mạng

- Cần **HTTPS** để dùng nút chia sẻ (`navigator.share`) và cảm biến lắc (mẫu 3). Có thể đăng miễn phí lên GitHub Pages, Netlify hoặc Vercel.
- Font tải từ Google Fonts nên máy cần có mạng.
- Trình duyệt chỉ cho phát nhạc sau lần chạm đầu tiên. Nút 🔇/🎵 ở góc phải để bật/tắt nhạc.
